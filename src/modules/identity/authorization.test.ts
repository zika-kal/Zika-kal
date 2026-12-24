import { describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  createSupabaseServerClient: vi.fn(),
}));

vi.mock("@/lib/supabase/server", () => ({
  createSupabaseServerClient: mocks.createSupabaseServerClient,
}));

import {
  requirePermissions,
  requireLivePermissions,
  resolveAuthorizedWorkspaces,
  resolveWorkspaceAccess,
  resolveWorkspaceSwitch,
} from "./authorization.server";
import type { AuthorizationContext } from "./authorization";
import {
  hasEveryPermission,
  hasPermission,
  belongsToTenant,
  isSafeInternalRedirect,
  ownsResource,
  WORKSPACE_ROUTES,
} from "./authorization";

function context(overrides: Partial<AuthorizationContext>): AuthorizationContext {
  return {
    userId: "verified-user",
    accountActive: true,
    roles: [],
    permissions: [],
    ...overrides,
  };
}

describe("Phase 3 workspace authorization", () => {
  it("requires every LIVE permission through the authenticated RPC", async () => {
    const rpc = vi.fn(async (_name: string, args: { _permission: string }) => ({
      data: args._permission !== "admin.denied",
      error: null,
    }));
    mocks.createSupabaseServerClient.mockResolvedValue({
      auth: {
        getClaims: vi.fn().mockResolvedValue({
          data: { claims: { sub: "verified-user" } },
          error: null,
        }),
      },
      rpc,
    });
    const provider = { resolve: async () => context({}) };

    await expect(
      requireLivePermissions(["profiles.read_self", "orders.read_self"], provider),
    ).resolves.toMatchObject({ allowed: true });
    expect(rpc).toHaveBeenNthCalledWith(1, "has_permission", {
      _permission: "profiles.read_self",
    });
    expect(rpc).toHaveBeenNthCalledWith(2, "has_permission", {
      _permission: "orders.read_self",
    });

    await expect(
      requireLivePermissions(["admin.denied"], provider),
    ).resolves.toEqual({
      allowed: false,
      reason: "workspace_not_authorized",
    });
  });

  it("fails closed for empty permissions, mismatched subjects, and RPC errors", async () => {
    const provider = { resolve: async () => context({}) };
    const rpc = vi.fn().mockResolvedValue({ data: true, error: null });
    mocks.createSupabaseServerClient.mockResolvedValue({
      auth: {
        getClaims: vi.fn().mockResolvedValue({
          data: { claims: { sub: "another-user" } },
          error: null,
        }),
      },
      rpc,
    });

    await expect(requireLivePermissions([], provider)).resolves.toEqual({
      allowed: false,
      reason: "workspace_not_authorized",
    });
    await expect(requireLivePermissions(["roles.assign"], provider)).resolves.toEqual({
      allowed: false,
      reason: "unauthenticated",
    });
    expect(rpc).not.toHaveBeenCalled();

    mocks.createSupabaseServerClient.mockResolvedValue({
      auth: {
        getClaims: vi.fn().mockResolvedValue({
          data: { claims: { sub: "verified-user" } },
          error: null,
        }),
      },
      rpc: vi.fn().mockResolvedValue({ data: null, error: new Error("rpc failed") }),
    });
    await expect(requireLivePermissions(["roles.assign"], provider)).resolves.toEqual({
      allowed: false,
      reason: "backend_contract_required",
    });
  });

  it("fails closed when no identity provider is available", async () => {
    await expect(resolveWorkspaceAccess("customer")).resolves.toEqual({
      allowed: false,
      reason: "backend_contract_required",
    });
  });

  it("rejects inactive accounts", async () => {
    const provider = {
      resolve: async () => context({ accountActive: false }),
    };
    await expect(resolveWorkspaceAccess("customer", provider)).resolves.toEqual({
      allowed: false,
      reason: "account_restricted",
    });
  });

  it("rejects roles that are absent or inactive", async () => {
    const provider = {
      resolve: async () =>
        context({
          roles: [{ role: "vendor", active: true }],
        }),
    };
    await expect(resolveWorkspaceAccess("customer", provider)).resolves.toEqual({
      allowed: false,
      reason: "workspace_not_authorized",
    });
  });

  it("allows an active account with an active assigned role", async () => {
    const provider = {
      resolve: async () =>
        context({
          roles: [{ role: "vendor", active: true }],
        }),
    };
    const result = await resolveWorkspaceAccess("vendor", provider);
    expect(result.allowed).toBe(true);
  });

  it("resolves multiple active workspace roles without reviving inactive assignments", async () => {
    const provider = {
      resolve: async () =>
        context({
          roles: [
            { role: "customer", active: true },
            { role: "vendor", active: true },
            { role: "student", active: false },
          ],
        }),
    };

    const [customer, vendor, student] = await Promise.all([
      resolveWorkspaceAccess("customer", provider),
      resolveWorkspaceAccess("vendor", provider),
      resolveWorkspaceAccess("student", provider),
    ]);

    expect(customer.allowed).toBe(true);
    expect(vendor.allowed).toBe(true);
    expect(student).toEqual({
      allowed: false,
      reason: "workspace_not_authorized",
    });
  });

  it("does not grant missing fine-grained permissions", () => {
    const authorized = context({ permissions: ["workspace.read"] });
    expect(hasPermission(authorized, "workspace.read")).toBe(true);
    expect(hasEveryPermission(authorized, ["workspace.read", "workspace.write"])).toBe(false);
    expect(hasEveryPermission(authorized, [])).toBe(false);
  });

  it("rejects empty permission requirements instead of granting unrestricted access", async () => {
    const authorized = context({ permissions: [] });
    await expect(requirePermissions(authorized, [])).resolves.toEqual({
      allowed: false,
      reason: "workspace_not_authorized",
    });
  });

  it("requires every requested permission and rejects revoked permissions", async () => {
    const authorized = context({ permissions: ["workspace.read"] });
    await expect(
      requirePermissions(authorized, ["workspace.read"]),
    ).resolves.toMatchObject({ allowed: true });
    await expect(
      requirePermissions(authorized, ["workspace.read", "workspace.write"]),
    ).resolves.toEqual({
      allowed: false,
      reason: "workspace_not_authorized",
    });
  });

  it("rejects a context with a missing canonical user identity", async () => {
    await expect(
      resolveWorkspaceAccess("customer", {
        resolve: async () => context({ userId: "" }),
      }),
    ).resolves.toEqual({
      allowed: false,
      reason: "unauthenticated",
    });
  });

  it("checks ownership against the canonical authenticated identity", () => {
    const authorized = context({});
    expect(ownsResource(authorized, "verified-user")).toBe(true);
    expect(ownsResource(authorized, "another-user")).toBe(false);
  });

  it("checks tenant membership without trusting client identifiers", () => {
    const authorized = context({});
    expect(belongsToTenant(authorized, ["verified-user", "tenant-member"])).toBe(true);
    expect(belongsToTenant(authorized, ["another-user"])).toBe(false);
    expect(belongsToTenant(authorized, [])).toBe(false);
    expect(belongsToTenant(context({ userId: "" }), [""])).toBe(false);
  });

  it("only exposes implemented workspace destinations", () => {
    expect(WORKSPACE_ROUTES).toEqual([
      { id: "customer", href: "/dashboard" },
      { id: "admin", href: "/admin" },
    ]);
  });

  it("returns only workspaces authorized by active server-resolved roles", () => {
    expect(resolveAuthorizedWorkspaces(context({
      roles: [
        { role: "customer", active: true },
        { role: "admin", active: false },
        { role: "vendor", active: true },
      ],
    }))).toEqual([
      { id: "customer", href: "/dashboard" },
    ]);
  });

  it("does not expose any workspace for restricted or inactive accounts", () => {
    expect(resolveAuthorizedWorkspaces(context({
      accountActive: false,
      roles: [{ role: "customer", active: true }],
    }))).toEqual([]);
  });

  it("revalidates workspace switches against the server identity provider", async () => {
    const provider = {
      resolve: async () => context({
        roles: [{ role: "customer", active: true }],
      }),
    };
    await expect(
      resolveWorkspaceSwitch("customer", "en", provider),
    ).resolves.toEqual({
      allowed: true,
      destination: "/en/dashboard",
    });
  });

  it("rejects unauthorized and malformed workspace switch destinations", async () => {
    const provider = {
      resolve: async () => context({
        roles: [{ role: "customer", active: true }],
      }),
    };
    await expect(
      resolveWorkspaceSwitch("admin", "en", provider),
    ).resolves.toEqual({
      allowed: false,
      reason: "workspace_not_authorized",
    });
    await expect(
      resolveWorkspaceSwitch("../../admin", "en", provider),
    ).resolves.toEqual({
      allowed: false,
      reason: "workspace_not_authorized",
    });
  });

  it("rejects open redirects and malformed internal destinations", () => {
    expect(isSafeInternalRedirect("/dashboard")).toBe(true);
    expect(isSafeInternalRedirect("https://example.com")).toBe(false);
    expect(isSafeInternalRedirect("//example.com")).toBe(false);
    expect(isSafeInternalRedirect("/dashboard\\@example.com")).toBe(false);
    expect(isSafeInternalRedirect(["/dashboard"])).toBe(false);
    expect(isSafeInternalRedirect(null)).toBe(false);
  });
});
