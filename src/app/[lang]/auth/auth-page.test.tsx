import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { AuthPage } from "./auth-page";
import { authPageMetadata } from "./auth-metadata";

vi.mock("next-intl/server", () => ({
  getTranslations: async () => (key: string) => key,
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

vi.mock("./login-form", () => ({
  LoginForm: ({ mode }: { mode: string }) => (
    <form data-auth-mode={mode} />
  ),
}));

describe("authentication page shell", () => {
  it("provides localized titles for authentication routes", async () => {
    await expect(authPageMetadata("en", "loginTitle")).resolves.toEqual({
      title: "loginTitle | ZIKA",
    });
    await expect(authPageMetadata("am", "recoveryTitle")).resolves.toEqual({
      title: "recoveryTitle | ZIKA",
    });
  });

  it("uses a responsive, labeled auth card without changing public-site layout", async () => {
    const element = await AuthPage({
      locale: "en",
      mode: "login",
    });
    const markup = renderToStaticMarkup(element);

    expect(markup).toContain("<main");
    expect(markup).toContain("min-h-svh");
    expect(markup).toContain("sm:p-9");
    expect(markup).toContain('aria-labelledby="auth-title"');
    expect(markup).toContain("<h1");
    expect(markup).toContain('href="/"');
    expect(markup).toContain('data-auth-mode="login"');
  });

  it("renders the registration heading and existing localized mode", async () => {
    const element = await AuthPage({
      locale: "am",
      mode: "register",
    });
    const markup = renderToStaticMarkup(element);

    expect(markup).toContain("registerTitle");
    expect(markup).toContain('data-auth-mode="register"');
  });
});
