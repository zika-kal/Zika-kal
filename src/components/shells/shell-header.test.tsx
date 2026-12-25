import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { ShellHeader } from "./shell-header";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
}));

vi.mock("@/components/language-selector", () => ({
  LanguageSelector: () => <div data-testid="language-selector" />,
}));

vi.mock("@/components/theme-selector", () => ({
  ThemeSelector: () => <div data-testid="theme-selector" />,
}));

vi.mock("@/i18n/navigation", () => ({
  Link: ({
    href,
    children,
    ...props
  }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

vi.mock("@/components/shells/shell-navigation", () => ({
  ShellNavigation: () => <nav />,
}));

describe("ShellHeader account navigation", () => {
  it("shows Login and Create Account actions in the public desktop header", () => {
    const markup = renderToStaticMarkup(<ShellHeader variant="public" />);

    expect(markup).toContain('href="/login"');
    expect(markup).toContain('href="/register"');
    expect(markup).toContain(">login</a>");
    expect(markup).toContain(">createAccount</a>");
    expect(markup).toContain("md:flex");
  });

  it("does not show public account actions in workspace headers", () => {
    const markup = renderToStaticMarkup(<ShellHeader variant="dashboard" />);

    expect(markup).not.toContain('href="/login"');
    expect(markup).not.toContain('href="/register"');
  });
});
