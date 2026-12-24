import type { ReactNode } from "react";
import {
  HomeAvailabilitySection,
  HomeCreatorPathsSection,
  HomeExploreSection,
  HomeFinalCtaSection,
  HomeHeroSection,
} from "./home-sections";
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
  ["home.final-cta", () => <HomeFinalCtaSection />],
  [
    "public.page-content",
    ({ pageId }) => <PublicPageContent pageId={pageId} />,
  ],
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
