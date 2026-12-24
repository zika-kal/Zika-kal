import type { ThemePreference } from "../../lib/theme";

export const PAGE_CONFIG_LOCALES = ["am", "en", "all"] as const;
export const PAGE_TYPES = [
  "public-home",
  "public-page",
  "dashboard",
  "admin",
] as const;
export const SHELL_VARIANTS = ["public", "dashboard", "admin"] as const;
export const LIFECYCLE_STATES = [
  "active",
  "demoActive",
  "comingSoon",
  "disabled",
  "blocked",
  "deferred",
] as const;
export const BREAKPOINTS = [
  "mobile",
  "tablet",
  "laptop",
  "desktop",
] as const;
export const TYPOGRAPHIES = [
  "syne",
  "inter",
  "noto-sans-ethiopic",
] as const;
export const LAYOUTS = ["single", "workspace"] as const;
export const SURFACES = [
  "surface",
  "surface-muted",
  "surface-elevated",
] as const;
export const DENSITIES = ["comfortable", "compact"] as const;
export const COMPONENT_VARIANTS = [
  "default",
  "compact",
  "blocked",
  "disabled",
] as const;
export const DESIGN_VALUE_KEYS = [
  "theme",
  "typography",
  "layout",
  "surface",
  "density",
  "primary",
  "foreground",
  "background",
] as const;

export type PageConfigLocale = (typeof PAGE_CONFIG_LOCALES)[number];
export type PageType = (typeof PAGE_TYPES)[number];
export type ShellVariant = (typeof SHELL_VARIANTS)[number];
export type LifecycleState = (typeof LIFECYCLE_STATES)[number];
export type Breakpoint = (typeof BREAKPOINTS)[number];
export type Typography = (typeof TYPOGRAPHIES)[number];
export type Layout = (typeof LAYOUTS)[number];
export type Surface = (typeof SURFACES)[number];
export type Density = (typeof DENSITIES)[number];
export type ComponentVariant = (typeof COMPONENT_VARIANTS)[number];

export type DesignValues = {
  theme: ThemePreference;
  typography: Typography;
  layout: Layout;
  surface: Surface;
  density: Density;
  primary: "primary";
  foreground: "foreground";
  background: "background";
};

export type DesignOverride = Partial<DesignValues>;
export type ResponsiveOverrides = Partial<
  Record<Breakpoint, DesignOverride>
>;

export type PageSectionConfig = {
  id: string;
  componentId: string;
  overrides: DesignOverride;
};

export type PageComponentConfig = {
  id: string;
  component: string;
  variant: ComponentVariant;
  overrides: DesignOverride;
};

export type InheritanceFlags = {
  globalTokens: boolean;
  shellDefaults: boolean;
  sectionConfig: boolean;
  componentOverrides: boolean;
};

export type PageConfig = {
  id: string;
  route: string;
  pageType: PageType;
  locale: PageConfigLocale;
  visibility: "public" | "private";
  lifecycle: LifecycleState;
  tenantId?: string;
  navigation?: {
    labelKey: string;
    hidden: boolean;
  };
  seo?: {
    titleKey: string;
    descriptionKey: string;
    noIndex: boolean;
  };
  design: {
    shell: ShellVariant;
    inherit: InheritanceFlags;
    overrides: DesignOverride;
    responsive?: ResponsiveOverrides;
    sections: readonly PageSectionConfig[];
    components: readonly PageComponentConfig[];
  };
};

export type PageRegistry = Readonly<Record<string, PageConfig>>;

export type ResolutionLevel =
  | "default"
  | "global"
  | "shell"
  | "page"
  | "section"
  | "component";

export type ResolutionTraceEntry = {
  level: ResolutionLevel;
  source: string;
  key: keyof DesignValues;
  value: DesignValues[keyof DesignValues];
};

export type ResolvedDesign = {
  values: Readonly<DesignValues>;
  trace: readonly ResolutionTraceEntry[];
};

export type ResolvedPageSection = {
  id: string;
  componentId: string;
  componentVariant: ComponentVariant;
  values: Readonly<DesignValues>;
  trace: readonly ResolutionTraceEntry[];
};

export type ResolvedPageConfig = {
  config: PageConfig;
  page: ResolvedDesign;
  sections: readonly ResolvedPageSection[];
};

export type ResolvePageConfigOptions = {
  tenantId?: string;
  breakpoint?: Breakpoint;
  globalOverrides?: DesignOverride;
  shellOverrides?: DesignOverride;
  registry?: PageRegistry;
};
