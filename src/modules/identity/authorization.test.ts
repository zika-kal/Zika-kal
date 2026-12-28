import { describe, expect, it, vi } from "vitest";
import {
  AuthRetryableFetchError,
  AuthSessionMissingError,
} from "@supabase/supabase-js";

const mocks = vi.hoisted(() => ({
  createSupabaseServerClient: vi.fn(),
}));

vi.mock("@/lib/supabase/server", () => ({
  createSupabaseServerClient: mocks.createSupabaseServerClient,
}));

import {
  requirePermissions,
  requireLivePermissions,
  resolveAuthorizedWorkspaceEntry,
  resolveAuthorizedWorkspaceEntryResult,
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
import {
  SYNTHETIC_ADMIN_CONTEXT,
  SYNTHETIC_USER,
} from "./__fixtures__/synthetic-user";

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
          permissions: ["profiles.read_self"],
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
      permissions: ["profiles.read_self"],
    }))).toEqual([
      { id: "customer", href: "/dashboard" },
    ]);
  });

  it("nominate workspaces by role without requiring a direct permission assignment", async () => {
    // Roles determine eligibility; they must not require a direct
    // user_permissions row, because effective permissions may be role-derived.
    const adminRoleOnly = context({
      roles: [{ role: "admin", active: true }],
    });

    await expect(
      resolveWorkspaceAccess("admin", {
        resolve: async () => adminRoleOnly,
      }),
    ).resolves.toMatchObject({ allowed: true });
    expect(resolveAuthorizedWorkspaces(adminRoleOnly)).toEqual([
      { id: "admin", href: "/admin" },
    ]);
  });

  it("does not expose any workspace for restricted or inactive accounts", () => {
    expect(resolveAuthorizedWorkspaces(context({
      accountActive: false,
      roles: [{ role: "customer", active: true }],
    }))).toEqual([]);
  });

  it("revalidates workspace switches against role and LIVE permission", async () => {
    mocks.createSupabaseServerClient.mockResolvedValue({
      auth: {
        getClaims: vi.fn().mockResolvedValue({
          data: { claims: { sub: "verified-user" } },
          error: null,
        }),
      },
      rpc: vi.fn().mockResolvedValue({ data: true, error: null }),
    });
    const provider = {
      resolve: async () => context({
        roles: [{ role: "customer", active: true }],
        permissions: [],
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
    expect(isSafeInternalRedirect("/\t/evil.example")).toBe(false);
    expect(isSafeInternalRedirect("/\n//evil.example")).toBe(false);
    expect(isSafeInternalRedirect(["/dashboard"])).toBe(false);
    expect(isSafeInternalRedirect(null)).toBe(false);
  });

  describe("resolveAuthorizedWorkspaceEntry", () => {
    function rpcSupabase({
      sub = "verified-user",
      permissionResults,
      rpcError = null,
      claimsError = null,
    }: {
      sub?: string;
      permissionResults?: Record<string, boolean>;
      rpcError?: Error | null;
      claimsError?: Error | null;
    } = {}) {
      const rpc = vi.fn(async (_name: string, args: { _permission: string }) => {
        if (rpcError) return { data: null, error: rpcError };
        const allowed = permissionResults?.[args._permission] ?? true;
        return { data: allowed, error: null };
      });
      mocks.createSupabaseServerClient.mockResolvedValue({
        auth: {
          getClaims: vi.fn().mockResolvedValue({
            data: { claims: { sub } },
            error: claimsError,
          }),
        },
        rpc,
      });
      return { rpc };
    }

    it("enters the customer workspace via a role-derived effective permission with no direct permission rows", async () => {
      // Direct permissions are empty; the trusted RPC supplies the effective permission.
      const customerRoleOnly = context({
        roles: [{ role: "customer", active: true }],
        permissions: [],
      });
      const provider = { resolve: async () => customerRoleOnly };
      const { rpc } = rpcSupabase({ permissionResults: { "profiles.read_self": true } });

      await expect(resolveAuthorizedWorkspaceEntry(customerRoleOnly, provider)).resolves.toEqual({
        id: "customer",
        href: "/dashboard",
      });
      expect(rpc).toHaveBeenCalledWith("has_permission", {
        _permission: "profiles.read_self",
      });
    });

    it("enters the admin workspace via a role-derived effective permission with no direct permission rows", async () => {
      const adminRoleOnly = context({
        roles: [{ role: "admin", active: true }],
        permissions: [],
      });
      const provider = { resolve: async () => adminRoleOnly };
      rpcSupabase({ permissionResults: { "admin.analytics.read": true } });

      await expect(resolveAuthorizedWorkspaceEntry(adminRoleOnly, provider)).resolves.toEqual({
        id: "admin",
        href: "/admin",
      });
    });

    it("still honors a direct permission assignment when the RPC grants it", async () => {
      const directCustomer = SYNTHETIC_ADMIN_CONTEXT;
      const provider = { resolve: async () => directCustomer };
      // Match the claims subject to the synthetic context's canonical userId.
      rpcSupabase({
        sub: SYNTHETIC_USER.id,
        permissionResults: { "admin.analytics.read": true },
      });

      await expect(resolveAuthorizedWorkspaceEntry(directCustomer, provider)).resolves.toEqual({
        id: "admin",
        href: "/admin",
      });
    });

    it("denies entry when the required effective permission is not granted", async () => {
      const customerRoleOnly = context({
        roles: [{ role: "customer", active: true }],
      });
      const provider = { resolve: async () => customerRoleOnly };
      rpcSupabase({ permissionResults: { "profiles.read_self": false } });

      await expect(resolveAuthorizedWorkspaceEntry(customerRoleOnly, provider)).resolves.toBeNull();
      rpcSupabase({ permissionResults: { "profiles.read_self": false } });
      await expect(
        resolveAuthorizedWorkspaceEntryResult(customerRoleOnly, provider),
      ).resolves.toEqual({ status: "denied" });
    });

    it("denies entry when the permission RPC fails", async () => {
      const customerRoleOnly = context({
        roles: [{ role: "customer", active: true }],
      });
      const provider = { resolve: async () => customerRoleOnly };
      rpcSupabase({ rpcError: new Error("has_permission failed") });

      await expect(resolveAuthorizedWorkspaceEntry(customerRoleOnly, provider)).resolves.toBeNull();
      rpcSupabase({ rpcError: new Error("has_permission failed") });
      await expect(
        resolveAuthorizedWorkspaceEntryResult(customerRoleOnly, provider),
      ).resolves.toEqual({ status: "unavailable" });
    });

    it("distinguishes session expiry from a claims-service outage", async () => {
      const customerRoleOnly = context({
        roles: [{ role: "customer", active: true }],
      });
      const provider = { resolve: async () => customerRoleOnly };

      rpcSupabase({
        claimsError: new AuthSessionMissingError(),
      });
      await expect(
        resolveAuthorizedWorkspaceEntryResult(customerRoleOnly, provider),
      ).resolves.toEqual({ status: "unauthenticated" });

      rpcSupabase({
        claimsError: new AuthRetryableFetchError("private network detail", 0),
      });
      await expect(
        resolveAuthorizedWorkspaceEntryResult(customerRoleOnly, provider),
      ).resolves.toEqual({ status: "unavailable" });
    });

    it("denies entry when the claims subject does not match the identity context", async () => {
      const customerRoleOnly = context({
        roles: [{ role: "customer", active: true }],
      });
      const provider = { resolve: async () => customerRoleOnly };
      rpcSupabase({ sub: "different-user" });

      await expect(resolveAuthorizedWorkspaceEntry(customerRoleOnly, provider)).resolves.toBeNull();
    });

    it("returns null for an inactive account without contacting the RPC", async () => {
      const inactive = context({
        accountActive: false,
        roles: [{ role: "customer", active: true }],
      });
      const provider = { resolve: async () => inactive };
      const { rpc } = rpcSupabase();

      await expect(resolveAuthorizedWorkspaceEntry(inactive, provider)).resolves.toBeNull();
      expect(rpc).not.toHaveBeenCalled();
    });

    it("selects an authorized admin workspace even when the customer workspace is denied", async () => {
      // Multi-role account: customer role present but its permission denied;
      // admin role present and its permission granted. Must not be blocked by
      // the denied customer candidate.
      const multiRole = context({
        roles: [
          { role: "customer", active: true },
          { role: "admin", active: true },
        ],
      });
      const provider = { resolve: async () => multiRole };
      rpcSupabase({
        permissionResults: {
          "profiles.read_self": false,
          "admin.analytics.read": true,
        },
      });

      await expect(resolveAuthorizedWorkspaceEntry(multiRole, provider)).resolves.toEqual({
        id: "admin",
        href: "/admin",
      });
    });

    it("returns null when every role-nominated candidate is denied", async () => {
      const multiRole = context({
        roles: [
          { role: "customer", active: true },
          { role: "admin", active: true },
        ],
      });
      const provider = { resolve: async () => multiRole };
      rpcSupabase({
        permissionResults: {
          "profiles.read_self": false,
          "admin.analytics.read": false,
        },
      });

      await expect(resolveAuthorizedWorkspaceEntry(multiRole, provider)).resolves.toBeNull();
    });

    it("does not nominate deferred workspaces even when their role type exists", async () => {
      const vendorOnly = context({
        roles: [{ role: "vendor", active: true }],
      });
      const provider = { resolve: async () => vendorOnly };
      const { rpc } = rpcSupabase();

      await expect(resolveAuthorizedWorkspaceEntry(vendorOnly, provider)).resolves.toBeNull();
      expect(rpc).not.toHaveBeenCalled();
    });
  });
});
