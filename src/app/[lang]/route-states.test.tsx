import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import RootNotFound from "../not-found";
import ErrorBoundary from "./error";
import Loading from "./loading";
import NotFound from "./not-found";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
}));

vi.mock("next-intl/server", () => ({
  getTranslations: async () => (key: string) => key,
  getLocale: async () => "am",
}));

describe("locale route states", () => {
  it("renders loading UI", () => {
    const markup = renderToStaticMarkup(<Loading />);

    expect(markup).toContain('role="status"');
    expect(markup).toContain('aria-busy="true"');
  });

  it("renders localized not-found UI", async () => {
    const markup = renderToStaticMarkup(await NotFound());

    expect(markup).toContain('data-state="empty"');
    expect(markup).toContain("notFound.title");
  });

  it("renders root not-found UI", async () => {
    const markup = renderToStaticMarkup(await RootNotFound());

    expect(markup).toContain('lang="am"');
    expect(markup).toContain('data-state="empty"');
  });

  it("renders error UI with retry", () => {
    const markup = renderToStaticMarkup(
      <ErrorBoundary retry={() => undefined} />,
    );

    expect(markup).toContain('role="alert"');
    expect(markup).toContain("error.retry");
  });
});
