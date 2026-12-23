import { useTranslations } from "next-intl";
import { Link as LocaleLink } from "@/i18n/navigation";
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

export type ShellVariant = "public" | "dashboard" | "admin";

type NavigationItem = {
  href: "/" | "/dashboard" | "/admin";
  label: "home" | "dashboard" | "admin";
  lifecycle?: LifecycleKind;
};

const navigationItems: Record<ShellVariant, NavigationItem[]> = {
  public: [
    { href: "/", label: "home" },
    { href: "/dashboard", label: "dashboard", lifecycle: "blocked" },
    { href: "/admin", label: "admin", lifecycle: "blocked" },
  ],
  dashboard: [
    { href: "/", label: "home" },
    { href: "/dashboard", label: "dashboard", lifecycle: "blocked" },
  ],
  admin: [
    { href: "/", label: "home" },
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
}: {
  variant: ShellVariant;
  orientation?: "horizontal" | "vertical";
  className?: string;
}) {
  const t = useTranslations("Shell");

  return (
    <Navigation
      aria-label={t(navigationLabels[variant])}
      className={cn(
        "flex gap-2",
        orientation === "vertical" ? "flex-col" : "flex-row flex-wrap",
        className,
      )}
    >
      <NavigationList>
        {navigationItems[variant].map((item) => (
          <NavigationItem key={item.href}>
            <NavigationLink asChild>
              <LocaleLink
                href={item.href}
                className="inline-flex min-h-11 items-center gap-2 rounded-md px-3 py-2 text-sm font-medium hover:bg-muted"
              >
                <span>{t(item.label)}</span>
                {item.lifecycle && (
                  <LifecycleBadge kind={item.lifecycle} />
                )}
              </LocaleLink>
            </NavigationLink>
          </NavigationItem>
        ))}
      </NavigationList>
    </Navigation>
  );
}
