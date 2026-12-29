import { NextIntlClientProvider } from "next-intl";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import en from "../../../../../messages/en.json";

const mocks = vi.hoisted(() => ({
  resolveIdentity: vi.fn(),
}));

vi.mock("next-intl/server", () => ({
  getTranslations: async () => (key: string) => key,
}));

vi.mock("@/modules/identity/identity.server", () => ({
  supabaseIdentityProvider: { resolve: mocks.resolveIdentity },
}));

vi.mock("./sign-out-form", () => ({
  SignOutForm: () => <form />,
}));

import AccountSecurityPage from "./page";

describe("account security notices", () => {
  beforeEach(() => {
    mocks.resolveIdentity.mockResolvedValue({
      userId: "synthetic-user",
      accountActive: true,
      roles: [],
      permissions: [],
    });
  });

  it("does not claim a password update based on a caller-controlled query", async () => {
    const page = await AccountSecurityPage({
      params: Promise.resolve({ lang: "en" }),
      searchParams: Promise.resolve({ notice: "password_updated" }),
    });

    const markup = renderToStaticMarkup(
      <NextIntlClientProvider locale="en" messages={en} timeZone="UTC">
        {page}
      </NextIntlClientProvider>,
    );
    expect(markup).not.toContain("passwordUpdated");
  });
});
