import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PublicPageRenderer } from "@/components/public/public-page-renderer";
import { isLocale } from "@/i18n/locales";
import { resolvePageConfig } from "@/modules/page-management/page-config-resolver";

export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const resolvedPage = resolvePageConfig("public.home");
  if (
    resolvedPage.config.pageType !== "public-home" ||
    resolvedPage.config.visibility !== "public" ||
    resolvedPage.config.design.shell !== "public" ||
    (resolvedPage.config.locale !== "all" &&
      resolvedPage.config.locale !== lang)
  ) {
    notFound();
  }
  return <PublicPageRenderer lang={lang} resolvedPage={resolvedPage} />;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const resolvedPage = resolvePageConfig("public.home");
  const titleKey = resolvedPage.config.seo?.titleKey ?? "Home.title";
  const descriptionKey =
    resolvedPage.config.seo?.descriptionKey ?? "Home.description";
  const [titleNamespace, ...titleParts] = titleKey.split(".");
  const [descriptionNamespace, ...descriptionParts] =
    descriptionKey.split(".");
  const titleTranslations = await getTranslations(titleNamespace);
  const descriptionTranslations =
    await getTranslations(descriptionNamespace);

  return {
    title: titleTranslations(titleParts.join(".")),
    description: descriptionTranslations(descriptionParts.join(".")),
    robots: {
      index: !(resolvedPage.config.seo?.noIndex ?? false),
      follow: !(resolvedPage.config.seo?.noIndex ?? false),
    },
  };
}
