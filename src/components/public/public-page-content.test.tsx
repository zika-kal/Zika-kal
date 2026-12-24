import { NextIntlClientProvider } from "next-intl";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import am from "../../../messages/am.json";
import en from "../../../messages/en.json";
import { PublicPageContent } from "./public-page-content";

describe("public page content", () => {
  it("renders the About page as available without inventing feature data", () => {
    const markup = renderToStaticMarkup(
      <NextIntlClientProvider locale="en" messages={en} timeZone="UTC">
        <PublicPageContent pageId="public.about" />
      </NextIntlClientProvider>,
    );

    expect(markup).toContain("<h1");
    expect(markup).toContain("About ZIKA");
    expect(markup).toContain("Features remain marked as coming soon");
    expect(markup).not.toContain('data-state="comingSoon"');
  });

  it("shows localized Coming Soon content for unavailable modules", () => {
    const markup = renderToStaticMarkup(
      <NextIntlClientProvider locale="am" messages={am} timeZone="UTC">
        <PublicPageContent pageId="public.products" />
      </NextIntlClientProvider>,
    );

    expect(markup).toContain("ምርቶች");
    expect(markup).toContain('data-state="comingSoon"');
    expect(markup).toContain("የምርት ዝርዝሮችና ግዢ ገና አይገኙም");
  });
});
