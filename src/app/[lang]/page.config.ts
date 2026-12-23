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
        id: "home-content",
        componentId: "home-content",
        overrides: {},
      },
    ],
    components: [
      {
        id: "home-content",
        component: "home-content",
        variant: "default",
        overrides: {},
      },
    ],
  },
});
