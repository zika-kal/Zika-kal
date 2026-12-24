import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { PublicShell } from "@/components/shells/public-shell";
import {
  BlockedState,
  DisabledState,
  EmptyState,
  ErrorState,
} from "@/components/ui/ui-state";
import type { Locale } from "@/i18n/locales";
import type {
  DesignValues,
  ResolvedPageConfig,
  ResolvedPageSection,
} from "@/modules/page-management/page-config.types";
import {
  getComponentVariantPresentation,
  getPagePresentation,
} from "@/modules/page-management/page-ui";
import { renderPublicSection } from "./public-component-registry";

function PublicSection({
  pageId,
  lifecycle,
  pageValues,
  responsive,
  section,
}: {
  pageId: string;
  lifecycle: ResolvedPageConfig["config"]["lifecycle"];
  pageValues: Readonly<DesignValues>;
  responsive?: ResolvedPageConfig["config"]["design"]["responsive"];
  section: ResolvedPageSection;
}) {
  const t = useTranslations("PageRenderer");
  const pagePresentation = getPagePresentation(
    pageValues,
    responsive,
  );
  const sectionPresentation = getPagePresentation(
    section.values,
    undefined,
    "section",
  );
  const variantPresentation = getComponentVariantPresentation(
    section.componentVariant,
  );
  let content: ReactNode;

  if (lifecycle === "blocked" || section.componentVariant === "blocked") {
    content = <BlockedState />;
  } else if (
    lifecycle === "disabled" ||
    lifecycle === "deferred" ||
    section.componentVariant === "disabled"
  ) {
    content = (
      <DisabledState description={t("disabledDescription")}>
        <span>{t("disabledContent")}</span>
      </DisabledState>
    );
  } else {
    const renderedComponent = renderPublicSection(section.componentId, {
      pageId,
    });
    if (!renderedComponent.registered) {
      console.error(
        `Public page "${pageId}" references unsupported component "${section.componentId}".`,
      );
      content = (
        <ErrorState
          title={t("componentUnavailableTitle")}
          description={t("componentUnavailableDescription", {
            componentId: section.componentId,
          })}
        />
      );
    } else {
      content = renderedComponent.content;
    }
  }

  return (
    <section
      {...pagePresentation.dataAttributes}
      {...sectionPresentation.dataAttributes}
      {...variantPresentation.dataAttributes}
      data-section-id={section.id}
      data-component-id={section.componentId}
      className={`${pagePresentation.className} ${sectionPresentation.className} ${variantPresentation.className}`}
    >
      {content}
    </section>
  );
}

export function PublicPageRenderer({
  lang,
  resolvedPage,
}: {
  lang: Locale;
  resolvedPage: ResolvedPageConfig;
}) {
  const t = useTranslations("PageRenderer");
  const { config, sections } = resolvedPage;

  return (
    <PublicShell lang={lang}>
      <div className="grid gap-6">
        {sections.length === 0 ? (
          <EmptyState
            title={t("emptyTitle")}
            description={t("emptyDescription")}
          />
        ) : (
          sections.map((section) => (
            <PublicSection
              key={section.id}
              pageId={config.id}
              lifecycle={config.lifecycle}
              pageValues={resolvedPage.page.values}
              responsive={config.design.responsive}
              section={section}
            />
          ))
        )}
      </div>
    </PublicShell>
  );
}
