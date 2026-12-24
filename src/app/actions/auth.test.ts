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

  it("rejects malformed login credentials before contacting Supabase", async () => {
    const result = await signIn(
      { code: "idle" },
      formData([
        ["email", "not-an-email"],
        ["password", "short"],
      ]),
    );

    expect(result).toEqual({ code: "invalid" });
    expect(mocks.createSupabaseServerClient).not.toHaveBeenCalled();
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
        ["locale", "en"],
        ["role", "platform_owner"],
      ]),
    );

    expect(result).toEqual({ code: "check_email" });
    expect(signUpWithPassword).toHaveBeenCalledWith({
      email: "user@example.com",
      password: "long-enough-password",
      options: {
        emailRedirectTo: "https://zika.test/en/auth/callback",
      },
    });
  });

  it("uses the safe localized fallback after login if next is external", async () => {
    const signInWithPassword = vi.fn().mockResolvedValue({ error: null });
    mocks.createSupabaseServerClient.mockResolvedValue({
      auth: { signInWithPassword },
    });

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
    mocks.createSupabaseServerClient.mockResolvedValue({
      auth: { signInWithPassword: vi.fn().mockResolvedValue({ error: null }) },
    });
    mocks.resolveIdentity.mockResolvedValue({
      userId: "verified-user",
      accountActive: true,
      roles: [{ role: "admin", active: true }],
      permissions: [],
    });

    await expect(
      signIn(
        { code: "idle" },
        formData([
          ["email", "admin@example.com"],
          ["password", "long-enough-password"],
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

    expect(result).toEqual({ code: "check_email" });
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

    expect(result).toEqual({ code: "auth_failed" });
    expect(resetPasswordForEmail).not.toHaveBeenCalled();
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
