import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { isLocale, type Locale } from "@/i18n/locales";

export async function dashboardPageMetadata(
  locale: Locale | string,
  titleKey:
    | "overview"
    | "orders"
    | "wishlist"
    | "addresses"
    | "downloads"
    | "learning"
    | "services"
    | "memberships"
    | "profile"
    | "requests"
    | "support"
    | "notifications"
    | "settings"
    | "language"
    | "security"
    | "orderDetail",
): Promise<Metadata> {
  const resolvedLocale = isLocale(locale) ? locale : "en";
  const t = await getTranslations({ locale: resolvedLocale, namespace: "CustomerWorkspace" });
  return {
    title: `${t(`${titleKey}.title`)} | ZIKA`,
    robots: { index: false, follow: false },
  };
}
