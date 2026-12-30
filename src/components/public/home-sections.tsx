import { useTranslations } from "next-intl";
import { LifecycleBadge } from "@/components/lifecycle-badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import { Link as LocaleLink } from "@/i18n/navigation";

const discoveryAreas = [
  { key: "marketplace", href: "/marketplace" },
  { key: "products", href: "/products" },
  { key: "services", href: "/services" },
  { key: "courses", href: "/courses" },
  { key: "aiTools", href: "/ai-tools" },
  { key: "businesses", href: "/businesses" },
] as const;

const creatorPaths = [
  { key: "freelancers", href: "/freelancers" },
  { key: "memberships", href: "/memberships" },
  { key: "developers", href: "/developers" },
] as const;

export function HomeHeroSection() {
  const t = useTranslations("Home");

  return (
    <div className="grid gap-8 rounded-xl border border-border bg-surface-elevated p-6 sm:p-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:p-12">
      <div className="grid gap-5">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
          {t("hero.kicker")}
        </p>
        <h1 className="font-heading text-display font-bold">
          {t("hero.title")}
        </h1>
        <p className="max-w-2xl text-body text-foreground-secondary">
          {t("hero.description")}
        </p>
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg">
            <LocaleLink href="/marketplace">
              {t("hero.primaryAction")}
            </LocaleLink>
          </Button>
          <Button asChild size="lg" variant="outline">
            <LocaleLink href="/about">{t("hero.secondaryAction")}</LocaleLink>
          </Button>
        </div>
        <p className="text-sm text-foreground-secondary">
          {t("hero.availability")}
        </p>
      </div>
      <div className="rounded-lg border border-border bg-background p-6">
        <p className="text-sm font-semibold text-primary">
          {t("hero.identityLabel")}
        </p>
        <p className="mt-3 font-heading text-title font-semibold">
          {t("hero.identity")}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-foreground-secondary">
          {t("hero.identityDescription")}
        </p>
      </div>
    </div>
  );
}

export function HomeExploreSection() {
  const t = useTranslations("Home");

  return (
    <div className="grid gap-5">
      <header className="grid gap-2">
        <h2 className="font-heading text-title font-semibold">
          {t("explore.title")}
        </h2>
        <p className="max-w-3xl text-foreground-secondary">
          {t("explore.description")}
        </p>
      </header>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {discoveryAreas.map(({ key, href }) => (
          <Card key={key}>
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-heading text-lg font-semibold">
                  <LocaleLink
                    href={href}
                    className="rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {t(`areas.${key}.title`)}
                  </LocaleLink>
                </h3>
                <LifecycleBadge kind="comingSoon" />
              </div>
              <CardDescription>
                {t(`areas.${key}.description`)}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <LocaleLink
                href={href}
                className="text-sm font-semibold text-primary underline-offset-4 hover:underline"
              >
                {t("explore.viewAvailability")}
              </LocaleLink>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function HomeCreatorPathsSection() {
  const t = useTranslations("Home");

  return (
    <div className="grid gap-5 rounded-xl border border-border bg-surface-muted p-6 sm:p-8">
      <header className="grid gap-2">
        <h2 className="font-heading text-title font-semibold">
          {t("creatorPaths.title")}
        </h2>
        <p className="max-w-3xl text-foreground-secondary">
          {t("creatorPaths.description")}
        </p>
      </header>
      <div className="grid gap-4 sm:grid-cols-3">
        {creatorPaths.map(({ key, href }) => (
          <Card key={key}>
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-heading text-lg font-semibold">
                  <LocaleLink href={href}>
                    {t(`areas.${key}.title`)}
                  </LocaleLink>
                </h3>
                <LifecycleBadge kind="comingSoon" />
              </div>
              <CardDescription>
                {t(`areas.${key}.description`)}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <LocaleLink
                href={href}
                className="text-sm font-semibold text-primary underline-offset-4 hover:underline"
              >
                {t("explore.viewAvailability")}
              </LocaleLink>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function HomeAvailabilitySection() {
  const t = useTranslations("Home");

  return (
    <div className="grid gap-3 border-s-4 border-primary bg-surface-muted p-6">
      <h2 className="font-heading text-title font-semibold">
        {t("availability.title")}
      </h2>
      <p className="max-w-3xl text-foreground-secondary">
        {t("availability.description")}
      </p>
      <p className="text-sm font-medium">{t("availability.transparency")}</p>
    </div>
  );
}

export function HomeTrustSection() {
  const t = useTranslations("Home");
  const steps = t.raw("trust.steps");
  const stepList = Array.isArray(steps) ? (steps as Array<{ title: string; description: string }>) : undefined;

  return (
    <div className="grid gap-5 rounded-xl border border-border bg-surface-elevated p-6 sm:p-8">
      <header className="grid gap-2">
        <h2 className="font-heading text-title font-semibold">
          {t("trust.title")}
        </h2>
        <p className="max-w-3xl text-foreground-secondary">
          {t("trust.description")}
        </p>
      </header>
      {stepList ? (
        <ol className="grid gap-4">
          {stepList.map((step) => (
            <li
              key={step.title}
              className="grid gap-1 rounded-lg border border-border bg-background p-4"
            >
              <p className="text-sm font-semibold text-primary">
                {step.title}
              </p>
              <p className="text-sm leading-relaxed text-foreground-secondary">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      ) : (
        <p className="text-sm text-foreground-secondary">
          {t("availability.transparency")}
        </p>
      )}
    </div>
  );
}

export function HomeFinalCtaSection() {
  const t = useTranslations("Home");

  return (
    <div className="flex flex-col gap-5 rounded-xl border border-border bg-surface-elevated p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
      <div className="grid gap-2">
        <h2 className="font-heading text-title font-semibold">
          {t("finalCta.title")}
        </h2>
        <p className="max-w-2xl text-foreground-secondary">
          {t("finalCta.description")}
        </p>
      </div>
      <Button asChild variant="outline" size="lg">
        <LocaleLink href="/about">{t("finalCta.action")}</LocaleLink>
      </Button>
    </div>
  );
}
