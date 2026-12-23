import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { PublicShell } from "./public-shell";
import { DashboardShell } from "./workspace-shell";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
}));

vi.mock("@/components/shells/shell-header", () => ({
  ShellHeader: () => <header />,
}));

vi.mock("@/components/shells/shell-footer", () => ({
  ShellFooter: () => <footer />,
}));

vi.mock("@/components/shells/shell-navigation", () => ({
  ShellNavigation: () => <nav />,
}));

describe("shell accessibility structure", () => {
  it("renders a localized skip link and main landmark", () => {
    const markup = renderToStaticMarkup(
      <PublicShell lang="en">
        <p>Content</p>
      </PublicShell>,
    );

    expect(markup).toContain('href="#main-content"');
    expect(markup).toContain('id="main-content"');
    expect(markup).toContain("skipToContent");
  });

  it("renders the workspace skip link and main landmark", () => {
    const markup = renderToStaticMarkup(
      <DashboardShell lang="am">
        <p>Content</p>
      </DashboardShell>,
    );

    expect(markup).toContain('href="#main-content"');
    expect(markup).toContain('id="main-content"');
  });
});
