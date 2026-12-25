import { useTranslations } from "next-intl";
import { Link as LocaleLink } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Navigation,
  NavigationItem,
  NavigationLink,
  NavigationList,
} from "@/components/ui/navigation";
import {
  LifecycleBadge,
  type LifecycleKind,
} from "@/components/lifecycle-badge";
import type { WorkspaceId, WorkspaceRoute } from "@/modules/identity/authorization";
import { getPublicNavigationItems } from "@/modules/page-management/page-registry";

export type ShellVariant = "public" | "dashboard" | "admin";

type ShellNavigationItem = {
  href: string;
  label: string;
  lifecycle?: LifecycleKind;
};

const workspaceNavigationItems: Record<
  Exclude<ShellVariant, "public">,
  ShellNavigationItem[]
> = {
  dashboard: [
    { href: "/", label: "home" },
    { href: "/dashboard", label: "dashboard", lifecycle: "blocked" },
    { href: "/admin", label: "admin", lifecycle: "blocked" },
  ],
  admin: [
    { href: "/", label: "home" },
    { href: "/dashboard", label: "dashboard", lifecycle: "blocked" },
    { href: "/admin", label: "admin", lifecycle: "blocked" },
  ],
};

const navigationLabels: Record<ShellVariant, string> = {
  public: "publicNavigation",
  dashboard: "dashboardNavigation",
  admin: "adminNavigation",
};

export function ShellNavigation({
  variant,
  orientation = "horizontal",
  className,
  workspaceRoutes = [],
  activeWorkspace,
}: {
  variant: ShellVariant;
  orientation?: "horizontal" | "vertical";
  className?: string;
  workspaceRoutes?: readonly WorkspaceRoute[];
  activeWorkspace?: WorkspaceId;
}) {
  const t = useTranslations("Shell");
  const authorizedHrefs = new Set(workspaceRoutes.map((workspace) => workspace.href));
  const items: readonly ShellNavigationItem[] =
    variant === "public"
      ? getPublicNavigationItems().map((item) => ({
          href: item.href,
          label: item.labelKey,
          lifecycle: item.lifecycle,
        }))
      : workspaceNavigationItems[variant].filter(
          (item) => item.href === "/" || authorizedHrefs.has(item.href),
        );
  const activeHref =
    variant === "public"
      ? undefined
      : activeWorkspace === "customer"
        ? "/dashboard"
        : activeWorkspace === "admin"
          ? "/admin"
          : undefined;
  const showPublicAccountLinks =
    variant === "public" && orientation === "vertical";

  return (
    <Navigation
      aria-label={t(navigationLabels[variant])}
      className={cn(
        "flex gap-2",
        orientation === "vertical" ? "flex-col" : "flex-row flex-wrap",
        className,
      )}
    >
      <NavigationList
        className={orientation === "vertical" ? "flex-col items-stretch" : ""}
      >
        {items.map((item) => (
          <NavigationItem key={item.href}>
            <NavigationLink asChild>
              <LocaleLink
                href={item.href}
                aria-current={item.href === activeHref ? "page" : undefined}
                className="inline-flex min-h-11 items-center gap-2 rounded-md px-3 py-2 text-sm font-medium hover:bg-muted"
              >
                <span>{t(item.label)}</span>
                {(variant !== "public" || orientation === "vertical") &&
                  item.lifecycle &&
                  item.lifecycle !== "active" && (
                    <LifecycleBadge kind={item.lifecycle} />
                  )}
              </LocaleLink>
            </NavigationLink>
          </NavigationItem>
        ))}
        {showPublicAccountLinks && (
          <>
            <NavigationItem>
              <NavigationLink asChild>
                <LocaleLink href="/login" className="w-full justify-start">
                  {t("login")}
                </LocaleLink>
              </NavigationLink>
            </NavigationItem>
            <NavigationItem>
              <Button asChild size="lg" className="min-h-11 w-full px-4">
                <LocaleLink href="/register">{t("createAccount")}</LocaleLink>
              </Button>
            </NavigationItem>
          </>
        )}
      </NavigationList>
    </Navigation>
  );
}
