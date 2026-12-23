"use client";

import { useId, type ChangeEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { isLocale } from "@/i18n/locales";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { Select } from "@/components/ui/form";

export function LanguageSelector() {
  const id = useId();
  const currentLocale = useLocale();
  const t = useTranslations("Language");
  const router = useRouter();
  const pathname = usePathname();

  function handleChange(event: ChangeEvent<HTMLSelectElement>) {
    const nextLocale = event.currentTarget.value;
    if (!isLocale(nextLocale)) {
      event.currentTarget.value = currentLocale;
      return;
    }

    router.replace(pathname, { locale: nextLocale });
  }

  return (
    <div className="flex flex-wrap items-center gap-2 text-caption">
      <label htmlFor={id}>{t("label")}</label>
      <Select
        id={id}
        value={currentLocale}
        onChange={handleChange}
        className="min-h-11 min-w-32 rounded-md border border-input bg-surface-elevated px-3 py-2 text-foreground"
      >
        {routing.locales.map((locale) => (
          <option key={locale} value={locale}>
            {t(locale)}
          </option>
        ))}
      </Select>
    </div>
  );
}
