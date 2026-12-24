import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PublicPageRenderer } from "@/components/public/public-page-renderer";
import { isLocale } from "@/i18n/locales";
import { resolvePageConfig } from "@/modules/page-management/page-config-resolver";
import {
  getPublicPageIdFromSlug,
  publicPageDefinitions,
} from "@/modules/page-management/public-page-definitions";

export const dynamicParams = false;

export function generateStaticParams() {
  return publicPageDefinitions.map(({ slug }) => ({
    slug: [...slug],
  }));
}

function resolvePublicPage(lang: string, slug: readonly string[]) {
  if (!isLocale(lang)) notFound();

  const pageId = getPublicPageIdFromSlug(slug);
  if (!pageId) notFound();

  const resolvedPage = resolvePageConfig(pageId);
  if (
    resolvedPage.config.pageType !== "public-page" ||
    resolvedPage.config.visibility !== "public" ||
    resolvedPage.config.design.shell !== "public" ||
    (resolvedPage.config.locale !== "all" &&
      resolvedPage.config.locale !== lang)
  ) {
    notFound();
  }

  return { lang, resolvedPage };
}

export default async function PublicPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string[] }>;
}) {
  const { lang, slug } = await params;
  const page = resolvePublicPage(lang, slug);

  return (
    <PublicPageRenderer
      lang={page.lang}
      resolvedPage={page.resolvedPage}
    />
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string[] }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  const { resolvedPage } = resolvePublicPage(lang, slug);
  const titleKey = resolvedPage.config.seo?.titleKey;
  const descriptionKey = resolvedPage.config.seo?.descriptionKey;

  if (!titleKey || !descriptionKey) {
    throw new Error(`Public page "${resolvedPage.config.id}" is missing SEO translations.`);
  }

  const [titleNamespace, ...titleParts] = titleKey.split(".");
  const [descriptionNamespace, ...descriptionParts] =
    descriptionKey.split(".");
  const titleTranslations = await getTranslations(titleNamespace);
  const descriptionTranslations = await getTranslations(descriptionNamespace);
  const noIndex = resolvedPage.config.seo?.noIndex ?? false;

  return {
    title: titleTranslations(titleParts.join(".")),
    description: descriptionTranslations(descriptionParts.join(".")),
    robots: {
      index: !noIndex,
      follow: !noIndex,
    },
  };
}
