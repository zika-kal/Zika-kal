import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { ShellFooter } from "@/components/shells/shell-footer";
import { ShellHeader } from "@/components/shells/shell-header";
import { ShellNavigation } from "@/components/shells/shell-navigation";
import type { Locale } from "@/i18n/locales";

type WorkspaceVariant = "dashboard" | "admin";

function WorkspaceShell({
  children,
  lang,
  variant,
}: {
  children: ReactNode;
  lang: Locale;
  variant: WorkspaceVariant;
}) {
  const t = useTranslations("Shell");

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only fixed start-4 top-4 z-toast rounded-md bg-background px-4 py-3 text-foreground shadow-overlay focus:not-sr-only"
      >
        {t("skipToContent")}
      </a>
      <ShellHeader variant={variant} />
      <div className="mx-auto grid max-w-content md:grid-cols-[15rem_minmax(0,1fr)]">
        <aside className="hidden border-e border-border bg-surface-muted p-4 md:block">
          <ShellNavigation
            variant={variant}
            orientation="vertical"
            className="w-full"
          />
        </aside>
        <main
          id="main-content"
          className="min-h-[calc(100vh-12rem)] px-page-gutter py-section"
        >
          {children}
        </main>
      </div>
      <ShellFooter lang={lang} />
    </div>
  );
}

export function DashboardShell({
  children,
  lang,
}: {
  children: ReactNode;
  lang: Locale;
}) {
  return (
    <WorkspaceShell variant="dashboard" lang={lang}>
      {children}
    </WorkspaceShell>
  );
}

export function AdminShell({
  children,
  lang,
}: {
  children: ReactNode;
  lang: Locale;
}) {
  return (
    <WorkspaceShell variant="admin" lang={lang}>
      {children}
    </WorkspaceShell>
  );
}
