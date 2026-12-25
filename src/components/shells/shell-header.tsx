import { useTranslations } from "next-intl";
import { LanguageSelector } from "@/components/language-selector";
import { ThemeSelector } from "@/components/theme-selector";
import { Link as LocaleLink } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Link } from "@/components/ui/link";
import { MobileNavigationMenu } from "@/components/shells/mobile-navigation-menu";
import {
  ShellNavigation,
  type ShellVariant,
} from "@/components/shells/shell-navigation";
import type { WorkspaceRoute, WorkspaceId } from "@/modules/identity/authorization";

export function ShellHeader({
  variant,
  workspaceRoutes,
  activeWorkspace,
}: {
  variant: ShellVariant;
  workspaceRoutes?: readonly WorkspaceRoute[];
  activeWorkspace?: WorkspaceId;
}) {
  const t = useTranslations("Shell");

  return (
    <header className="border-b border-border bg-surface">
      <div className="mx-auto flex min-h-20 max-w-content flex-wrap items-center justify-between gap-4 px-page-gutter py-3">
        <Link asChild>
          <LocaleLink
            href="/"
            aria-label={t("brandHome")}
            className="inline-flex min-h-11 items-center rounded-md px-2 text-xl font-bold"
          >
            {t("brand")}
          </LocaleLink>
        </Link>

        <div className="hidden md:block">
          <ShellNavigation
            variant={variant}
            workspaceRoutes={workspaceRoutes}
            activeWorkspace={activeWorkspace}
          />
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3">
          {variant === "public" && (
            <div className="hidden items-center gap-2 md:flex">
              <Link asChild>
                <LocaleLink
                  href="/login"
                  className="min-h-11 px-3 py-2 font-medium"
                >
                  {t("login")}
                </LocaleLink>
              </Link>
              <Button asChild size="lg" className="min-h-11 px-4">
                <LocaleLink href="/register">{t("createAccount")}</LocaleLink>
              </Button>
            </div>
          )}
          <LanguageSelector />
          <ThemeSelector />
        </div>

        <MobileNavigationMenu label={t("menu")}>
          <div className="border-t border-border pt-2">
            <ShellNavigation
              variant={variant}
              orientation="vertical"
              workspaceRoutes={workspaceRoutes}
              activeWorkspace={activeWorkspace}
            />
          </div>
        </MobileNavigationMenu>
      </div>
    </header>
  );
}
