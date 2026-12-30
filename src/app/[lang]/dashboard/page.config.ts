import { parsePageConfig } from "../../../modules/page-management/page-config.schema";

export const pageConfig = parsePageConfig({
  id: "workspace.dashboard",
  route: "/[lang]/dashboard",
  pageType: "dashboard",
  locale: "all",
  visibility: "private",
  lifecycle: "active",
  navigation: {
    labelKey: "workspaceOverview",
    hidden: false,
  },
  design: {
    shell: "dashboard",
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
        id: "dashboard-content",
        componentId: "dashboard-content",
        overrides: {},
      },
    ],
    components: [
      {
        id: "dashboard-content",
        component: "dashboard-content",
        variant: "default",
        overrides: {},
      },
    ],
  },
});
