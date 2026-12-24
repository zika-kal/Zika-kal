import { useTranslations } from "next-intl";
import { LanguageSelector } from "@/components/language-selector";
import { ThemeSelector } from "@/components/theme-selector";
import { Link as LocaleLink } from "@/i18n/navigation";
import { Link } from "@/components/ui/link";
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
          <LanguageSelector />
          <ThemeSelector />
        </div>

        <details className="w-full md:hidden">
          <summary className="flex min-h-11 cursor-pointer items-center rounded-md px-3 py-2 font-medium hover:bg-muted">
            {t("menu")}
          </summary>
          <div className="border-t border-border pt-2">
            <ShellNavigation
              variant={variant}
              orientation="vertical"
              workspaceRoutes={workspaceRoutes}
              activeWorkspace={activeWorkspace}
            />
          </div>
        </details>
      </div>
    </header>
  );
}
