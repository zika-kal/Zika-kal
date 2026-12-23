import { PageConfigError, formatPageConfigError } from "./page-config.errors";
import { parseResolvePageConfigOptions } from "./page-config.schema";
import { getRegisteredPageConfig, pageRegistry } from "./page-registry";
import {
  DESIGN_VALUE_KEYS,
  type DesignOverride,
  type DesignValues,
  type PageConfig,
  type PageComponentConfig,
  type PageSectionConfig,
  type ResolutionLevel,
  type ResolutionTraceEntry,
  type ResolvedPageConfig,
  type ResolvePageConfigOptions,
  type ShellVariant,
} from "./page-config.types";

export const GLOBAL_DESIGN_TOKENS = Object.freeze({
  theme: "system",
  typography: "inter",
  layout: "single",
  surface: "surface",
  density: "comfortable",
  primary: "primary",
  foreground: "foreground",
  background: "background",
} satisfies DesignValues);

export const SHELL_DESIGN_DEFAULTS = Object.freeze({
  public: Object.freeze({
    layout: "single",
    surface: "surface",
    density: "comfortable",
  } satisfies Partial<DesignValues>),
  dashboard: Object.freeze({
    layout: "workspace",
    surface: "surface-muted",
    density: "compact",
  } satisfies Partial<DesignValues>),
  admin: Object.freeze({
    layout: "workspace",
    surface: "surface-muted",
    density: "compact",
  } satisfies Partial<DesignValues>),
} satisfies Record<ShellVariant, Partial<DesignValues>>);

function deepFreeze<T>(value: T): T {
  if (value && typeof value === "object" && !Object.isFrozen(value)) {
    for (const nested of Object.values(value as Record<string, unknown>)) {
      deepFreeze(nested);
    }
    Object.freeze(value);
  }
  return value;
}

function applyOverrides(
  values: DesignValues,
  trace: ResolutionTraceEntry[],
  overrides: DesignOverride,
  level: ResolutionLevel,
  source: string,
) {
  for (const key of DESIGN_VALUE_KEYS) {
    switch (key) {
      case "theme":
        if (overrides.theme !== undefined) {
          values.theme = overrides.theme;
          trace.push({
            level,
            source,
            key,
            value: overrides.theme,
          });
        }
        break;
      case "typography":
        if (overrides.typography !== undefined) {
          values.typography = overrides.typography;
          trace.push({
            level,
            source,
            key,
            value: overrides.typography,
          });
        }
        break;
      case "layout":
        if (overrides.layout !== undefined) {
          values.layout = overrides.layout;
          trace.push({
            level,
            source,
            key,
            value: overrides.layout,
          });
        }
        break;
      case "surface":
        if (overrides.surface !== undefined) {
          values.surface = overrides.surface;
          trace.push({
            level,
            source,
            key,
            value: overrides.surface,
          });
        }
        break;
      case "density":
        if (overrides.density !== undefined) {
          values.density = overrides.density;
          trace.push({
            level,
            source,
            key,
            value: overrides.density,
          });
        }
        break;
      case "primary":
        if (overrides.primary !== undefined) {
          values.primary = overrides.primary;
          trace.push({
            level,
            source,
            key,
            value: overrides.primary,
          });
        }
        break;
      case "foreground":
        if (overrides.foreground !== undefined) {
          values.foreground = overrides.foreground;
          trace.push({
            level,
            source,
            key,
            value: overrides.foreground,
          });
        }
        break;
      case "background":
        if (overrides.background !== undefined) {
          values.background = overrides.background;
          trace.push({
            level,
            source,
            key,
            value: overrides.background,
          });
        }
        break;
    }
  }
}

function resolveDesign(
  config: PageConfig,
  options: ResolvePageConfigOptions,
  section?: PageSectionConfig,
  component?: PageComponentConfig,
) {
  const values = { ...GLOBAL_DESIGN_TOKENS };
  const trace: ResolutionTraceEntry[] = [];

  for (const key of DESIGN_VALUE_KEYS) {
    trace.push({
      level: "default",
      source: "documented defaults",
      key,
      value: values[key],
    });
  }

  if (config.design.inherit.globalTokens) {
    applyOverrides(
      values,
      trace,
      { ...GLOBAL_DESIGN_TOKENS, ...options.globalOverrides },
      "global",
      "global tokens",
    );
  }

  if (config.design.inherit.shellDefaults) {
    applyOverrides(
      values,
      trace,
      {
        ...SHELL_DESIGN_DEFAULTS[config.design.shell],
        ...options.shellOverrides,
      },
      "shell",
      `shell.${config.design.shell}`,
    );
  }

  applyOverrides(
    values,
    trace,
    config.design.overrides,
    "page",
    `page.${config.id}`,
  );

  const responsiveOverride =
    options.breakpoint && config.design.responsive?.[options.breakpoint];
  if (responsiveOverride) {
    applyOverrides(
      values,
      trace,
      responsiveOverride,
      "page",
      `page.responsive.${options.breakpoint}`,
    );
  }

  if (section && config.design.inherit.sectionConfig) {
    applyOverrides(
      values,
      trace,
      section.overrides,
      "section",
      `section.${section.id}`,
    );
  }

  if (component && config.design.inherit.componentOverrides) {
    applyOverrides(
      values,
      trace,
      component.overrides,
      "component",
      `component.${component.id}`,
    );
  }

  return {
    values,
    trace,
    componentVariant: component?.variant ?? "default",
  };
}

export function resolvePageConfig(
  pageId: string,
  options: ResolvePageConfigOptions = {},
): ResolvedPageConfig {
  let validatedOptions: ResolvePageConfigOptions;
  try {
    validatedOptions = parseResolvePageConfigOptions(options);
  } catch (error) {
    throw new PageConfigError(
      "INVALID_OPTIONS",
      `Invalid resolver options: ${formatPageConfigError(error)}`,
    );
  }

  const registry = validatedOptions.registry ?? pageRegistry;
  let config: PageConfig;

  try {
    config = getRegisteredPageConfig(pageId, registry);
  } catch (error) {
    if (error instanceof PageConfigError) {
      throw error;
    }
    throw new PageConfigError(
      "INVALID_CONFIG",
      `Unable to resolve page "${pageId}": ${formatPageConfigError(error)}`,
    );
  }

  if (
    config.tenantId &&
    config.tenantId !== validatedOptions.tenantId
  ) {
    throw new PageConfigError(
      "TENANT_MISMATCH",
      `Page "${pageId}" belongs to tenant "${config.tenantId}", not "${options.tenantId ?? "none"}".`,
    );
  }

  const page = resolveDesign(config, validatedOptions);
  const sections = config.design.sections.map((section) => {
    const component = config.design.components.find(
      (candidate) => candidate.id === section.componentId,
    );
    if (!component) {
      throw new PageConfigError(
        "INVALID_CONFIG",
        `Section "${section.id}" references missing component "${section.componentId}".`,
      );
    }

    const resolved = resolveDesign(
      config,
      validatedOptions,
      section,
      component,
    );
    return {
      id: section.id,
      componentId: section.componentId,
      componentVariant: resolved.componentVariant,
      values: resolved.values,
      trace: resolved.trace,
    };
  });

  return deepFreeze({
    config,
    page,
    sections,
  });
}
