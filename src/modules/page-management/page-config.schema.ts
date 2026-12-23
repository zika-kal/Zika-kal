import { z } from "zod";
import { THEME_PREFERENCES } from "../../lib/theme";
import {
  BREAKPOINTS,
  COMPONENT_VARIANTS,
  DENSITIES,
  LAYOUTS,
  LIFECYCLE_STATES,
  PAGE_CONFIG_LOCALES,
  PAGE_TYPES,
  SHELL_VARIANTS,
  SURFACES,
  TYPOGRAPHIES,
  type PageConfig,
  type ResolvePageConfigOptions,
} from "./page-config.types";

const designValuesSchema = z
  .object({
    theme: z.enum(THEME_PREFERENCES),
    typography: z.enum(TYPOGRAPHIES),
    layout: z.enum(LAYOUTS),
    surface: z.enum(SURFACES),
    density: z.enum(DENSITIES),
    primary: z.literal("primary"),
    foreground: z.literal("foreground"),
    background: z.literal("background"),
  })
  .strict();

export const designOverrideSchema = designValuesSchema.partial();

const sectionSchema = z
  .object({
    id: z.string().min(1),
    componentId: z.string().min(1),
    overrides: designOverrideSchema,
  })
  .strict();

const componentSchema = z
  .object({
    id: z.string().min(1),
    component: z.string().min(1),
    variant: z.enum(COMPONENT_VARIANTS),
    overrides: designOverrideSchema,
  })
  .strict();

const responsiveSchema = z
  .object({
    mobile: designOverrideSchema.optional(),
    tablet: designOverrideSchema.optional(),
    laptop: designOverrideSchema.optional(),
    desktop: designOverrideSchema.optional(),
  })
  .strict();

export const pageConfigSchema: z.ZodType<PageConfig> = z
  .object({
    id: z.string().min(1),
    route: z.string().startsWith("/"),
    pageType: z.enum(PAGE_TYPES),
    locale: z.enum(PAGE_CONFIG_LOCALES),
    visibility: z.enum(["public", "private"]),
    lifecycle: z.enum(LIFECYCLE_STATES),
    tenantId: z.string().min(1).optional(),
    navigation: z
      .object({
        labelKey: z.string().min(1),
        hidden: z.boolean(),
      })
      .strict()
      .optional(),
    seo: z
      .object({
        titleKey: z.string().min(1),
        descriptionKey: z.string().min(1),
        noIndex: z.boolean(),
      })
      .strict()
      .optional(),
    design: z
      .object({
        shell: z.enum(SHELL_VARIANTS),
        inherit: z
          .object({
            globalTokens: z.boolean(),
            shellDefaults: z.boolean(),
            sectionConfig: z.boolean(),
            componentOverrides: z.boolean(),
          })
          .strict(),
        overrides: designOverrideSchema,
        responsive: responsiveSchema.optional(),
        sections: z.array(sectionSchema).default([]),
        components: z.array(componentSchema).default([]),
      })
      .strict(),
  })
  .strict()
  .superRefine((config, context) => {
    const sectionIds = new Set<string>();
    const componentIds = new Set<string>();

    for (const section of config.design.sections) {
      if (sectionIds.has(section.id)) {
        context.addIssue({
          code: "custom",
          message: `Duplicate section id "${section.id}".`,
          path: ["design", "sections"],
        });
      }
      sectionIds.add(section.id);
    }

    for (const component of config.design.components) {
      if (componentIds.has(component.id)) {
        context.addIssue({
          code: "custom",
          message: `Duplicate component id "${component.id}".`,
          path: ["design", "components"],
        });
      }
      componentIds.add(component.id);
    }

    for (const section of config.design.sections) {
      if (!componentIds.has(section.componentId)) {
        context.addIssue({
          code: "custom",
          message: `Section "${section.id}" references missing component "${section.componentId}".`,
          path: ["design", "sections"],
        });
      }
    }
  });

function deepFreeze<T>(value: T): T {
  if (value && typeof value === "object" && !Object.isFrozen(value)) {
    for (const nested of Object.values(value as Record<string, unknown>)) {
      deepFreeze(nested);
    }
    Object.freeze(value);
  }
  return value;
}

export function parsePageConfig(input: unknown): PageConfig {
  return deepFreeze(pageConfigSchema.parse(input));
}

export function safeParsePageConfig(input: unknown) {
  return pageConfigSchema.safeParse(input);
}

export const resolvePageConfigOptionsSchema: z.ZodType<ResolvePageConfigOptions> =
  z
    .object({
      tenantId: z.string().min(1).optional(),
      breakpoint: z.enum(BREAKPOINTS).optional(),
      globalOverrides: designOverrideSchema.optional(),
      shellOverrides: designOverrideSchema.optional(),
      registry: z
        .custom<ResolvePageConfigOptions["registry"]>(
          (value) =>
            value === undefined ||
            (typeof value === "object" &&
              value !== null &&
              !Array.isArray(value)),
        )
        .optional(),
    })
    .strict();

export function parseResolvePageConfigOptions(
  input: unknown,
): ResolvePageConfigOptions {
  return resolvePageConfigOptionsSchema.parse(input);
}
