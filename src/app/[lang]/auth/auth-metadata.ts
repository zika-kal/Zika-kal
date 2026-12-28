import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import type { Locale } from "@/i18n/locales";

export async function authPageMetadata(
  locale: Locale,
  titleKey: "loginTitle" | "registerTitle" | "recoveryTitle" | "newPasswordTitle",
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "Auth" });
  return { title: `${t(titleKey)} | ZIKA` };
}
