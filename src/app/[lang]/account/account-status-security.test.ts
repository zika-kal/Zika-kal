import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  resolve: vi.fn(),
  redirect: vi.fn(),
}));

vi.mock("@/modules/identity/identity.server", () => ({
  supabaseIdentityProvider: { resolve: mocks.resolve },
}));

vi.mock("next/navigation", () => ({
  redirect: mocks.redirect,
}));

vi.mock("next-intl/server", () => ({
  getTranslations: async () => (key: string) => key,
}));

import AccountSecurityPage from "./security/page";
import ResetPasswordPage from "../reset-password/page";

describe("account status security routes", () => {
  beforeEach(() => {
    vi.clearAllMocks();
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

    expect(mocks.redirect).toHaveBeenCalledWith("/en/forgot-password");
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
