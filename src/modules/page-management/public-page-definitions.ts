import { parsePageConfig } from "./page-config.schema";
import type { LifecycleState, PageConfig } from "./page-config.types";

export const PUBLIC_PAGE_COPY_KEYS = [
  "about",
  "marketplace",
  "products",
  "services",
  "freelancers",
  "courses",
  "aiTools",
  "businesses",
  "memberships",
  "developers",
  "contact",
  "faq",
  "terms",
  "privacy",
  "acceptableUse",
  "refunds",
] as const;

export type PublicPageCopyKey = (typeof PUBLIC_PAGE_COPY_KEYS)[number];

export const PUBLIC_PAGE_LABEL_KEYS = [
  "home",
  ...PUBLIC_PAGE_COPY_KEYS,
] as const;

export type PublicPageLabelKey = (typeof PUBLIC_PAGE_LABEL_KEYS)[number];

type PublicPageDefinitionInput = {
  id: `public.${string}`;
  slug: readonly string[];
  copyKey: PublicPageCopyKey;
  labelKey: PublicPageLabelKey;
  lifecycle: LifecycleState;
  hiddenFromPrimaryNavigation: boolean;
};

export const publicPageDefinitions = [
  {
    id: "public.about",
    slug: ["about"],
    copyKey: "about",
    labelKey: "about",
    lifecycle: "active",
    hiddenFromPrimaryNavigation: true,
  },
  {
    id: "public.marketplace",
    slug: ["marketplace"],
    copyKey: "marketplace",
    labelKey: "marketplace",
    lifecycle: "comingSoon",
    hiddenFromPrimaryNavigation: false,
  },
  {
    id: "public.products",
    slug: ["products"],
    copyKey: "products",
    labelKey: "products",
    lifecycle: "comingSoon",
    hiddenFromPrimaryNavigation: false,
  },
  {
    id: "public.services",
    slug: ["services"],
    copyKey: "services",
    labelKey: "services",
    lifecycle: "comingSoon",
    hiddenFromPrimaryNavigation: false,
  },
  {
    id: "public.freelancers",
    slug: ["freelancers"],
    copyKey: "freelancers",
    labelKey: "freelancers",
    lifecycle: "comingSoon",
    hiddenFromPrimaryNavigation: false,
  },
  {
    id: "public.courses",
    slug: ["courses"],
    copyKey: "courses",
    labelKey: "courses",
    lifecycle: "comingSoon",
    hiddenFromPrimaryNavigation: false,
  },
  {
    id: "public.ai-tools",
    slug: ["ai-tools"],
    copyKey: "aiTools",
    labelKey: "aiTools",
    lifecycle: "comingSoon",
    hiddenFromPrimaryNavigation: false,
  },
  {
    id: "public.businesses",
    slug: ["businesses"],
    copyKey: "businesses",
    labelKey: "businesses",
    lifecycle: "comingSoon",
    hiddenFromPrimaryNavigation: false,
  },
  {
    id: "public.memberships",
    slug: ["memberships"],
    copyKey: "memberships",
    labelKey: "memberships",
    lifecycle: "comingSoon",
    hiddenFromPrimaryNavigation: false,
  },
  {
    id: "public.developers",
    slug: ["developers"],
    copyKey: "developers",
    labelKey: "developers",
    lifecycle: "comingSoon",
    hiddenFromPrimaryNavigation: false,
  },
  {
    id: "public.contact",
    slug: ["contact"],
    copyKey: "contact",
    labelKey: "contact",
    lifecycle: "comingSoon",
    hiddenFromPrimaryNavigation: true,
  },
  {
    id: "public.faq",
    slug: ["faq"],
    copyKey: "faq",
    labelKey: "faq",
    lifecycle: "comingSoon",
    hiddenFromPrimaryNavigation: true,
  },
  {
    id: "public.terms",
    slug: ["legal", "terms"],
    copyKey: "terms",
    labelKey: "terms",
    lifecycle: "comingSoon",
    hiddenFromPrimaryNavigation: true,
  },
  {
    id: "public.privacy",
    slug: ["legal", "privacy"],
    copyKey: "privacy",
    labelKey: "privacy",
    lifecycle: "comingSoon",
    hiddenFromPrimaryNavigation: true,
  },
  {
    id: "public.acceptable-use",
    slug: ["legal", "acceptable-use"],
    copyKey: "acceptableUse",
    labelKey: "acceptableUse",
    lifecycle: "comingSoon",
    hiddenFromPrimaryNavigation: true,
  },
  {
    id: "public.refunds",
    slug: ["legal", "refunds"],
    copyKey: "refunds",
    labelKey: "refunds",
    lifecycle: "comingSoon",
    hiddenFromPrimaryNavigation: true,
  },
] as const satisfies readonly PublicPageDefinitionInput[];

export type PublicPageDefinition = (typeof publicPageDefinitions)[number];
export type PublicPageId = PublicPageDefinition["id"];

export const publicPageConfigs: readonly PageConfig[] =
  publicPageDefinitions.map((definition) =>
    parsePageConfig({
      id: definition.id,
      route: `/[lang]/${definition.slug.join("/")}`,
      pageType: "public-page",
      locale: "all",
      visibility: "public",
      lifecycle: definition.lifecycle,
      navigation: {
        labelKey: definition.labelKey,
        hidden: definition.hiddenFromPrimaryNavigation,
      },
      seo: {
        titleKey: `PublicPages.${definition.copyKey}.title`,
        descriptionKey: `PublicPages.${definition.copyKey}.description`,
        noIndex: definition.lifecycle !== "active",
      },
      design: {
        shell: "public",
        inherit: {
          globalTokens: true,
          shellDefaults: true,
          sectionConfig: true,
          componentOverrides: true,
        },
        overrides: {
          layout: "single",
          surface: "surface",
          density: "comfortable",
        },
        responsive: {
          mobile: {
            density: "comfortable",
          },
        },
        sections: [
          {
            id: `${definition.copyKey}-content`,
            componentId: "public.page-content",
            overrides: {},
          },
        ],
        components: [
          {
            id: "public.page-content",
            component: "public.page-content",
            variant: "default",
            overrides: {},
          },
        ],
      },
    }),
  );

export function getPublicPageDefinition(
  pageId: string,
): PublicPageDefinition | undefined {
  return publicPageDefinitions.find((definition) => definition.id === pageId);
}

export function getPublicPageIdFromSlug(
  slug: readonly string[],
): PublicPageId | undefined {
  const normalizedSlug = slug.join("/");
  return publicPageDefinitions.find(
    (definition) => definition.slug.join("/") === normalizedSlug,
  )?.id;
}
