import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

vi.mock("../auth/auth-page", () => ({
  AuthPage: ({
    callbackError,
  }: {
    callbackError?: string;
  }) => <div data-callback-error={callbackError} />,
}));

import LoginPage from "./page";

describe("login callback feedback", () => {
  it("preserves a callback rate-limit state for the localized login form", async () => {
    const page = await LoginPage({
      params: Promise.resolve({ lang: "en" }),
      searchParams: Promise.resolve({ error: "rate_limited" }),
    });

    expect(renderToStaticMarkup(page)).toContain(
      'data-callback-error="rate_limited"',
    );
  });
});
