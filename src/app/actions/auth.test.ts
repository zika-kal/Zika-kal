import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  createSupabaseServerClient: vi.fn(),
  headers: vi.fn(),
  redirect: vi.fn(),
  resolveIdentity: vi.fn(),
}));

vi.mock("@/lib/supabase/server", () => ({
  createSupabaseServerClient: mocks.createSupabaseServerClient,
}));

vi.mock("next/headers", () => ({
  headers: mocks.headers,
}));

vi.mock("next/navigation", () => ({
  redirect: mocks.redirect,
}));

vi.mock("@/modules/identity/identity.server", () => ({
  supabaseIdentityProvider: { resolve: mocks.resolveIdentity },
}));

import {
  requestPasswordReset,
  signIn,
  signUp,
  signOut as signOutAction,
  updatePassword,
} from "./auth";
import {
  SYNTHETIC_ADMIN_CONTEXT,
  SYNTHETIC_CUSTOMER_CONTEXT,
  SYNTHETIC_USER,
} from "@/modules/identity/__fixtures__/synthetic-user";

describe("authentication actions", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.headers.mockResolvedValue(
      new Headers({
        host: "zika.test",
        "x-forwarded-proto": "https",
      }),
    );
    mocks.redirect.mockImplementation((destination: string) => {
      throw new Error(`redirect:${destination}`);
    });
    mocks.resolveIdentity.mockResolvedValue(null);
  });

  function formData(entries: Array<[string, string]>) {
    const data = new FormData();
    for (const [key, value] of entries) data.append(key, value);
    return data;
  }

  // Builds a Supabase client mock that supports both password sign-in and the
  // live `has_permission` RPC used by resolveAuthorizedWorkspaceEntry.
  function makeAuthSupabase({
    signInError = null,
    sub = SYNTHETIC_USER.id,
    permissionResults = {},
    rpcError = null,
  }: {
    signInError?: unknown | null;
    sub?: string;
    permissionResults?: Record<string, boolean>;
    rpcError?: Error | null;
  } = {}) {
    const signInWithPassword = vi.fn().mockResolvedValue({
      error: signInError,
    });
    const rpc = vi.fn(async (_name: string, args: { _permission: string }) => {
      if (rpcError) return { data: null, error: rpcError };
      return { data: permissionResults[args._permission] ?? true, error: null };
    });
    const supabase = {
      auth: {
        signInWithPassword,
        getClaims: vi.fn().mockResolvedValue({
          data: { claims: { sub } },
          error: null,
        }),
      },
      rpc,
    };
    mocks.createSupabaseServerClient.mockResolvedValue(supabase);
    return { signInWithPassword, rpc };
  }

  it("rejects malformed login credentials before contacting Supabase", async () => {
    const result = await signIn(
      { code: "idle" },
      formData([
        ["email", "not-an-email"],
        ["password", "short"],
      ]),
    );

    expect(result).toEqual({
      code: "invalid",
      email: "not-an-email",
      field: "email",
    });
    expect(mocks.createSupabaseServerClient).not.toHaveBeenCalled();
  });

  it("authenticates a deterministic synthetic account and enters its authorized workspace", async () => {
    const { signInWithPassword } = makeAuthSupabase({
      permissionResults: { "profiles.read_self": true },
    });
    mocks.resolveIdentity.mockResolvedValue(SYNTHETIC_CUSTOMER_CONTEXT);

    await expect(
      signIn(
        { code: "idle" },
        formData([
          ["email", SYNTHETIC_USER.email],
          ["password", "synthetic-test-password"],
          ["locale", "en"],
        ]),
      ),
    ).rejects.toThrow("redirect:/en/dashboard");
    expect(signInWithPassword).toHaveBeenCalledWith({
      email: SYNTHETIC_USER.email,
      password: "synthetic-test-password",
    });
  });

  it("enters the workspace when the effective permission is role-derived despite empty direct permissions", async () => {
    // Direct user_permissions are empty; the trusted RPC grants the effective
    // (role-derived) permission, so the customer workspace is authorized.
    const { signInWithPassword } = makeAuthSupabase({
      permissionResults: { "profiles.read_self": true },
    });
    mocks.resolveIdentity.mockResolvedValue({
      ...SYNTHETIC_CUSTOMER_CONTEXT,
      permissions: [],
    });

    await expect(
      signIn(
        { code: "idle" },
        formData([
          ["email", SYNTHETIC_USER.email],
          ["password", "synthetic-test-password"],
          ["locale", "am"],
        ]),
      ),
    ).rejects.toThrow("redirect:/am/dashboard");
    expect(signInWithPassword).toHaveBeenCalledWith({
      email: SYNTHETIC_USER.email,
      password: "synthetic-test-password",
    });
  });

  it("does not redirect to a workspace when the effective permission is denied", async () => {
    makeAuthSupabase({
      permissionResults: { "profiles.read_self": false },
    });
    mocks.resolveIdentity.mockResolvedValue({
      ...SYNTHETIC_CUSTOMER_CONTEXT,
      permissions: ["profiles.read_self"],
    });

    await expect(
      signIn(
        { code: "idle" },
        formData([
          ["email", SYNTHETIC_USER.email],
          ["password", "synthetic-test-password"],
          ["locale", "am"],
        ]),
      ),
    ).resolves.toEqual({
      code: "workspace_unavailable",
      email: SYNTHETIC_USER.email,
    });
    expect(mocks.redirect).not.toHaveBeenCalled();
  });

  it("does not redirect to /dashboard when identity resolution returns null after sign-in", async () => {
    makeAuthSupabase();
    mocks.resolveIdentity.mockResolvedValue(null);

    await expect(
      signIn(
        { code: "idle" },
        formData([
          ["email", SYNTHETIC_USER.email],
          ["password", "synthetic-test-password"],
          ["locale", "en"],
        ]),
      ),
    ).resolves.toEqual({
      code: "workspace_unavailable",
      email: SYNTHETIC_USER.email,
    });
    expect(mocks.redirect).not.toHaveBeenCalled();
  });

  it("maps invalid Supabase credentials to the safe generic login outcome and preserves email", async () => {
    makeAuthSupabase({
      signInError: { code: "invalid_credentials", status: 400 },
    });

    await expect(
      signIn(
        { code: "idle" },
        formData([
          ["email", SYNTHETIC_USER.email],
          ["password", "synthetic-test-password"],
        ]),
      ),
    ).resolves.toEqual({
      code: "invalid_credentials",
      email: SYNTHETIC_USER.email,
    });
    expect(mocks.resolveIdentity).not.toHaveBeenCalled();
  });

  it("uses the generic login outcome for an unconfirmed email", async () => {
    makeAuthSupabase({
      signInError: { code: "email_not_confirmed", status: 400 },
    });

    await expect(
      signIn(
        { code: "idle" },
        formData([
          ["email", SYNTHETIC_USER.email],
          ["password", "synthetic-test-password"],
        ]),
      ),
    ).resolves.toEqual({
      code: "invalid_credentials",
      email: SYNTHETIC_USER.email,
    });
  });

  it("does not expose a trusted locked-account signal to unauthenticated callers", async () => {
    makeAuthSupabase({
      signInError: { code: "user_banned", status: 403 },
    });

    await expect(
      signIn(
        { code: "idle" },
        formData([
          ["email", SYNTHETIC_USER.email],
          ["password", "synthetic-test-password"],
        ]),
      ),
    ).resolves.toEqual({
      code: "invalid_credentials",
      email: SYNTHETIC_USER.email,
    });
  });

  it("maps rate-limited login attempts", async () => {
    makeAuthSupabase({
      signInError: { code: "over_request_rate_limit", status: 429 },
    });

    await expect(
      signIn(
        { code: "idle" },
        formData([
          ["email", SYNTHETIC_USER.email],
          ["password", "synthetic-test-password"],
        ]),
      ),
    ).resolves.toEqual({
      code: "rate_limited",
      email: SYNTHETIC_USER.email,
    });
  });

  it("maps network and backend failures to a temporary actionable outcome", async () => {
    const { signInWithPassword } = makeAuthSupabase();
    signInWithPassword.mockRejectedValueOnce(new TypeError("fetch failed"));

    await expect(
      signIn(
        { code: "idle" },
        formData([
          ["email", SYNTHETIC_USER.email],
          ["password", "synthetic-test-password"],
        ]),
      ),
    ).resolves.toEqual({
      code: "temporary_failure",
      email: SYNTHETIC_USER.email,
    });

    makeAuthSupabase({
      signInError: { code: "unexpected_failure", status: 503 },
    });
    await expect(
      signIn(
        { code: "idle" },
        formData([
          ["email", SYNTHETIC_USER.email],
          ["password", "synthetic-test-password"],
        ]),
      ),
    ).resolves.toEqual({
      code: "temporary_failure",
      email: SYNTHETIC_USER.email,
    });
  });

  it("reports missing Supabase configuration without attempting authentication", async () => {
    mocks.createSupabaseServerClient.mockResolvedValue(null);

    await expect(
      signIn(
        { code: "idle" },
        formData([
          ["email", SYNTHETIC_USER.email],
          ["password", "synthetic-test-password"],
        ]),
      ),
    ).resolves.toEqual({
      code: "backend_unavailable",
      email: SYNTHETIC_USER.email,
    });
  });

  it("ignores client-supplied role data during registration", async () => {
    const signUpWithPassword = vi.fn().mockResolvedValue({ error: null });
    mocks.createSupabaseServerClient.mockResolvedValue({
      auth: { signUp: signUpWithPassword },
    });

    const result = await signUp(
      { code: "idle" },
      formData([
        ["email", "user@example.com"],
        ["password", "long-enough-password"],
        ["confirmPassword", "long-enough-password"],
        ["locale", "en"],
        ["role", "platform_owner"],
      ]),
    );

    expect(result).toEqual({ code: "check_email", email: "user@example.com" });
    expect(signUpWithPassword).toHaveBeenCalledWith({
      email: "user@example.com",
      password: "long-enough-password",
      options: {
        emailRedirectTo: "https://zika.test/en/auth/callback",
      },
    });
  });

  it("returns the generic confirmation result for a duplicate signup error", async () => {
    const signUpWithPassword = vi.fn().mockResolvedValue({
      error: { code: "user_already_exists", status: 400 },
    });
    mocks.createSupabaseServerClient.mockResolvedValue({
      auth: { signUp: signUpWithPassword },
    });

    await expect(
      signUp(
        { code: "idle" },
        formData([
          ["email", "existing@example.com"],
          ["password", "synthetic-test-password"],
          ["confirmPassword", "synthetic-test-password"],
          ["locale", "en"],
        ]),
      ),
    ).resolves.toEqual({
      code: "check_email",
      email: "existing@example.com",
    });
  });

  it("rejects missing or mismatched confirmation on the server before Supabase", async () => {
    const signUpWithPassword = vi.fn();
    mocks.createSupabaseServerClient.mockResolvedValue({
      auth: { signUp: signUpWithPassword },
    });
    const baseEntries: Array<[string, string]> = [
      ["email", SYNTHETIC_USER.email],
      ["password", "synthetic-test-password"],
    ];

    await expect(
      signUp({ code: "idle" }, formData(baseEntries)),
    ).resolves.toEqual({
      code: "invalid",
      email: SYNTHETIC_USER.email,
      field: "confirmPassword",
    });
    await expect(
      signUp(
        { code: "idle" },
        formData([
          ...baseEntries,
          ["confirmPassword", "different-test-password"],
        ]),
      ),
    ).resolves.toEqual({
      code: "password_mismatch",
      email: SYNTHETIC_USER.email,
      field: "confirmPassword",
    });
    expect(signUpWithPassword).not.toHaveBeenCalled();
  });

  it("returns the same confirmation response for new and existing emails", async () => {
    const signUpWithPassword = vi.fn()
      .mockResolvedValueOnce({
        data: { user: { identities: [{ id: "synthetic-identity" }] } },
        error: null,
      })
      .mockResolvedValueOnce({
        data: { user: { identities: [] } },
        error: null,
      });
    mocks.createSupabaseServerClient.mockResolvedValue({
      auth: { signUp: signUpWithPassword },
    });

    const submit = (email: string) =>
      signUp(
        { code: "idle" },
        formData([
          ["email", email],
          ["password", "synthetic-test-password"],
          ["confirmPassword", "synthetic-test-password"],
          ["locale", "am"],
        ]),
      );

    await expect(submit("new-phase3-user@example.test")).resolves.toEqual({
      code: "check_email",
      email: "new-phase3-user@example.test",
    });
    await expect(submit("existing-phase3-user@example.test")).resolves.toEqual({
      code: "check_email",
      email: "existing-phase3-user@example.test",
    });
    expect(signUpWithPassword).toHaveBeenCalledTimes(2);
  });

  it("does not call Supabase when registration origin validation fails", async () => {
    mocks.headers.mockResolvedValue(
      new Headers({
        host: "zika.test",
        origin: "https://untrusted.example",
        "x-forwarded-proto": "https",
      }),
    );
    const signUpWithPassword = vi.fn();
    mocks.createSupabaseServerClient.mockResolvedValue({
      auth: { signUp: signUpWithPassword },
    });

    await expect(
      signUp(
        { code: "idle" },
        formData([
          ["email", SYNTHETIC_USER.email],
          ["password", "synthetic-test-password"],
          ["confirmPassword", "synthetic-test-password"],
          ["locale", "en"],
        ]),
      ),
    ).resolves.toEqual({ code: "auth_failed", email: SYNTHETIC_USER.email });
    expect(signUpWithPassword).not.toHaveBeenCalled();
  });

  it("uses the safe localized fallback after login if next is external", async () => {
    const { signInWithPassword } = makeAuthSupabase({
      permissionResults: { "profiles.read_self": true },
    });
    mocks.resolveIdentity.mockResolvedValue(SYNTHETIC_CUSTOMER_CONTEXT);

    await expect(
      signIn(
        { code: "idle" },
        formData([
          ["email", "user@example.com"],
          ["password", "long-enough-password"],
          ["locale", "en"],
          ["next", "//attacker.example"],
        ]),
      ),
    ).rejects.toThrow("redirect:/en/dashboard");
    expect(signInWithPassword).toHaveBeenCalledWith({
      email: "user@example.com",
      password: "long-enough-password",
    });
  });

  it("routes an admin-only account to its authorized workspace after login", async () => {
    makeAuthSupabase({
      permissionResults: { "admin.analytics.read": true },
    });
    mocks.resolveIdentity.mockResolvedValue(SYNTHETIC_ADMIN_CONTEXT);

    await expect(
      signIn(
        { code: "idle" },
        formData([
          ["email", SYNTHETIC_USER.email],
          ["password", "synthetic-test-password"],
          ["locale", "en"],
        ]),
      ),
    ).rejects.toThrow("redirect:/en/admin");
  });

  it("routes a multi-role account to the workspace whose effective permission passes", async () => {
    // Customer role is present but its permission is denied; admin role is
    // present and its permission passes. Must select admin, not fall back to
    // a denied dashboard.
    makeAuthSupabase({
      permissionResults: {
        "profiles.read_self": false,
        "admin.analytics.read": true,
      },
    });
    mocks.resolveIdentity.mockResolvedValue({
      ...SYNTHETIC_ADMIN_CONTEXT,
      roles: [
        { role: "customer", active: true },
        { role: "admin", active: true },
      ],
    });

    await expect(
      signIn(
        { code: "idle" },
        formData([
          ["email", SYNTHETIC_USER.email],
          ["password", "synthetic-test-password"],
          ["locale", "en"],
        ]),
      ),
    ).rejects.toThrow("redirect:/en/admin");
  });

  it("exchanges recovery codes through the callback before password reset", async () => {
    const resetPasswordForEmail = vi.fn().mockResolvedValue({ error: null });
    mocks.createSupabaseServerClient.mockResolvedValue({
      auth: { resetPasswordForEmail },
    });

    const result = await requestPasswordReset(
      { code: "idle" },
      formData([
        ["email", "user@example.com"],
        ["locale", "en"],
      ]),
    );

    expect(result).toEqual({ code: "password_reset", email: "user@example.com" });
    expect(resetPasswordForEmail).toHaveBeenCalledWith(
      "user@example.com",
      {
        redirectTo:
          "https://zika.test/en/auth/callback?next=%2Fen%2Freset-password",
      },
    );
  });

  it("does not send recovery links to a caller-controlled origin", async () => {
    mocks.headers.mockResolvedValue(
      new Headers({
        host: "zika.test",
        origin: "https://attacker.example",
        "x-forwarded-proto": "https",
      }),
    );
    const resetPasswordForEmail = vi.fn();
    mocks.createSupabaseServerClient.mockResolvedValue({
      auth: { resetPasswordForEmail },
    });

    const result = await requestPasswordReset(
      { code: "idle" },
      formData([["email", "user@example.com"]]),
    );

    expect(result).toEqual({ code: "auth_failed", email: "user@example.com" });
    expect(resetPasswordForEmail).not.toHaveBeenCalled();
  });

  it("preserves recovery email and maps invalid, rate-limited, and failed requests", async () => {
    await expect(
      requestPasswordReset(
        { code: "idle" },
        formData([["email", "not-an-email"]]),
      ),
    ).resolves.toEqual({
      code: "invalid",
      email: "not-an-email",
      field: "email",
    });

    const resetPasswordForEmail = vi.fn()
      .mockResolvedValueOnce({ error: { status: 429 } })
      .mockRejectedValueOnce(new TypeError("fetch failed"));
    mocks.createSupabaseServerClient.mockResolvedValue({
      auth: { resetPasswordForEmail },
    });
    const request = () =>
      requestPasswordReset(
        { code: "idle" },
        formData([["email", "user@example.com"]]),
      );

    await expect(request()).resolves.toEqual({
      code: "rate_limited",
      email: "user@example.com",
    });
    await expect(request()).resolves.toEqual({
      code: "temporary_failure",
      email: "user@example.com",
    });
  });

  it("reports logout failures without redirecting as if logout succeeded", async () => {
    const signOut = vi.fn().mockResolvedValue({ error: new Error("failed") });
    mocks.createSupabaseServerClient.mockResolvedValue({
      auth: { signOut },
    });

    await expect(
      signOutAction({ code: "idle" }, formData([["locale", "en"]])),
    ).resolves.toEqual({ code: "auth_failed" });
    expect(mocks.redirect).not.toHaveBeenCalled();
  });

  it("does not report logout success when Supabase configuration is missing", async () => {
    mocks.createSupabaseServerClient.mockResolvedValue(null);

    await expect(
      signOutAction({ code: "idle" }, formData([["locale", "en"]])),
    ).resolves.toEqual({ code: "backend_unavailable" });
    expect(mocks.redirect).not.toHaveBeenCalled();
  });

  it("redirects only after Supabase confirms logout", async () => {
    mocks.createSupabaseServerClient.mockResolvedValue({
      auth: { signOut: vi.fn().mockResolvedValue({ error: null }) },
    });

    await expect(
      signOutAction({ code: "idle" }, formData([["locale", "en"]])),
    ).rejects.toThrow("redirect:/en");
  });

  it("requires a verified session before accepting a password update", async () => {
    const updateUser = vi.fn();
    mocks.createSupabaseServerClient.mockResolvedValue({
      auth: {
        getClaims: vi.fn().mockResolvedValue({
          data: { claims: null },
          error: null,
        }),
        updateUser,
      },
    });

    await expect(
      updatePassword(
        { code: "idle" },
        formData([["password", "new-password-123"]]),
      ),
    ).resolves.toEqual({ code: "auth_failed" });
    expect(updateUser).not.toHaveBeenCalled();
  });

  it("updates a password only after validating the current session", async () => {
    const updateUser = vi.fn().mockResolvedValue({ error: null });
    mocks.createSupabaseServerClient.mockResolvedValue({
      auth: {
        getClaims: vi.fn().mockResolvedValue({
          data: { claims: { sub: "authenticated-user" } },
          error: null,
        }),
        updateUser,
      },
    });

    await expect(
      updatePassword(
        { code: "idle" },
        formData([
          ["password", "new-password-123"],
          ["locale", "en"],
        ]),
      ),
    ).rejects.toThrow("redirect:/en/account/security");
    expect(updateUser).toHaveBeenCalledWith({ password: "new-password-123" });
  });
});
