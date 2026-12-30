import { parsePageConfig } from "../../modules/page-management/page-config.schema";

export const pageConfig = parsePageConfig({
  id: "public.home",
  route: "/[lang]",
  pageType: "public-home",
  locale: "all",
  visibility: "public",
  lifecycle: "active",
  navigation: {
    labelKey: "home",
    hidden: false,
  },
  seo: {
    titleKey: "Home.title",
    descriptionKey: "Home.description",
    noIndex: false,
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
      layout: "workspace",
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
        id: "home-hero",
        componentId: "home.hero",
        overrides: {},
      },
      {
        id: "home-explore",
        componentId: "home.explore",
        overrides: {},
      },
      {
        id: "home-creator-paths",
        componentId: "home.creator-paths",
        overrides: {},
      },
      {
        id: "home-availability",
        componentId: "home.availability",
        overrides: {},
      },
      {
        id: "home-trust",
        componentId: "home.trust",
        overrides: {},
      },
      {
        id: "home-final-cta",
        componentId: "home.final-cta",
        overrides: {},
      },
    ],
    components: [
      {
        id: "home.hero",
        component: "home.hero",
        variant: "default",
        overrides: {},
      },
      {
        id: "home.explore",
        component: "home.explore",
        variant: "default",
        overrides: {},
      },
      {
        id: "home.creator-paths",
        component: "home.creator-paths",
        variant: "default",
        overrides: {},
      },
      {
        id: "home.availability",
        component: "home.availability",
        variant: "default",
        overrides: {},
      },
      {
        id: "home.trust",
        component: "home.trust",
        variant: "default",
        overrides: {},
      },
      {
        id: "home.final-cta",
        component: "home.final-cta",
        variant: "default",
        overrides: {},
      },
    ],
  },
});
