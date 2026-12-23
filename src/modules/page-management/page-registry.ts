import { pageConfig as publicHomePageConfig } from "../../app/[lang]/page.config";
import { pageConfig as adminPageConfig } from "../../app/[lang]/admin/page.config";
import { pageConfig as dashboardPageConfig } from "../../app/[lang]/dashboard/page.config";
import { PageConfigError, formatPageConfigError } from "./page-config.errors";
import { parsePageConfig } from "./page-config.schema";
import type { PageConfig, PageRegistry } from "./page-config.types";

export function createPageRegistry(
  configs: readonly PageConfig[],
): PageRegistry {
  const entries: Record<string, PageConfig> = Object.create(null);

  for (const config of configs) {
    let parsed: PageConfig;
    try {
      parsed = parsePageConfig(config);
    } catch (error) {
      throw new PageConfigError(
        "INVALID_CONFIG",
        `Unable to register page configuration: ${formatPageConfigError(error)}`,
      );
    }

    if (Object.prototype.hasOwnProperty.call(entries, parsed.id)) {
      throw new PageConfigError(
        "INVALID_CONFIG",
        `Duplicate page configuration id "${parsed.id}".`,
      );
    }
    entries[parsed.id] = parsed;
  }

  return Object.freeze(entries);
}

export function getRegisteredPageConfig(
  pageId: string,
  registry: PageRegistry,
): PageConfig {
  if (!Object.prototype.hasOwnProperty.call(registry, pageId)) {
    throw new PageConfigError(
      "MISSING_CONFIG",
      `No page configuration is registered for "${pageId}".`,
    );
  }

  const candidate = registry[pageId];
  if (!candidate) {
    throw new PageConfigError(
      "INVALID_REGISTRY_REFERENCE",
      `Registry entry "${pageId}" is empty.`,
    );
  }

  let parsed: PageConfig;
  try {
    parsed = parsePageConfig(candidate);
  } catch (error) {
    throw new PageConfigError(
      "INVALID_CONFIG",
      `Registered page configuration "${pageId}" is invalid: ${formatPageConfigError(error)}`,
    );
  }

  if (parsed.id !== pageId) {
    throw new PageConfigError(
      "INVALID_REGISTRY_REFERENCE",
      `Registry key "${pageId}" does not match configuration id "${parsed.id}".`,
    );
  }

  return parsed;
}

export const pageRegistry = createPageRegistry([
  publicHomePageConfig,
  dashboardPageConfig,
  adminPageConfig,
]);
