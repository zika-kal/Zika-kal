import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { ShellFooter } from "@/components/shells/shell-footer";
import { ShellHeader } from "@/components/shells/shell-header";
import type { Locale } from "@/i18n/locales";

export function PublicShell({
  children,
  lang,
}: {
  children: ReactNode;
  lang: Locale;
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
      <ShellHeader variant="public" />
      <main
        id="main-content"
        className="mx-auto min-h-[calc(100vh-12rem)] max-w-content px-page-gutter py-section"
      >
        {children}
      </main>
      <ShellFooter lang={lang} />
    </div>
  );
}
