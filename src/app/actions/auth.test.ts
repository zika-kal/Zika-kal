import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  AuthApiError,
  AuthRetryableFetchError,
} from "@supabase/supabase-js";

const mocks = vi.hoisted(() => ({
  createSupabaseServerClient: vi.fn(),
  headers: vi.fn(),
  redirect: vi.fn(),
  resolveIdentity: vi.fn(),
  resolveIdentityDetailed: vi.fn(),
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
  resolveSupabaseIdentity: mocks.resolveIdentityDetailed,
}));

import {
  requestPasswordReset,
  resendConfirmation,
  signIn,
  signUp,
  signOut as signOutAction,
  signOutAllDevices,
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
    mocks.resolveIdentityDetailed.mockImplementation(async () => {
      const identity = await mocks.resolveIdentity();
      return identity
        ? { status: "resolved", identity }
        : { status: "unauthenticated" };
    });
    mocks.headers.mockResolvedValue(
      new Headers({
        host: "zika.test",
        "x-forwarded-proto": "https",
      }),
    );
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://zika.test");
    vi.stubEnv("VERCEL_ENV", "development");
    vi.stubEnv("VERCEL_URL", "");
    vi.stubEnv("NEXT_PUBLIC_VERCEL_URL", "");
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

  function providerError(code: string, status = 400) {
    return new AuthApiError("private provider detail", status, code);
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
      data: {
        user: SYNTHETIC_USER,
        session: { access_token: "synthetic-session-token" },
        weakPassword: null,
      },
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

  it("resends signup confirmation without exposing whether an email is registered", async () => {
    const resend = vi.fn().mockResolvedValue({ error: null });
    mocks.createSupabaseServerClient.mockResolvedValue({ auth: { resend } });
    await expect(resendConfirmation({ code: "idle" }, formData([
      ["email", "person@example.com"], ["locale", "en"],
    ]))).resolves.toEqual({ code: "check_email", email: "person@example.com" });
    expect(resend).toHaveBeenCalledWith({ type: "signup", email: "person@example.com" });
  });

  it("returns a neutral confirmation when Supabase reports no matching signup account", async () => {
    const resend = vi.fn().mockResolvedValue({ error: providerError("user_not_found") });
    mocks.createSupabaseServerClient.mockResolvedValue({ auth: { resend } });
    await expect(resendConfirmation({ code: "idle" }, formData([
      ["email", "unknown@example.com"],
    ]))).resolves.toEqual({ code: "check_email", email: "unknown@example.com" });
  });

  it("preserves the resend rate-limit message", async () => {
    const resend = vi.fn().mockResolvedValue({ error: providerError("over_email_send_rate_limit", 429) });
    mocks.createSupabaseServerClient.mockResolvedValue({ auth: { resend } });
    await expect(resendConfirmation({ code: "idle" }, formData([
      ["email", "person@example.com"],
    ]))).resolves.toEqual({ code: "rate_limited", email: "person@example.com" });
  });

  it("rejects malformed login credentials before contacting Supabase", async () => {
    const result = await signIn(
      { code: "idle" },
      formData([
        ["email", "not-an-email"],
        ["password", "short"],
      ]),
    );

    expect(result).toEqual({
      code: "invalid_email",
      email: "not-an-email",
      field: "email",
    });
    expect(mocks.createSupabaseServerClient).not.toHaveBeenCalled();
  });

  it("distinguishes a missing signup password from a non-empty weak password", async () => {
    const empty = await signUp({ code: "idle" }, formData([
      ["email", "person@example.com"],
      ["password", ""],
      ["confirmPassword", ""],
    ]));
    expect(empty).toEqual({
      code: "password_required",
      email: "person@example.com",
      field: "password",
    });

    const weak = await signUp({ code: "idle" }, formData([
      ["email", "person@example.com"],
      ["password", "Aa1!abc"],
      ["confirmPassword", "Aa1!abc"],
    ]));
    expect(weak).toEqual({
      code: "weak_password",
      email: "person@example.com",
      field: "password",
    });
    expect(mocks.createSupabaseServerClient).not.toHaveBeenCalled();
  });

  it("reports invalid signup email at the email field before contacting Supabase", async () => {
    const result = await signUp(
      { code: "idle" },
      formData([
        ["email", "not-an-email"],
        ["password", "legacy"],
        ["confirmPassword", "legacy"],
      ]),
    );

    expect(result).toEqual({
      code: "invalid_email",
      email: "not-an-email",
      field: "email",
    });
    expect(mocks.createSupabaseServerClient).not.toHaveBeenCalled();
  });

  it("bounds email and full-name values returned in action state", async () => {
    const oversizedEmail = `${"a".repeat(321)}@example.com`;
    const login = await signIn(
      { code: "idle" },
      formData([
        ["email", oversizedEmail],
        ["password", "x"],
      ]),
    );
    expect(login.email).toHaveLength(320);
    expect(login.field).toBe("email");

    const signup = await signUp(
      { code: "idle" },
      formData([
        ["email", "person@example.com"],
        ["full_name", "N".repeat(201)],
        ["password", "Aa1!abcd"],
        ["confirmPassword", "Aa1!abcd"],
      ]),
    );
    expect(signup.fullName).toHaveLength(200);
    expect(signup.field).toBe("full_name");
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
          ["next", "/am/dashboard"],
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
          ["next", "/am/dashboard"],
        ]),
      ),
    ).resolves.toEqual({
      code: "workspace_unavailable",
      email: SYNTHETIC_USER.email,
    });
    expect(mocks.redirect).not.toHaveBeenCalled();
  });

  it("reports a missing identity session after successful sign-in as expired", async () => {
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
      code: "session_expired",
      email: SYNTHETIC_USER.email,
    });
    expect(mocks.redirect).not.toHaveBeenCalled();
  });

  it("reports identity backend failures after sign-in as temporary failures", async () => {
    makeAuthSupabase();
    mocks.resolveIdentityDetailed.mockResolvedValue({ status: "unavailable" });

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
      code: "temporary_failure",
      email: SYNTHETIC_USER.email,
    });
  });

  it("reports permission backend failures separately from authorization denial", async () => {
    makeAuthSupabase({ rpcError: new Error("private RPC detail") });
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
    ).resolves.toEqual({
      code: "temporary_failure",
      email: SYNTHETIC_USER.email,
    });
  });

  it("honors a safe internal next destination only after workspace authorization", async () => {
    const { rpc } = makeAuthSupabase({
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
          ["next", "/en/dashboard?tab=profile"],
        ]),
      ),
    ).rejects.toThrow("redirect:/en/dashboard?tab=profile");
    expect(rpc).toHaveBeenCalledWith("has_permission", {
      _permission: "profiles.read_self",
    });
  });

  it("maps invalid Supabase credentials to the safe generic login outcome and preserves email", async () => {
    makeAuthSupabase({
      signInError: providerError("invalid_credentials"),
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

  it("does not apply signup strength rules to an existing login password", async () => {
    const { signInWithPassword } = makeAuthSupabase({
      signInError: providerError("invalid_credentials"),
    });

    await expect(
      signIn(
        { code: "idle" },
        formData([
          ["email", SYNTHETIC_USER.email],
          ["password", "x"],
        ]),
      ),
    ).resolves.toEqual({
      code: "invalid_credentials",
      email: SYNTHETIC_USER.email,
    });
    expect(signInWithPassword).toHaveBeenCalledWith({
      email: SYNTHETIC_USER.email,
      password: "x",
    });
  });

  it("shows the email confirmation outcome for an unconfirmed email", async () => {
    makeAuthSupabase({
      signInError: providerError("email_not_confirmed"),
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
      code: "email_not_confirmed",
      email: SYNTHETIC_USER.email,
    });
  });

  it("does not reveal a banned account during login", async () => {
    makeAuthSupabase({
      signInError: providerError("user_banned", 403),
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
      signInError: providerError("over_request_rate_limit", 429),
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
    signInWithPassword.mockRejectedValueOnce(
      new AuthRetryableFetchError("private network detail", 0),
    );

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
      signInError: providerError("unexpected_failure", 503),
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

  it("reports an empty signup password as required", async () => {
    const result = await signUp(
      { code: "idle" },
      formData([
        ["email", "user@example.com"],
        ["password", ""],
        ["confirmPassword", ""],
      ]),
    );

    expect(result).toEqual({
      code: "password_required",
      email: "user@example.com",
      field: "password",
    });
    expect(mocks.createSupabaseServerClient).not.toHaveBeenCalled();
  });

  it("reports a non-empty password that fails complexity as weak, not missing", async () => {
    const result = await signUp(
      { code: "idle" },
      formData([
        ["email", "user@example.com"],
        ["password", "Password123"],
        ["confirmPassword", "Password123"],
      ]),
    );

    expect(result).toEqual({
      code: "weak_password",
      email: "user@example.com",
      field: "password",
    });
    expect(mocks.createSupabaseServerClient).not.toHaveBeenCalled();
  });

  it("ignores client-supplied role data during registration", async () => {
    const signUpWithPassword = vi.fn().mockResolvedValue({
      data: { user: null, session: null },
      error: null,
    });
    mocks.createSupabaseServerClient.mockResolvedValue({
      auth: { signUp: signUpWithPassword },
    });

    const result = await signUp(
      { code: "idle" },
      formData([
        ["email", "user@example.com"],
        ["full_name", "Test Account"],
        ["password", "Good-Password9!"],
        ["confirmPassword", "Good-Password9!"],
        ["locale", "en"],
        ["role", "platform_owner"],
      ]),
    );

    expect(result).toEqual({
      code: "check_email",
      email: "user@example.com",
      fullName: "Test Account",
    });
    expect(signUpWithPassword).toHaveBeenCalledWith({
      email: "user@example.com",
      password: "Good-Password9!",
      options: {
        emailRedirectTo: "https://zika.test/en/auth/callback",
        data: {
          full_name: "Test Account",
          preferred_locale: "en",
        },
      },
    });
  });

  it("normalizes an untrusted signup locale before sending metadata", async () => {
    const signUpWithPassword = vi.fn().mockResolvedValue({
      data: { user: null, session: null },
      error: null,
    });
    mocks.createSupabaseServerClient.mockResolvedValue({
      auth: { signUp: signUpWithPassword },
    });

    await signUp(
      { code: "idle" },
      formData([
        ["email", "user@example.com"],
        ["password", "MyP@ssw0rd"],
        ["confirmPassword", "MyP@ssw0rd"],
        ["locale", "fr"],
      ]),
    );

    expect(signUpWithPassword).toHaveBeenCalledWith(
      expect.objectContaining({
        options: expect.objectContaining({
          emailRedirectTo: "https://zika.test/am/auth/callback",
          data: {
            full_name: null,
            preferred_locale: "am",
          },
        }),
      }),
    );
  });

  it("lets Supabase enforce signup password strength and maps it to the password field", async () => {
    const signUpWithPassword = vi.fn().mockResolvedValue({
      data: { user: null, session: null },
      error: providerError("weak_password"),
    });
    mocks.createSupabaseServerClient.mockResolvedValue({
      auth: { signUp: signUpWithPassword },
    });

    await expect(
      signUp(
        { code: "idle" },
        formData([
          ["email", "user@example.com"],
          ["full_name", "Test Account"],
          ["password", "MyP@ssw0rd"],
          ["confirmPassword", "MyP@ssw0rd"],
          ["locale", "en"],
        ]),
      ),
    ).resolves.toEqual({
      code: "weak_password",
      email: "user@example.com",
      fullName: "Test Account",
      field: "password",
    });
    expect(signUpWithPassword).toHaveBeenCalledWith(
      expect.objectContaining({
        email: "user@example.com",
        password: "MyP@ssw0rd",
      }),
    );
  });

  it("routes an immediately authenticated signup only after server authorization", async () => {
    const signUpWithPassword = vi.fn().mockResolvedValue({
      data: {
        user: SYNTHETIC_USER,
        session: { access_token: "synthetic-session-token" },
        weakPassword: null,
      },
      error: null,
    });
    const supabase = {
      auth: {
        signUp: signUpWithPassword,
        getClaims: vi.fn().mockResolvedValue({
          data: { claims: { sub: SYNTHETIC_USER.id } },
          error: null,
        }),
      },
      rpc: vi.fn().mockResolvedValue({ data: true, error: null }),
    };
    mocks.createSupabaseServerClient.mockResolvedValue(supabase);
    mocks.resolveIdentity.mockResolvedValue(SYNTHETIC_CUSTOMER_CONTEXT);

    await expect(
      signUp(
        { code: "idle" },
        formData([
          ["email", SYNTHETIC_USER.email],
          ["full_name", "Test Person"],
          ["password", "Good-Password9!"],
          ["confirmPassword", "Good-Password9!"],
          ["locale", "en"],
          ["role", "platform_owner"],
        ]),
      ),
    ).rejects.toThrow("redirect:/en/dashboard");

    expect(signUpWithPassword).toHaveBeenCalledWith({
      email: SYNTHETIC_USER.email,
      password: "Good-Password9!",
      options: {
        emailRedirectTo: "https://zika.test/en/auth/callback",
        data: {
          full_name: "Test Person",
          preferred_locale: "en",
        },
      },
    });
  });

  it("reports signup permission backend failures as temporary failures", async () => {
    const signUpWithPassword = vi.fn().mockResolvedValue({
      data: {
        user: SYNTHETIC_USER,
        session: { access_token: "synthetic-session-token" },
      },
      error: null,
    });
    mocks.createSupabaseServerClient.mockResolvedValue({
      auth: {
        signUp: signUpWithPassword,
        getClaims: vi.fn().mockResolvedValue({
          data: { claims: { sub: SYNTHETIC_USER.id } },
          error: null,
        }),
      },
      rpc: vi.fn().mockResolvedValue({
        data: null,
        error: new Error("private RPC detail"),
      }),
    });
    mocks.resolveIdentity.mockResolvedValue(SYNTHETIC_CUSTOMER_CONTEXT);

    await expect(
      signUp(
        { code: "idle" },
        formData([
          ["email", SYNTHETIC_USER.email],
          ["password", "Good-Password9!"],
          ["confirmPassword", "Good-Password9!"],
          ["locale", "en"],
        ]),
      ),
    ).resolves.toEqual({
      code: "temporary_failure",
      email: SYNTHETIC_USER.email,
    });
  });

  it("returns the generic confirmation result for a duplicate signup error", async () => {
    const signUpWithPassword = vi.fn().mockResolvedValue({
      error: providerError("user_already_exists"),
    });
    mocks.createSupabaseServerClient.mockResolvedValue({
      auth: { signUp: signUpWithPassword },
    });

    await expect(
      signUp(
        { code: "idle" },
        formData([
          ["email", "existing@example.com"],
          ["password", "Good-Password9!"],
          ["confirmPassword", "Good-Password9!"],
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
      ["password", "Good-Password9!"],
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
        data: {
          user: { identities: [{ id: "synthetic-identity" }] },
          session: null,
        },
        error: null,
      })
      .mockResolvedValueOnce({
        data: { user: { identities: [] }, session: null },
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
          ["password", "Good-Password9!"],
          ["confirmPassword", "Good-Password9!"],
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

  it("uses the configured origin instead of a caller-controlled signup origin", async () => {
    mocks.headers.mockResolvedValue(
      new Headers({
        host: "zika.test",
        origin: "https://untrusted.example",
        "x-forwarded-proto": "https",
      }),
    );
    const signUpWithPassword = vi.fn().mockResolvedValue({
      data: { user: null, session: null },
      error: null,
    });
    mocks.createSupabaseServerClient.mockResolvedValue({
      auth: { signUp: signUpWithPassword },
    });

    await expect(
      signUp(
        { code: "idle" },
        formData([
          ["email", SYNTHETIC_USER.email],
          ["password", "Good-Password9!"],
          ["confirmPassword", "Good-Password9!"],
          ["locale", "en"],
        ]),
      ),
    ).resolves.toEqual({
      code: "check_email",
      email: SYNTHETIC_USER.email,
    });
    expect(signUpWithPassword).toHaveBeenCalledWith(
      expect.objectContaining({
        options: expect.objectContaining({
          emailRedirectTo: "https://zika.test/en/auth/callback",
        }),
      }),
    );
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

  it("directs a successfully authenticated weak-password session to account security", async () => {
    const { signInWithPassword } = makeAuthSupabase();
    signInWithPassword.mockResolvedValueOnce({
      data: {
        user: SYNTHETIC_USER,
        session: { access_token: "synthetic-session-token" },
        weakPassword: { reasons: ["length"] },
      },
      error: null,
    });
    mocks.resolveIdentity.mockResolvedValue(SYNTHETIC_CUSTOMER_CONTEXT);

    await expect(
      signIn(
        { code: "idle" },
        formData([
          ["email", SYNTHETIC_USER.email],
          ["password", "legacy-password"],
          ["locale", "en"],
        ]),
      ),
    ).rejects.toThrow(
      "redirect:/en/account/security?notice=weak_password",
    );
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

  it("uses the configured origin instead of a caller-controlled recovery origin", async () => {
    mocks.headers.mockResolvedValue(
      new Headers({
        host: "zika.test",
        origin: "https://attacker.example",
        "x-forwarded-proto": "https",
      }),
    );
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

    expect(result).toEqual({
      code: "password_reset",
      email: "user@example.com",
    });
    expect(resetPasswordForEmail).toHaveBeenCalledWith(
      "user@example.com",
      expect.objectContaining({
        redirectTo: expect.stringContaining("https://zika.test/en/auth/callback"),
      }),
    );
  });

  it("preserves recovery email and maps invalid, rate-limited, and failed requests", async () => {
    await expect(
      requestPasswordReset(
        { code: "idle" },
        formData([["email", "not-an-email"]]),
      ),
    ).resolves.toEqual({
      code: "invalid_email",
      email: "not-an-email",
      field: "email",
    });

    const resetPasswordForEmail = vi.fn()
      .mockResolvedValueOnce({
        error: providerError("over_email_send_rate_limit", 429),
      })
      .mockRejectedValueOnce(
        new AuthRetryableFetchError("private network detail", 0),
      );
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

  it("uses the same recovery confirmation when Supabase reports no matching user", async () => {
    const resetPasswordForEmail = vi.fn().mockResolvedValue({
      error: providerError("user_not_found"),
    });
    mocks.createSupabaseServerClient.mockResolvedValue({
      auth: { resetPasswordForEmail },
    });

    await expect(
      requestPasswordReset(
        { code: "idle" },
        formData([["email", "unknown@example.com"]]),
      ),
    ).resolves.toEqual({
      code: "password_reset",
      email: "unknown@example.com",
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

  it("maps thrown logout network failures without exposing provider details", async () => {
    const signOut = vi.fn().mockRejectedValue(
      new AuthRetryableFetchError("private network detail", 0),
    );
    mocks.createSupabaseServerClient.mockResolvedValue({
      auth: { signOut },
    });

    await expect(
      signOutAction({ code: "idle" }, formData([["locale", "en"]])),
    ).resolves.toEqual({ code: "temporary_failure" });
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
    const signOut = vi.fn().mockResolvedValue({ error: null });
    mocks.createSupabaseServerClient.mockResolvedValue({
      auth: { signOut },
    });

    await expect(
      signOutAction({ code: "idle" }, formData([["locale", "en"]])),
    ).rejects.toThrow("redirect:/en");
    expect(signOut).toHaveBeenCalledWith({ scope: "global" });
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
        formData([
          ["password", "New-Password-123!"],
          ["confirmPassword", "New-Password-123!"],
        ]),
      ),
    ).resolves.toEqual({ code: "session_expired" });
    expect(updateUser).not.toHaveBeenCalled();
  });

  it("rejects missing or mismatched new-password confirmation before Supabase", async () => {
    const updateUser = vi.fn();
    const supabase = { auth: { updateUser } };
    mocks.createSupabaseServerClient.mockResolvedValue(supabase);

    await expect(
      updatePassword(
        { code: "idle" },
        formData([["password", "New-Password-123!"]]),
      ),
    ).resolves.toEqual({
      code: "invalid",
      field: "confirmPassword",
    });
    await expect(
      updatePassword(
        { code: "idle" },
        formData([
          ["password", "New-Password-123!"],
          ["confirmPassword", "Different-Password-3!"],
        ]),
      ),
    ).resolves.toEqual({
      code: "password_mismatch",
      field: "confirmPassword",
    });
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
    mocks.resolveIdentity.mockResolvedValue({
      ...SYNTHETIC_CUSTOMER_CONTEXT,
      userId: "authenticated-user",
    });

    await expect(
      updatePassword(
        { code: "idle" },
        formData([
          ["password", "New-Password-123!"],
          ["confirmPassword", "New-Password-123!"],
          ["locale", "en"],
        ]),
      ),
    ).resolves.toEqual({ code: "password_updated" });
    expect(updateUser).toHaveBeenCalledWith({
      password: "New-Password-123!",
    });
    expect(mocks.redirect).not.toHaveBeenCalled();
  });

  it("reports identity backend failures during password update without claiming expiration", async () => {
    const updateUser = vi.fn();
    mocks.createSupabaseServerClient.mockResolvedValue({
      auth: {
        getClaims: vi.fn().mockResolvedValue({
          data: { claims: { sub: "authenticated-user" } },
          error: null,
        }),
        updateUser,
      },
    });
    mocks.resolveIdentityDetailed.mockResolvedValue({ status: "unavailable" });

    await expect(
      updatePassword(
        { code: "idle" },
        formData([
          ["password", "New-Password-123!"],
          ["confirmPassword", "New-Password-123!"],
          ["locale", "en"],
        ]),
      ),
    ).resolves.toEqual({ code: "temporary_failure" });
    expect(updateUser).not.toHaveBeenCalled();
  });

  it("maps Supabase weak-password errors to the reset password field", async () => {
    const updateUser = vi.fn().mockResolvedValue({
      error: providerError("weak_password"),
    });
    mocks.createSupabaseServerClient.mockResolvedValue({
      auth: {
        getClaims: vi.fn().mockResolvedValue({
          data: { claims: { sub: "authenticated-user" } },
          error: null,
        }),
        updateUser,
      },
    });
    mocks.resolveIdentity.mockResolvedValue({
      ...SYNTHETIC_CUSTOMER_CONTEXT,
      userId: "authenticated-user",
    });

    await expect(
      updatePassword(
        { code: "idle" },
        formData([
          ["password", "MyP@ssw0rd"],
          ["confirmPassword", "MyP@ssw0rd"],
        ]),
      ),
    ).resolves.toEqual({
      code: "weak_password",
      field: "password",
    });
    expect(updateUser).toHaveBeenCalledWith({ password: "MyP@ssw0rd" });
    expect(mocks.redirect).not.toHaveBeenCalled();
  });

  it("maps thrown password-update network failures without claiming success", async () => {
    const updateUser = vi.fn().mockRejectedValue(
      new AuthRetryableFetchError("private network detail", 0),
    );
    mocks.createSupabaseServerClient.mockResolvedValue({
      auth: {
        getClaims: vi.fn().mockResolvedValue({
          data: { claims: { sub: "authenticated-user" } },
          error: null,
        }),
        updateUser,
      },
    });
    mocks.resolveIdentity.mockResolvedValue({
      ...SYNTHETIC_CUSTOMER_CONTEXT,
      userId: "authenticated-user",
    });

    await expect(
      updatePassword(
        { code: "idle" },
        formData([
          ["password", "MyP@ssw0rd"],
          ["confirmPassword", "MyP@ssw0rd"],
          ["locale", "en"],
        ]),
      ),
    ).resolves.toEqual({ code: "temporary_failure" });
    expect(mocks.redirect).not.toHaveBeenCalled();
  });
  it("uses local-only scope for the default sign-out action", async () => {
    const signOut = vi.fn().mockResolvedValue({ error: null });
    mocks.createSupabaseServerClient.mockResolvedValue({ auth: { signOut } });
    await expect(
      signOutAction({ code: "idle" }, formData([["locale", "en"]])),
    ).rejects.toThrow("redirect:/en");
    expect(signOut).toHaveBeenCalledWith({ scope: "local" });
  });

  it("uses global scope only for the explicit sign-out-all-devices action", async () => {
    const signOut = vi.fn().mockResolvedValue({ error: null });
    mocks.createSupabaseServerClient.mockResolvedValue({ auth: { signOut } });
    await expect(
      signOutAllDevices({ code: "idle" }, formData([["locale", "en"]])),
    ).rejects.toThrow("redirect:/en");
    expect(signOut).toHaveBeenCalledWith({ scope: "global" });
  });

});
