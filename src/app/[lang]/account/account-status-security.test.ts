import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

const mocks = vi.hoisted(() => ({
  resolve: vi.fn(),
  resolveDetailed: vi.fn(),
  redirect: vi.fn(),
}));

vi.mock("@/modules/identity/identity.server", () => ({
  supabaseIdentityProvider: { resolve: mocks.resolve },
  resolveSupabaseIdentity: mocks.resolveDetailed,
}));

vi.mock("next/navigation", () => ({
  redirect: mocks.redirect,
}));

vi.mock("next-intl/server", () => ({
  getTranslations: async () => (key: string) => key,
}));

import AccountSecurityPage from "./security/page";
import ResetPasswordPage from "../reset-password/page";
import ForgotPasswordPage from "../forgot-password/page";

vi.mock("../auth/recovery-form", () => ({
  RecoveryForm: () => null,
}));

describe("account status security routes", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.resolveDetailed.mockImplementation(async () => {
      const identity = await mocks.resolve();
      return identity
        ? { status: "resolved", identity }
        : { status: "unauthenticated" };
    });
  });

  it("redirects suspended identities away from account security", async () => {
    mocks.resolve.mockResolvedValue({
      userId: "suspended-user",
      accountActive: false,
      roles: [],
      permissions: [],
    });

    await AccountSecurityPage({
      params: Promise.resolve({ lang: "en" }),
    });

    expect(mocks.redirect).toHaveBeenCalledWith(
      "/en/login?next=/en/account/security",
    );
  });

  it("redirects missing identities away from password reset", async () => {
    mocks.resolve.mockResolvedValue(null);

    await ResetPasswordPage({
      params: Promise.resolve({ lang: "en" }),
    });

    expect(mocks.redirect).toHaveBeenCalledWith(
      "/en/forgot-password?error=session_expired",
    );
  });

  it("reports a recovery service outage separately from an expired session", async () => {
    mocks.resolveDetailed.mockResolvedValue({ status: "unavailable" });

    await ResetPasswordPage({
      params: Promise.resolve({ lang: "en" }),
    });

    expect(mocks.redirect).toHaveBeenCalledWith(
      "/en/forgot-password?error=temporary_failure",
    );
  });

  it("shows only allowlisted localized recovery feedback", async () => {
    const page = await ForgotPasswordPage({
      params: Promise.resolve({ lang: "am" }),
      searchParams: Promise.resolve({ error: "session_expired" }),
    });

    expect(renderToStaticMarkup(page)).toContain("sessionExpired");

    const untrustedPage = await ForgotPasswordPage({
      params: Promise.resolve({ lang: "am" }),
      searchParams: Promise.resolve({ error: "provider-secret" }),
    });

    expect(renderToStaticMarkup(untrustedPage)).not.toContain("provider-secret");
  });

  it("renders active account security and reset routes", async () => {
    const identity = {
      userId: "active-user",
      accountActive: true,
      roles: [{ role: "customer", active: true }],
      permissions: ["profiles.read_self"],
    };
    mocks.resolve.mockResolvedValue(identity);

    await expect(AccountSecurityPage({
      params: Promise.resolve({ lang: "en" }),
    })).resolves.toBeTruthy();
    await expect(ResetPasswordPage({
      params: Promise.resolve({ lang: "en" }),
    })).resolves.toBeTruthy();
    expect(mocks.redirect).not.toHaveBeenCalled();
  });
});
