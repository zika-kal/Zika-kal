import { beforeEach, describe, expect, it, vi } from "vitest";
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
  resolveSupabaseIdentity,
  supabaseIdentityProvider,
} from "./identity.server";
import { SYNTHETIC_USER } from "./__fixtures__/synthetic-user";

type QueryResult = {
  data: unknown;
  error: unknown;
};

function makeSupabase({
  claims = { sub: SYNTHETIC_USER.id },
  profile = {
    id: SYNTHETIC_USER.id,
    account_status: "active",
  },
  roles = [],
  permissions = [],
  profileError = null,
  roleError = null,
  permissionError = null,
  claimsError = null,
}: {
  claims?: { sub?: string } | null;
  profile?: unknown;
  roles?: unknown[];
  permissions?: unknown[];
  profileError?: unknown;
  roleError?: unknown;
  permissionError?: unknown;
  claimsError?: unknown;
} = {}) {
  const from = vi.fn((table: string) => {
    const response: QueryResult = table === "profiles"
      ? { data: profile, error: profileError }
      : table === "user_roles"
        ? { data: roles, error: roleError }
        : { data: permissions, error: permissionError };

    return {
      select: vi.fn(() => ({
        eq: vi.fn(() => table === "profiles"
          ? { maybeSingle: vi.fn(async () => response) }
          : response),
      })),
    };
  });

  return {
    auth: {
      getClaims: vi.fn(async () => ({
        data: claims ? { claims } : { claims: null },
        error: claimsError,
      })),
    },
    from,
  };
}

const roleRow = (overrides: Record<string, unknown> = {}) => ({
  role_code: "customer",
  status: "active",
  scope_type: null,
  scope_id: null,
  expires_at: null,
  revoked_at: null,
  ...overrides,
});

const permissionRow = (overrides: Record<string, unknown> = {}) => ({
  permission_code: "profiles.read_self",
  scope_type: null,
  scope_id: null,
  expires_at: null,
  revoked_at: null,
  ...overrides,
});

describe("Supabase identity provider", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("resolves only the matching active profile and unscoped current assignments", async () => {
    const supabase = makeSupabase({
      roles: [
        roleRow(),
        roleRow({ role_code: "admin" }),
        roleRow({ role_code: "vendor", scope_type: "vendor", scope_id: "scope-1" }),
        roleRow({ role_code: "student", expires_at: "2000-01-01T00:00:00Z" }),
        roleRow({ role_code: "affiliate", revoked_at: "2026-01-01T00:00:00Z" }),
        roleRow({ role_code: "moderator", status: "suspended" }),
        roleRow({ role_code: "platform_owner" }),
      ],
      permissions: [
        permissionRow(),
        permissionRow({
          permission_code: "stores.manage_own",
          scope_type: "vendor",
          scope_id: "scope-1",
        }),
        permissionRow({
          permission_code: "roles.assign",
          revoked_at: "2026-01-01T00:00:00Z",
        }),
        permissionRow({
          permission_code: "audit.read",
          expires_at: "2000-01-01T00:00:00Z",
        }),
      ],
    });
    mocks.createSupabaseServerClient.mockResolvedValue(supabase);

    await expect(supabaseIdentityProvider.resolve()).resolves.toEqual({
      userId: SYNTHETIC_USER.id,
      accountActive: true,
      roles: [
        { role: "customer", active: true },
        { role: "admin", active: true },
        { role: "vendor", active: false },
        { role: "student", active: false },
        { role: "affiliate", active: false },
        { role: "moderator", active: false },
      ],
      permissions: ["profiles.read_self"],
    });

    expect(supabase.from).toHaveBeenCalledWith("profiles");
    expect(supabase.from).toHaveBeenCalledWith("user_roles");
    expect(supabase.from).toHaveBeenCalledWith("user_permissions");
  });

  it("fails closed when the canonical profile is missing or mismatched", async () => {
    mocks.createSupabaseServerClient.mockResolvedValue(makeSupabase({
      profile: null,
    }));
    await expect(supabaseIdentityProvider.resolve()).resolves.toBeNull();

    mocks.createSupabaseServerClient.mockResolvedValue(makeSupabase({
      profile: { id: "other-user", account_status: "active" },
    }));
    await expect(supabaseIdentityProvider.resolve()).resolves.toBeNull();
  });

  it("returns a restricted context without querying role or permission assignments", async () => {
    const supabase = makeSupabase({
      profile: {
        id: SYNTHETIC_USER.id,
        account_status: "suspended",
      },
    });
    mocks.createSupabaseServerClient.mockResolvedValue(supabase);

    await expect(supabaseIdentityProvider.resolve()).resolves.toEqual({
      userId: SYNTHETIC_USER.id,
      accountActive: false,
      roles: [],
      permissions: [],
    });
    expect(supabase.from).toHaveBeenCalledTimes(1);
  });

  it("fails closed on profile or assignment query errors", async () => {
    mocks.createSupabaseServerClient.mockResolvedValue(makeSupabase({
      profileError: new Error("profile query failed"),
    }));
    await expect(supabaseIdentityProvider.resolve()).resolves.toBeNull();

    mocks.createSupabaseServerClient.mockResolvedValue(makeSupabase({
      roleError: new Error("assignment query failed"),
    }));
    await expect(supabaseIdentityProvider.resolve()).resolves.toBeNull();
  });

  it("rejects missing claims and unavailable configuration", async () => {
    mocks.createSupabaseServerClient.mockResolvedValue(makeSupabase({
      claims: null,
    }));
    await expect(supabaseIdentityProvider.resolve()).resolves.toBeNull();

    mocks.createSupabaseServerClient.mockResolvedValue(null);
    await expect(supabaseIdentityProvider.resolve()).resolves.toBeNull();
  });

  it("distinguishes an absent session from identity backend failures", async () => {
    mocks.createSupabaseServerClient.mockResolvedValue(makeSupabase({
      claims: null,
    }));
    await expect(resolveSupabaseIdentity()).resolves.toEqual({
      status: "unauthenticated",
    });

    mocks.createSupabaseServerClient.mockResolvedValue(makeSupabase({
      claimsError: new AuthSessionMissingError(),
    }));
    await expect(resolveSupabaseIdentity()).resolves.toEqual({
      status: "unauthenticated",
    });

    mocks.createSupabaseServerClient.mockResolvedValue(makeSupabase({
      claimsError: new AuthRetryableFetchError("private network detail", 0),
    }));
    await expect(resolveSupabaseIdentity()).resolves.toEqual({
      status: "unavailable",
    });

    mocks.createSupabaseServerClient.mockResolvedValue(makeSupabase({
      profileError: new Error("private database detail"),
    }));
    await expect(resolveSupabaseIdentity()).resolves.toEqual({
      status: "unavailable",
    });
  });
});