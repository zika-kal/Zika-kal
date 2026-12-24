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
  LifecycleBadge: () => null,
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
    expect(customerMarkup).not.toContain('href="/admin"');
    expect(multiRoleMarkup).toContain('href="/dashboard"');
    expect(multiRoleMarkup).toContain('href="/admin"');
    expect(multiRoleMarkup).toContain('aria-current="page"');
  });
});
