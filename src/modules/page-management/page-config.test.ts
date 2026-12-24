import { describe, expect, it } from "vitest";
import {
  GLOBAL_DESIGN_TOKENS,
  SHELL_DESIGN_DEFAULTS,
  resolvePageConfig,
} from "./page-config-resolver";
import {
  createPageRegistry,
  pageRegistry,
} from "./page-registry";
import { publicPageDefinitions } from "./public-page-definitions";
import {
  parsePageConfig,
  safeParsePageConfig,
} from "./page-config.schema";
import { PageConfigError } from "./page-config.errors";
import type {
  ComponentVariant,
  DesignOverride,
  InheritanceFlags,
  PageConfig,
  PageRegistry,
  ResponsiveOverrides,
  ShellVariant,
} from "./page-config.types";

function makeConfig({
  id,
  shell = "public",
  tenantId,
  overrides = {},
  sectionOverrides = {},
  componentOverrides = {},
  componentVariant = "default",
  responsive,
  inherit = {
    globalTokens: true,
    shellDefaults: true,
    sectionConfig: true,
    componentOverrides: true,
  },
}: {
  id: string;
  shell?: ShellVariant;
  tenantId?: string;
  overrides?: DesignOverride;
  sectionOverrides?: DesignOverride;
  componentOverrides?: DesignOverride;
  componentVariant?: ComponentVariant;
  responsive?: ResponsiveOverrides;
  inherit?: InheritanceFlags;
}): PageConfig {
  return {
    id,
    route: `/${id}`,
    pageType: shell === "public" ? "public-home" : shell,
    locale: "all",
    visibility: shell === "public" ? "public" : "private",
    lifecycle: shell === "public" ? "active" : "blocked",
    tenantId,
    design: {
      shell,
      inherit,
      overrides,
      responsive,
      sections: [
        {
          id: "content",
          componentId: "content",
          overrides: sectionOverrides,
        },
      ],
      components: [
        {
          id: "content",
          component: "content",
          variant: componentVariant,
          overrides: componentOverrides,
        },
      ],
    },
  };
}

describe("page configuration", () => {
  it("accepts a valid configuration", () => {
    const parsed = parsePageConfig(makeConfig({ id: "test.valid" }));
    expect(parsed.id).toBe("test.valid");
    expect(Object.isFrozen(parsed)).toBe(true);
  });

  it("rejects invalid configuration safely", () => {
    expect(() => parsePageConfig({ id: "invalid" })).toThrow();
    expect(safeParsePageConfig({ id: "invalid" }).success).toBe(false);
  });

  it("applies documented defaults", () => {
    const registry = createPageRegistry([
      makeConfig({ id: "test.default", shell: "dashboard" }),
    ]);
    const resolved = resolvePageConfig("test.default", { registry });

    expect(resolved.page.values).toEqual({
      ...GLOBAL_DESIGN_TOKENS,
      ...SHELL_DESIGN_DEFAULTS.dashboard,
    });
  });

  it("preserves override precedence and exposes resolution trace", () => {
    const registry = createPageRegistry([
      makeConfig({
        id: "test.precedence",
        overrides: { surface: "surface" },
        sectionOverrides: { surface: "surface-muted" },
        componentOverrides: { surface: "surface-elevated" },
      }),
    ]);
    const resolved = resolvePageConfig("test.precedence", {
      registry,
      globalOverrides: { surface: "surface-muted" },
      shellOverrides: { surface: "surface-elevated" },
    });

    expect(resolved.page.values.surface).toBe("surface");
    expect(resolved.sections[0].values.surface).toBe("surface-elevated");
    expect(
      resolved.sections[0].trace
        .filter((entry) => entry.key === "surface")
        .map((entry) => entry.level),
    ).toEqual([
      "default",
      "global",
      "shell",
      "page",
      "section",
      "component",
    ]);
  });

  it("prevents cross-page configuration leakage", () => {
    const registry = createPageRegistry([
      makeConfig({
        id: "test.page-a",
        overrides: { surface: "surface-muted" },
      }),
      makeConfig({
        id: "test.page-b",
        overrides: { surface: "surface-elevated" },
      }),
    ]);
    const pageA = resolvePageConfig("test.page-a", { registry });
    const pageB = resolvePageConfig("test.page-b", { registry });

    expect(pageA.page.values.surface).toBe("surface-muted");
    expect(pageB.page.values.surface).toBe("surface-elevated");
    expect(Object.isFrozen(pageA)).toBe(true);
    expect(Object.isFrozen(pageA.page.values)).toBe(true);
  });

  it("isolates synthetic tenant-scoped configurations", () => {
    const registry = createPageRegistry([
      makeConfig({
        id: "test.tenant-a",
        tenantId: "tenant-a",
        overrides: { surface: "surface-muted" },
      }),
      makeConfig({
        id: "test.tenant-b",
        tenantId: "tenant-b",
        overrides: { surface: "surface-elevated" },
      }),
    ]);

    expect(
      resolvePageConfig("test.tenant-a", {
        registry,
        tenantId: "tenant-a",
      }).page.values.surface,
    ).toBe("surface-muted");
    expect(
      resolvePageConfig("test.tenant-b", {
        registry,
        tenantId: "tenant-b",
      }).page.values.surface,
    ).toBe("surface-elevated");
    expect(() =>
      resolvePageConfig("test.tenant-a", {
        registry,
        tenantId: "tenant-b",
      }),
    ).toThrow(/belongs to tenant/);
  });

  it("reports missing configuration", () => {
    const registry = createPageRegistry([]);
    expect(() =>
      resolvePageConfig("test.missing", { registry }),
    ).toThrow(/No page configuration/);
  });

  it("reports invalid registry references", () => {
    const registry: PageRegistry = Object.freeze({
      "test.reference": makeConfig({ id: "test.other" }),
    });
    expect(() =>
      resolvePageConfig("test.reference", { registry }),
    ).toThrow(/does not match configuration id/);
  });

  it("rejects invalid resolver options", () => {
    try {
      resolvePageConfig("public.home", {
        breakpoint: "wide",
      } as never);
      expect.fail("Expected invalid resolver options to throw.");
    } catch (error) {
      expect(error).toBeInstanceOf(PageConfigError);
      if (error instanceof PageConfigError) {
        expect(error.code).toBe("INVALID_OPTIONS");
      }
    }
  });

    it("resolves component variants", () => {
      const registry = createPageRegistry([
        makeConfig({
          id: "test.variant",
          componentVariant: "compact",
        }),
      ]);
      const resolved = resolvePageConfig("test.variant", { registry });

      expect(resolved.sections[0].componentVariant).toBe("compact");
    });

    it("resolves responsive breakpoint overrides", () => {
      const registry = createPageRegistry([
        makeConfig({
          id: "test.responsive",
          shell: "dashboard",
          responsive: {
            mobile: {
              density: "comfortable",
            },
          },
        }),
      ]);
      const resolved = resolvePageConfig("test.responsive", {
        registry,
        breakpoint: "mobile",
      });

      expect(resolved.page.values.density).toBe("comfortable");
      expect(resolved.sections[0].values.density).toBe("comfortable");
    });

    it("respects inheritance opt-out", () => {
      const registry = createPageRegistry([
        makeConfig({
          id: "test.opt-out",
          shell: "dashboard",
          inherit: {
            globalTokens: false,
            shellDefaults: false,
            sectionConfig: false,
            componentOverrides: false,
          },
          sectionOverrides: { surface: "surface-muted" },
          componentOverrides: { surface: "surface-elevated" },
        }),
      ]);
      const resolved = resolvePageConfig("test.opt-out", { registry });

      expect(resolved.page.values).toEqual(GLOBAL_DESIGN_TOKENS);
      expect(resolved.sections[0].values).toEqual(GLOBAL_DESIGN_TOKENS);
    });

    it("reports invalid registry entries", () => {
      const registry: PageRegistry = Object.freeze({
        "test.invalid-entry": { id: "test.invalid-entry" } as PageConfig,
      });

      expect(() =>
        resolvePageConfig("test.invalid-entry", { registry }),
      ).toThrow(/Registered page configuration .* is invalid/);
    });

    it("rejects duplicate registry IDs", () => {
      const config = makeConfig({ id: "test.duplicate" });

      expect(() => createPageRegistry([config, config])).toThrow(
        /Duplicate page configuration id/,
      );
    });

    it("preserves immutable registry and resolved results", () => {
      const config = makeConfig({ id: "test.immutable" });
      const registry = createPageRegistry([config]);
      const resolved = resolvePageConfig("test.immutable", { registry });

      expect(Object.isFrozen(registry)).toBe(true);
      expect(Object.isFrozen(registry["test.immutable"])).toBe(true);
      expect(Object.isFrozen(resolved)).toBe(true);
      expect(Object.isFrozen(resolved.page.values)).toBe(true);
      expect(Object.isFrozen(resolved.sections)).toBe(true);
      expect(() => {
        (registry as Record<string, PageConfig>)["test.immutable"] = config;
      }).toThrow(TypeError);
      expect(() =>
        Object.assign(resolved.page.values, { density: "compact" }),
      ).toThrow(TypeError);
    });

    it("rejects schema edge cases", () => {
      const valid = makeConfig({ id: "test.edge" });
      const unknownField = {
        ...valid,
        unexpected: true,
      };
      const duplicateSection = {
        ...valid,
        design: {
          ...valid.design,
          sections: [
            valid.design.sections[0],
            valid.design.sections[0],
          ],
        },
      };
      const missingComponent = {
        ...valid,
        design: {
          ...valid.design,
          sections: [
            {
              id: "missing",
              componentId: "missing",
              overrides: {},
            },
          ],
        },
      };

      expect(safeParsePageConfig(unknownField).success).toBe(false);
      expect(safeParsePageConfig(duplicateSection).success).toBe(false);
      expect(safeParsePageConfig(missingComponent).success).toBe(false);
    });
  it("registers all representative routes explicitly", () => {
    expect(Object.keys(pageRegistry)).toEqual([
      "public.home",
      "workspace.dashboard",
      "admin.workspace",
      ...publicPageDefinitions.map((definition) => definition.id),
    ]);
  });
});
