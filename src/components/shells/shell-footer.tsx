import { useTranslations } from "next-intl";
import { LocaleDate } from "@/components/locale-date";
import type { Locale } from "@/i18n/locales";

export function ShellFooter({ lang }: { lang: Locale }) {
  const t = useTranslations("Shell");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface-muted">
      <div className="mx-auto flex max-w-content flex-col gap-2 px-page-gutter py-6 text-sm text-foreground-secondary sm:flex-row sm:items-center sm:justify-between">
        <p>{t("footerCopyright", { year })}</p>
        <LocaleDate lang={lang} />
        <p>{t("footerNote")}</p>
      </div>
    </footer>
  );
}
