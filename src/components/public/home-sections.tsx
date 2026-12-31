"use client";

import { useTranslations } from "next-intl";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  HeartHandshake,
  Layers3,
  Lightbulb,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  WandSparkles,
} from "lucide-react";
import { LifecycleBadge } from "@/components/lifecycle-badge";
import { Button } from "@/components/ui/button";
import { Link as LocaleLink } from "@/i18n/navigation";

const discoveryAreas = [
  { key: "marketplace", href: "/marketplace", icon: ShoppingBag, index: "01" },
  { key: "products", href: "/products", icon: Store, index: "02" },
  { key: "services", href: "/services", icon: BriefcaseBusiness, index: "03" },
  { key: "courses", href: "/courses", icon: GraduationCap, index: "04" },
  { key: "aiTools", href: "/ai-tools", icon: WandSparkles, index: "05" },
  { key: "businesses", href: "/businesses", icon: Layers3, index: "06" },
] as const;

const creatorPaths = [
  { key: "freelancers", href: "/freelancers", icon: HeartHandshake },
  { key: "memberships", href: "/memberships", icon: Sparkles },
  { key: "developers", href: "/developers", icon: Code2 },
] as const;

const pillars = [
  { key: "dream", icon: Lightbulb, number: "01" },
  { key: "trade", icon: ShoppingBag, number: "02" },
  { key: "grow", icon: ArrowUpRight, number: "03" },
] as const;

export function HomeHeroSection() {
  const t = useTranslations("Home");

  return (
    <section
      aria-labelledby="home-title"
      className="relative isolate overflow-hidden rounded-[1.75rem] bg-brand-black text-brand-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -end-24 -top-28 size-[28rem] rounded-full border border-white/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -end-8 -top-12 size-[20rem] rounded-full border border-white/10"
      />
      <div className="relative grid gap-10 px-6 py-12 sm:px-10 sm:py-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:px-16 lg:py-20">
        <div className="grid content-start gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex size-2 rounded-full bg-brand-flame-orange" />
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
              {t("hero.kicker")}
            </p>
            <span className="rounded-full border border-white/20 px-3 py-1 text-[11px] font-medium text-white/75">
              {t("hero.eyebrow")}
            </span>
          </div>
          <h1
            id="home-title"
            className="max-w-3xl font-heading text-4xl font-bold leading-[1.04] tracking-[-0.045em] sm:text-5xl lg:text-7xl"
          >
            {t("hero.title")}
          </h1>
          <p className="max-w-2xl text-base leading-8 text-white/72 sm:text-lg">
            {t("hero.description")}
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Button asChild size="lg" className="min-h-12 rounded-full px-6">
              <LocaleLink href="/marketplace">
                {t("hero.primaryAction")}
                <ArrowUpRight className="ms-2 size-4" aria-hidden="true" />
              </LocaleLink>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="min-h-12 rounded-full border-white/30 bg-transparent px-6 text-white hover:bg-white/10 hover:text-white"
            >
              <LocaleLink href="/about">{t("hero.secondaryAction")}</LocaleLink>
            </Button>
          </div>
          <p className="max-w-xl text-xs leading-6 text-white/55">
            {t("hero.availability")}
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:ms-auto">
          <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-5 shadow-2xl backdrop-blur-sm sm:p-7">
            <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-flame-orange">
                  {t("hero.identityLabel")}
                </p>
                <p className="mt-2 font-heading text-2xl font-bold tracking-tight sm:text-3xl">
                  ZIKA<span className="text-brand-flame-orange">.</span>
                </p>
              </div>
              <div className="grid size-12 place-items-center rounded-xl bg-brand-flame-orange text-brand-black">
                <Layers3 className="size-6" aria-hidden="true" />
              </div>
            </div>
            <p className="py-5 text-sm leading-7 text-white/70">
              {t("hero.identityDescription")}
            </p>
            <div className="grid gap-2">
              {pillars.map(({ key, icon: Icon, number }) => (
                <div
                  key={key}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3"
                >
                  <span className="text-[10px] font-semibold tracking-widest text-brand-flame-orange">
                    {number}
                  </span>
                  <span className="grid size-9 place-items-center rounded-lg bg-white/10">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <span className="font-heading text-sm font-semibold tracking-wide">
                    {t(`pillars.${key}`)}
                  </span>
                  <ArrowUpRight className="ms-auto size-4 text-white/40" aria-hidden="true" />
                </div>
              ))}
            </div>
            <p className="pt-5 text-[11px] leading-5 text-white/45">
              {t("hero.identityFootnote")}
            </p>
          </div>
          <div className="absolute -bottom-4 -start-4 hidden rounded-xl border border-border bg-surface px-4 py-3 text-foreground shadow-card sm:block">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground-secondary">
              {t("hero.platformLabel")}
            </p>
            <p className="mt-1 font-heading text-sm font-bold">
              {t("hero.platformValue")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeExploreSection() {
  const t = useTranslations("Home");

  return (
    <section aria-labelledby="home-explore-title" className="grid gap-7">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="grid max-w-2xl gap-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            {t("explore.kicker")}
          </p>
          <h2 id="home-explore-title" className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            {t("explore.title")}
          </h2>
          <p className="leading-7 text-foreground-secondary">
            {t("explore.description")}
          </p>
        </div>
        <LocaleLink
          href="/marketplace"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline-offset-4 hover:text-primary hover:underline"
        >
          {t("explore.allAreas")}
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </LocaleLink>
      </header>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {discoveryAreas.map(({ key, href, icon: Icon, index }) => (
          <article
            key={key}
            className="group relative flex min-h-52 flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface p-5 transition duration-200 hover:-translate-y-1 hover:border-primary/60 hover:shadow-card sm:p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="grid size-12 place-items-center rounded-xl bg-surface-muted text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span className="font-heading text-xs font-semibold tracking-widest text-foreground-secondary/60">
                {index}
              </span>
            </div>
            <div className="mt-8 grid gap-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-heading text-xl font-semibold">
                  <LocaleLink href={href} className="rounded-sm outline-none after:absolute after:inset-0 focus-visible:ring-2 focus-visible:ring-ring">
                    {t(`areas.${key}.title`)}
                  </LocaleLink>
                </h3>
                <LifecycleBadge kind="comingSoon" />
              </div>
              <p className="max-w-sm text-sm leading-6 text-foreground-secondary">
                {t(`areas.${key}.description`)}
              </p>
              <span className="mt-1 inline-flex items-center gap-2 text-xs font-semibold text-primary">
                {t("explore.viewAvailability")}
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function HomeCreatorPathsSection() {
  const t = useTranslations("Home");

  return (
    <section
      aria-labelledby="home-creator-title"
      className="grid gap-7 rounded-[1.75rem] bg-surface-muted p-6 sm:p-9 lg:p-11"
    >
      <header className="grid max-w-2xl gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          {t("creatorPaths.kicker")}
        </p>
        <h2 id="home-creator-title" className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
          {t("creatorPaths.title")}
        </h2>
        <p className="leading-7 text-foreground-secondary">
          {t("creatorPaths.description")}
        </p>
      </header>
      <div className="grid gap-3 md:grid-cols-3">
        {creatorPaths.map(({ key, href, icon: Icon }) => (
          <LocaleLink
            key={key}
            href={href}
            className="group flex min-h-36 items-center gap-4 rounded-xl border border-border bg-surface p-5 transition duration-200 hover:border-primary/60 hover:shadow-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-surface-muted group-hover:bg-primary group-hover:text-primary-foreground">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <span className="grid min-w-0 gap-1">
              <span className="flex flex-wrap items-center gap-2 font-heading text-base font-semibold">
                {t(`areas.${key}.title`)}
                <LifecycleBadge kind="comingSoon" />
              </span>
              <span className="text-sm leading-6 text-foreground-secondary">
                {t(`areas.${key}.description`)}
              </span>
            </span>
            <ArrowUpRight className="ms-auto size-4 shrink-0 text-foreground-secondary transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" />
          </LocaleLink>
        ))}
      </div>
    </section>
  );
}

export function HomeAvailabilitySection() {
  const t = useTranslations("Home");

  return (
    <section className="grid gap-4 rounded-2xl border border-primary/30 bg-primary/5 p-6 sm:grid-cols-[auto_1fr] sm:items-start sm:p-7">
      <span className="grid size-11 place-items-center rounded-xl bg-primary text-primary-foreground">
        <ShieldCheck className="size-5" aria-hidden="true" />
      </span>
      <div className="grid gap-2">
        <h2 className="font-heading text-xl font-semibold">
          {t("availability.title")}
        </h2>
        <p className="max-w-4xl text-sm leading-7 text-foreground-secondary">
          {t("availability.description")}
        </p>
        <p className="text-xs font-semibold leading-6">
          {t("availability.transparency")}
        </p>
      </div>
    </section>
  );
}

export function HomeTrustSection() {
  const t = useTranslations("Home");
  const steps = t.raw("trust.steps");
  const stepList = Array.isArray(steps)
    ? (steps as Array<{ title: string; description: string }>)
    : undefined;

  return (
    <section aria-labelledby="home-trust-title" className="grid gap-7">
      <header className="grid max-w-2xl gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          {t("trust.kicker")}
        </p>
        <h2 id="home-trust-title" className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
          {t("trust.title")}
        </h2>
        <p className="leading-7 text-foreground-secondary">
          {t("trust.description")}
        </p>
      </header>
      {stepList ? (
        <ol className="grid gap-3 md:grid-cols-3">
          {stepList.map((step, index) => (
            <li
              key={step.title}
              className="grid content-start gap-4 rounded-2xl border border-border bg-surface p-6"
            >
              <span className="font-heading text-sm font-bold tracking-widest text-primary">
                0{index + 1}
              </span>
              <div className="grid gap-2">
                <h3 className="font-heading text-lg font-semibold">
                  {step.title}
                </h3>
                <p className="text-sm leading-7 text-foreground-secondary">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      ) : null}
    </section>
  );
}

export function HomeFinalCtaSection() {
  const t = useTranslations("Home");

  return (
    <section className="relative isolate overflow-hidden rounded-[1.75rem] border border-border bg-surface p-7 sm:p-10 lg:p-12">
      <div aria-hidden="true" className="pointer-events-none absolute -end-20 -top-28 size-72 rounded-full border-[32px] border-primary/10" />
      <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="grid max-w-2xl gap-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            {t("finalCta.kicker")}
          </p>
          <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            {t("finalCta.title")}
          </h2>
          <p className="leading-7 text-foreground-secondary">
            {t("finalCta.description")}
          </p>
        </div>
        <Button asChild size="lg" className="min-h-12 shrink-0 rounded-full px-6">
          <LocaleLink href="/register">
            {t("finalCta.action")}
            <ArrowUpRight className="ms-2 size-4" aria-hidden="true" />
          </LocaleLink>
        </Button>
      </div>
    </section>
  );
}
