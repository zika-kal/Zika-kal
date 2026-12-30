import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { publicPageDefinitions } from "@/modules/page-management/public-page-definitions";

const activePageSlugs = publicPageDefinitions
  .filter((definition) => definition.lifecycle === "active")
  .map((definition) => definition.slug);

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    entries.push({
      url: `/${locale}`,
      lastModified,
    });

    for (const slug of activePageSlugs) {
      const url = `/${locale}/${slug.join("/")}`;
      entries.push({ url, lastModified });
    }
  }

  return entries;
}
