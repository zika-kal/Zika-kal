import { parsePageConfig } from "../../../modules/page-management/page-config.schema";

export const pageConfig = parsePageConfig({
  id: "admin.workspace",
  route: "/[lang]/admin",
  pageType: "admin",
  locale: "all",
  visibility: "private",
  lifecycle: "blocked",
  navigation: {
    labelKey: "admin",
    hidden: false,
  },
  design: {
    shell: "admin",
    inherit: {
      globalTokens: true,
      shellDefaults: true,
      sectionConfig: true,
      componentOverrides: true,
    },
    overrides: {
      layout: "workspace",
      surface: "surface-muted",
      density: "compact",
    },
    responsive: {
      mobile: {
        density: "comfortable",
      },
    },
    sections: [
      {
        id: "admin-content",
        componentId: "admin-content",
        overrides: {},
      },
    ],
    components: [
      {
        id: "admin-content",
        component: "admin-content",
        variant: "blocked",
        overrides: {},
      },
    ],
  },
});
