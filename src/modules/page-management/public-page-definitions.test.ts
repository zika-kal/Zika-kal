import { describe, expect, it } from "vitest";
import en from "../../../messages/en.json";
import am from "../../../messages/am.json";
import {
  getPublicFooterItems,
  getPublicNavigationItems,
  getPublicPageLinks,
  pageRegistry,
} from "./page-registry";
import {
  getPublicPageDefinition,
  getPublicPageIdFromSlug,
  publicPageConfigs,
  publicPageDefinitions,
} from "./public-page-definitions";

describe("public page definitions", () => {
  it("provides unique localized routes and registered page configurations", () => {
    const slugs = publicPageDefinitions.map((page) => page.slug.join("/"));
    const ids = publicPageDefinitions.map((page) => page.id);

    expect(new Set(slugs).size).toBe(slugs.length);
    expect(new Set(ids).size).toBe(ids.length);
    expect(publicPageConfigs).toHaveLength(publicPageDefinitions.length);
    expect(
      publicPageDefinitions.every((page) =>
        Object.hasOwn(pageRegistry, page.id),
      ),
    ).toBe(true);
  });

  it("resolves nested legal routes and rejects unknown paths", () => {
    expect(getPublicPageIdFromSlug(["legal", "terms"])).toBe("public.terms");
    expect(getPublicPageIdFromSlug(["not-a-page"])).toBeUndefined();
    expect(getPublicPageDefinition("public.about")?.copyKey).toBe("about");
    expect(getPublicPageDefinition("public.terms")?.slug).toEqual([
      "legal",
      "terms",
    ]);
    expect(getPublicPageDefinition("unknown")).toBeUndefined();
  });

  it("provides complete English and Amharic copy for every public page", () => {
    for (const definition of publicPageDefinitions) {
      for (const messages of [en, am]) {
        const copy = messages.PublicPages[definition.copyKey];
        expect(copy.title).toBeTruthy();
        expect(copy.description).toBeTruthy();
        expect(copy.body).toBeDefined();
        expect(copy.status).toBeDefined();
      }
    }
  });

  it("exposes only primary destinations in the header and hidden pages in the footer", () => {
    const primaryLinks = getPublicNavigationItems();
    const footerLinks = getPublicFooterItems();
    const allLinks = getPublicPageLinks();

    expect(primaryLinks.map((link) => link.href)).toEqual([
      "/",
      "/marketplace",
      "/products",
      "/services",
      "/freelancers",
      "/courses",
      "/ai-tools",
      "/businesses",
      "/memberships",
      "/developers",
    ]);
    expect(footerLinks.map((link) => link.href)).toEqual([
      "/about",
      "/contact",
      "/faq",
      "/help",
      "/legal/terms",
      "/legal/privacy",
      "/legal/acceptable-use",
      "/legal/refunds",
    ]);
    expect(allLinks.every((link) => !link.href.includes("["))).toBe(true);
    expect(
      primaryLinks
        .filter((link) => link.href !== "/")
        .every((link) => link.lifecycle === "comingSoon"),
    ).toBe(true);
  });
});
