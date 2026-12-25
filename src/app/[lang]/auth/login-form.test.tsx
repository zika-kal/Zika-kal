import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { LoginForm } from "./login-form";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
}));

vi.mock("@/app/actions/auth", () => ({
  signIn: async () => ({ code: "idle" }),
  signUp: async () => ({ code: "idle" }),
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

describe("authentication form structure", () => {
  it("renders a labeled login form with localized recovery and registration links", () => {
    const markup = renderToStaticMarkup(
      <LoginForm locale="en" mode="login" next="/en/dashboard" />,
    );

    expect(markup).toContain('for="login-email"');
    expect(markup).toContain('name="email"');
    expect(markup).toContain('name="password"');
    expect(markup).toContain('aria-label="showPassword"');
    expect(markup).toContain('href="/forgot-password"');
    expect(markup).toContain('href="/register"');
    expect(markup).toContain('name="next" value="/en/dashboard"');
  });

  it("renders independent accessible password controls and an associated confirmation field", () => {
    const markup = renderToStaticMarkup(
      <LoginForm locale="am" mode="register" />,
    );

    expect(markup).toContain('for="register-password"');
    expect(markup).toContain('for="register-confirm-password"');
    expect(markup).toContain('name="confirmPassword"');
    expect(markup).toContain('aria-controls="register-password"');
    expect(markup).toContain('aria-controls="register-confirm-password"');
    expect(markup.match(/aria-label="showPassword"/g)).toHaveLength(2);
    expect(markup).toContain('href="/login"');
    expect(markup).toContain('type="password"');
    expect(markup).toContain("passwordHint");
  });
});
