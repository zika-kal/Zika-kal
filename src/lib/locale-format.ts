import type { Locale } from "@/i18n/locales";

export function formatLocaleDate(lang: Locale, date: Date) {
  return new Intl.DateTimeFormat(lang, {
    dateStyle: "medium",
  }).format(date);
}

export function formatLocaleTime(lang: Locale, date: Date) {
  return new Intl.DateTimeFormat(lang, {
    timeStyle: "short",
  }).format(date);
}

export function formatLocaleNumber(lang: Locale, value: number) {
  return new Intl.NumberFormat(lang).format(value);
}

export function formatLocaleCurrency(
  lang: Locale,
  value: number,
  currency = "USD",
) {
  return new Intl.NumberFormat(lang, {
    style: "currency",
    currency,
  }).format(value);
}
