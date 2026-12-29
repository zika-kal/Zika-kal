import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import ForgotPasswordPage from "./page";

vi.mock("next-intl/server", () => ({
  getTranslations: async () => (key: string) => key,
}));

vi.mock("../auth/recovery-form", () => ({
  RecoveryForm: () => <form />,
}));

describe("forgot password feedback", () => {
  it("shows a temporary-service message for a temporary failure", async () => {
    const page = await ForgotPasswordPage({
      params: Promise.resolve({ lang: "en" }),
      searchParams: Promise.resolve({ error: "temporary_failure" }),
    });

    expect(renderToStaticMarkup(page)).toContain("temporaryFailure");
  });
});
