import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { PublicShell } from "./public-shell";
import { DashboardShell } from "./workspace-shell";
import { ShellNavigation } from "./shell-navigation";
import type { AuthorizationContext } from "@/modules/identity/authorization";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
}));

vi.mock("@/components/shells/shell-header", () => ({
  ShellHeader: () => <header />,
}));

vi.mock("@/components/shells/shell-footer", () => ({
  ShellFooter: () => <footer />,
}));

vi.mock("@/i18n/navigation", () => ({
  usePathname: () => "/dashboard",
  Link: ({
    href,
    children,
    ...props
  }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

vi.mock("@/components/ui/navigation", () => ({
  Navigation: ({ children, ...props }: React.HTMLAttributes<HTMLElement>) => (
    <nav {...props}>{children}</nav>
  ),
  NavigationItem: ({ children }: React.HTMLAttributes<HTMLLIElement>) => (
    <li>{children}</li>
  ),
  NavigationLink: ({ children }: React.HTMLAttributes<HTMLElement>) => children,
  NavigationList: ({ children }: React.HTMLAttributes<HTMLUListElement>) => (
    <ul>{children}</ul>
  ),
}));

vi.mock("@/components/lifecycle-badge", () => ({
  LifecycleBadge: ({ kind }: { kind: string }) => (
    <span data-lifecycle={kind}>{kind}</span>
  ),
}));

const customerContext: AuthorizationContext = {
  userId: "test-user",
  accountActive: true,
  roles: [{ role: "customer", active: true }],
  permissions: [],
};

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
      <DashboardShell lang="am" context={customerContext}>
        <p>Content</p>
      </DashboardShell>,
    );

    expect(markup).toContain('href="#main-content"');
    expect(markup).toContain('id="main-content"');
  });

  it("shows only server-authorized workspace destinations in navigation", () => {
    const customerMarkup = renderToStaticMarkup(
      <ShellNavigation
        variant="dashboard"
        workspaceRoutes={[{ id: "customer", href: "/dashboard" }]}
        activeWorkspace="customer"
      />,
    );
    const multiRoleMarkup = renderToStaticMarkup(
      <ShellNavigation
        variant="dashboard"
        workspaceRoutes={[
          { id: "customer", href: "/dashboard" },
          { id: "admin", href: "/admin" },
        ]}
        activeWorkspace="customer"
      />,
    );

    expect(customerMarkup).toContain('href="/dashboard"');
    expect(customerMarkup).toContain('href="/dashboard/orders"');
    expect(customerMarkup.match(/href="\/dashboard(?:\/[^"]*)?"/g)).toHaveLength(15);
    expect(customerMarkup).not.toContain('href="/dashboard/overview"');
    expect(customerMarkup).not.toContain('href="/admin"');
    expect(multiRoleMarkup).toContain('href="/dashboard"');
    expect(multiRoleMarkup).toContain('href="/admin"');
    expect(multiRoleMarkup).toContain('aria-current="page"');
  });

  it("renders registered public destinations without workspace routes", () => {
    const desktopMarkup = renderToStaticMarkup(
      <ShellNavigation variant="public" />,
    );
    const mobileMarkup = renderToStaticMarkup(
      <ShellNavigation variant="public" orientation="vertical" />,
    );

    expect(desktopMarkup).toContain('href="/marketplace"');
    expect(desktopMarkup).toContain('href="/products"');
    expect(desktopMarkup).toContain('href="/freelancers"');
    expect(desktopMarkup).not.toContain("comingSoon");
    expect(desktopMarkup).not.toContain('href="/dashboard"');
    expect(desktopMarkup).not.toContain('href="/admin"');
    expect(mobileMarkup).toContain("comingSoon");
  });

  it("adds localized auth destinations only to the public mobile menu", () => {
    const mobileMarkup = renderToStaticMarkup(
      <ShellNavigation variant="public" orientation="vertical" />,
    );
    const desktopMarkup = renderToStaticMarkup(
      <ShellNavigation variant="public" />,
    );
    const workspaceMarkup = renderToStaticMarkup(
      <ShellNavigation variant="dashboard" />,
    );

    expect(mobileMarkup).toContain('href="/login"');
    expect(mobileMarkup).toContain('href="/register"');
    expect(mobileMarkup).toContain("login");
    expect(mobileMarkup).toContain("createAccount");
    expect(desktopMarkup).not.toContain('href="/login"');
    expect(desktopMarkup).not.toContain('href="/register"');
    expect(workspaceMarkup).not.toContain('href="/login"');
    expect(workspaceMarkup).not.toContain('href="/register"');
  });
});
