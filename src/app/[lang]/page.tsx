import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PublicShell } from "@/components/shells/public-shell";
import { BlockedState } from "@/components/ui/ui-state";
import { isLocale } from "@/i18n/locales";
import { resolvePageConfig } from "@/modules/page-management/page-config-resolver";
import {
  getComponentVariantPresentation,
  getPagePresentation,
} from "@/modules/page-management/page-ui";

export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const resolvedPage = resolvePageConfig("public.home");
  if (
    resolvedPage.config.design.shell !== "public" ||
    (resolvedPage.config.locale !== "all" &&
      resolvedPage.config.locale !== lang)
  ) {
    notFound();
  }

  const section = resolvedPage.sections[0];
  if (!section) notFound();

  const pagePresentation = getPagePresentation(
    resolvedPage.page.values,
    resolvedPage.config.design.responsive,
  );
  const sectionPresentation = getPagePresentation(
    section.values,
    undefined,
    "section",
  );
  const variantPresentation = getComponentVariantPresentation(
    section.componentVariant,
  );
  const t = await getTranslations("Home");

  return (
    <PublicShell lang={lang}>
      <section
        {...pagePresentation.dataAttributes}
        {...sectionPresentation.dataAttributes}
        {...variantPresentation.dataAttributes}
        className={`${pagePresentation.className} ${sectionPresentation.className} ${variantPresentation.className}`}
      >
        {section.componentVariant === "blocked" ||
        resolvedPage.config.lifecycle === "blocked" ? (
          <BlockedState />
        ) : (
          <>
            <h1 className="text-display font-bold">{t("title")}</h1>
            <p className="mt-4 text-body text-foreground-secondary">
              {t("description")}
            </p>
          </>
        )}
      </section>
    </PublicShell>
  );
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
      index: true,
      follow: true,
    },
  };
}
