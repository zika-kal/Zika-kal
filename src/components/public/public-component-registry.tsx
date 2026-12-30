import type { ReactNode } from "react";
import {
  HomeAvailabilitySection,
  HomeCreatorPathsSection,
  HomeExploreSection,
  HomeFinalCtaSection,
  HomeHeroSection,
  HomeTrustSection,
} from "./home-sections";
import {
  ContactEntrySection,
  CoursesEntrySection,
  FAQEntrySection,
  HelpEntrySection,
  LegalEntrySection,
  MarketplaceEntrySection,
  ProductsEntrySection,
  ServicesEntrySection,
} from "./entry-sections";
import { PublicPageContent } from "./public-page-content";

export type PublicComponentProps = {
  pageId: string;
};

type PublicSectionRenderer = (
  props: PublicComponentProps,
) => ReactNode;

const publicComponentRegistry = new Map<string, PublicSectionRenderer>([
  ["home.hero", () => <HomeHeroSection />],
  ["home.explore", () => <HomeExploreSection />],
  ["home.creator-paths", () => <HomeCreatorPathsSection />],
  ["home.availability", () => <HomeAvailabilitySection />],
  ["home.trust", () => <HomeTrustSection />],
  ["home.final-cta", () => <HomeFinalCtaSection />],
  ["help", () => <HelpEntrySection />],
  ["legal/terms", () => <LegalEntrySection copyKey="terms" />],
  ["legal/privacy", () => <LegalEntrySection copyKey="privacy" />],
  ["legal/acceptable-use", () => <LegalEntrySection copyKey="acceptableUse" />],
  ["legal/refunds", () => <LegalEntrySection copyKey="refunds" />],
  ["public.page-content", ({ pageId }) => <PublicPageContent pageId={pageId} />],
  ["contact", () => <ContactEntrySection />],
  ["faq", () => <FAQEntrySection />],
  ["products", () => <ProductsEntrySection />],
  ["services", () => <ServicesEntrySection />],
  ["marketplace", () => <MarketplaceEntrySection />],
  ["courses", () => <CoursesEntrySection />],
]);

export function renderPublicSection(
  componentId: string,
  props: PublicComponentProps,
):
  | { registered: true; content: ReactNode }
  | { registered: false } {
  const renderer = publicComponentRegistry.get(componentId);
  if (!renderer) return { registered: false };

  return {
    registered: true,
    content: renderer(props),
  };
}
