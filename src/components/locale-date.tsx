import { useTranslations } from "next-intl";
import { formatLocaleDate } from "@/lib/locale-format";
import type { Locale } from "@/i18n/locales";

export function LocaleDate({ lang }: { lang: Locale }) {
  const t = useTranslations("Shell");
  const date = new Date();
  const formattedDate = formatLocaleDate(lang, date);

  return (
    <span>
      {t("currentDate")}:{" "}
      <time dateTime={date.toISOString().slice(0, 10)}>{formattedDate}</time>
    </span>
  );
}
