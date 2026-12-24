import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { PublicPageRenderer } from "./public-page-renderer";
import {
  resolvePageConfig,
} from "@/modules/page-management/page-config-resolver";
import { createPageRegistry } from "@/modules/page-management/page-registry";
import type { ResolvedPageConfig } from "@/modules/page-management/page-config.types";

vi.mock("next-intl", () => ({
  useTranslations: () => Object.assign(
    (key: string) => key,
    { raw: (key: string) => key },
  ),
}));

vi.mock("@/components/shells/public-shell", () => ({
  PublicShell: ({ children }: { children: React.ReactNode }) => (
    <div data-shell="public">{children}</div>
  ),
}));

vi.mock("@/i18n/navigation", () => ({
  Link: ({
    href,
    children,
    ...props
  }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

function createResolvedPage(
  update: (page: ResolvedPageConfig) => ResolvedPageConfig = (page) => page,
) {
  return update(resolvePageConfig("public.home"));
}

describe("public page section renderer", () => {
  it("renders every configured homepage section in order", () => {
    const markup = renderToStaticMarkup(
      <PublicPageRenderer
        lang="en"
        resolvedPage={resolvePageConfig("public.home")}
      />,
    );
    const sectionIds = [
      "home-hero",
      "home-explore",
      "home-creator-paths",
      "home-availability",
      "home-final-cta",
    ];
    const positions = sectionIds.map((id) =>
      markup.indexOf(`data-section-id="${id}"`),
    );

    expect(positions.every((position) => position >= 0)).toBe(true);
    expect(positions).toEqual([...positions].sort((a, b) => a - b));
    expect(markup).toContain('data-page-layout="workspace"');
    expect(markup).toContain("hero.identity");
    expect(markup).toContain('href="/marketplace"');
    expect(markup).toContain('href="/about"');
  });

  it("applies page and section design overrides to rendered sections", () => {
    const homeConfig = resolvePageConfig("public.home").config;
    const heroSection = homeConfig.design.sections[0];
    const heroComponent = homeConfig.design.components.find(
      (component) => component.id === heroSection.componentId,
    );
    if (!heroComponent) throw new Error("Homepage hero component is missing.");

    const registry = createPageRegistry([
      {
        ...homeConfig,
        id: "test.public-home",
        route: "/[lang]/test-home",
        design: {
          ...homeConfig.design,
          overrides: {
            ...homeConfig.design.overrides,
            surface: "surface-muted",
          },
          sections: [
            {
              ...heroSection,
              overrides: { surface: "surface-elevated" },
            },
          ],
          components: [heroComponent],
        },
      },
    ]);
    const resolvedPage = resolvePageConfig("test.public-home", { registry });
    const markup = renderToStaticMarkup(
      <PublicPageRenderer lang="en" resolvedPage={resolvedPage} />,
    );

    expect(markup).toContain('data-page-surface="surface-muted"');
    expect(markup).toContain('data-section-surface="surface-elevated"');
  });

  it("renders an explicit error state for an unregistered component", () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    const resolvedPage = createResolvedPage((page) => ({
      ...page,
      sections: [
        {
          ...page.sections[0],
          componentId: "unknown.component",
        },
      ],
    }));

    const markup = renderToStaticMarkup(
      <PublicPageRenderer lang="en" resolvedPage={resolvedPage} />,
    );

    expect(markup).toContain('data-state="error"');
    expect(markup).toContain("componentUnavailableTitle");
    expect(log).toHaveBeenCalledWith(
      'Public page "public.home" references unsupported component "unknown.component".',
    );
    log.mockRestore();
  });

  it("renders disabled component configurations as unavailable", () => {
    const resolvedPage = createResolvedPage((page) => ({
      ...page,
      sections: [
        {
          ...page.sections[0],
          componentVariant: "disabled",
        },
      ],
    }));

    const markup = renderToStaticMarkup(
      <PublicPageRenderer lang="en" resolvedPage={resolvedPage} />,
    );

    expect(markup).toContain("<fieldset");
    expect(markup).toContain("disabledContent");
  });
});
