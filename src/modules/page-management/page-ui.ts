import type {
  ComponentVariant,
  DesignValues,
  ResponsiveOverrides,
} from "./page-config.types";

const layoutClassNames = {
  single: "max-w-3xl",
  workspace: "w-full",
} as const;

const surfaceClassNames = {
  surface: "bg-surface",
  "surface-muted": "bg-surface-muted",
  "surface-elevated": "bg-surface-elevated",
} as const;

const densityClassNames = {
  comfortable: "p-6",
  compact: "p-4",
} as const;

const typographyClassNames = {
  syne: "font-heading",
  inter: "font-sans",
  "noto-sans-ethiopic": "font-ethiopic",
} as const;

const responsivePrefixes = {
  mobile: "max-sm",
  tablet: "md",
  laptop: "lg",
  desktop: "xl",
} as const;

function getResponsiveClassName(
  key: "layout" | "surface" | "density" | "typography",
  value: string,
) {
  switch (key) {
    case "layout":
      return layoutClassNames[value as keyof typeof layoutClassNames];
    case "surface":
      return surfaceClassNames[value as keyof typeof surfaceClassNames];
    case "density":
      return densityClassNames[value as keyof typeof densityClassNames];
    case "typography":
      return typographyClassNames[
        value as keyof typeof typographyClassNames
      ];
  }
}

export type PagePresentation = {
  className: string;
  dataAttributes: Readonly<Record<string, string>>;
};

export function getPagePresentation(
  values: Readonly<DesignValues>,
  responsive?: ResponsiveOverrides,
  attributePrefix: "page" | "section" = "page",
): PagePresentation {
  const classNames: string[] = [
    layoutClassNames[values.layout],
    surfaceClassNames[values.surface],
    densityClassNames[values.density],
    typographyClassNames[values.typography],
  ];

  if (responsive) {
    for (const breakpoint of [
      "mobile",
      "tablet",
      "laptop",
      "desktop",
    ] as const) {
      const override = responsive[breakpoint];
      if (!override) continue;

      const prefix = responsivePrefixes[breakpoint];
      for (const key of [
        "layout",
        "surface",
        "density",
        "typography",
      ] as const) {
        const value = override[key];
        if (value !== undefined) {
          classNames.push(
            `${prefix}:${getResponsiveClassName(key, value)}`,
          );
        }
      }
    }
  }

  return {
    className: classNames.join(" "),
    dataAttributes: {
      [`data-${attributePrefix}-layout`]: values.layout,
      [`data-${attributePrefix}-surface`]: values.surface,
      [`data-${attributePrefix}-density`]: values.density,
      [`data-${attributePrefix}-typography`]: values.typography,
      [`data-${attributePrefix}-theme`]: values.theme,
    },
  };
}

export function getComponentVariantPresentation(
  variant: ComponentVariant,
) {
  return {
    className: variant === "compact" ? "text-sm" : "",
    dataAttributes: {
      "data-component-variant": variant,
    },
  };
}
