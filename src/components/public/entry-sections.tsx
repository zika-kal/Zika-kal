"use client";

import { useTranslations } from "next-intl";
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";
import { Link as LocaleLink } from "@/i18n/navigation";
import { LifecycleBadge } from "@/components/lifecycle-badge";
import { ArrowRight } from "lucide-react";

type EntryCardProps = {
  title: string;
  description: string;
  href: string;
};

function EntryCard({ title, description, href }: EntryCardProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-heading text-lg font-semibold">
            <LocaleLink
              href={href}
              className="rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {title}
            </LocaleLink>
          </h3>
          <LifecycleBadge kind="comingSoon" />
        </div>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <LocaleLink
          href={href}
          className="inline-flex items-center gap-1 text-sm font-semibold text-primary underline-offset-4 hover:underline"
        >
          View availability
          <ArrowRight className="size-4" aria-hidden="true" />
        </LocaleLink>
      </CardContent>
    </Card>
  );
}

export function MarketplaceEntrySection() {
  const t = useTranslations("PublicPages");
  const copy = t.raw("marketplace");
  if (!copy || typeof copy !== "object") return null;

  const plannedFeatures = [
    { key: "products", title: "Products", description: "Physical and digital product listings", href: "/products" },
    { key: "services", title: "Services", description: "Service offerings from providers", href: "/services" },
    { key: "freelancers", title: "Freelancers", description: "Independent professional profiles", href: "/freelancers" },
    { key: "courses", title: "Courses", description: "Learning and teaching content", href: "/courses" },
  ] as const;

  return (
    <section className="grid gap-5" aria-labelledby="marketplace-heading">
      <header className="grid gap-2">
        <h2 id="marketplace-heading" className="font-heading text-title font-semibold">
          {copy.title}
        </h2>
        <p className="max-w-3xl text-foreground-secondary">{copy.description}</p>
        {copy.body && <p className="max-w-3xl leading-relaxed">{copy.body}</p>}
      </header>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {plannedFeatures.map((feature, index) => (
          <EntryCard {...feature} key={index} />
        ))}
      </div>
      <p className="text-sm text-foreground-secondary">
        {copy.status}
      </p>
    </section>
  );
}

export function ProductsEntrySection() {
  const t = useTranslations("PublicPages");
  const copy = t.raw("products");
  if (!copy || typeof copy !== "object") return null;

  return (
    <section className="grid gap-5" aria-labelledby="products-heading">
      <header className="grid gap-2">
        <h2 id="products-heading" className="font-heading text-title font-semibold">
          {copy.title}
        </h2>
        <p className="max-w-3xl text-foreground-secondary">{copy.description}</p>
        {copy.body && <p className="max-w-3xl leading-relaxed">{copy.body}</p>}
      </header>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <h3 className="font-heading text-lg font-semibold">Physical Products</h3>
            <CardDescription>Tangible goods with variants and inventory</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-foreground-secondary">
              Product cards with images, pricing, availability, and variant selection.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <h3 className="font-heading text-lg font-semibold">Digital Products</h3>
            <CardDescription>Downloadable content and licenses</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-foreground-secondary">
              Protected file delivery, entitlement verification, and license management.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <h3 className="font-heading text-lg font-semibold">Categories & Filters</h3>
            <CardDescription>Browse by type, price, vendor, and attributes</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-foreground-secondary">
              Search, sort, and filter across all product listings with real-time results.
            </p>
          </CardContent>
        </Card>
      </div>
      <p className="text-sm text-foreground-secondary">
        {copy.status}
      </p>
    </section>
  );
}

export function ServicesEntrySection() {
  const t = useTranslations("PublicPages");
  const copy = t.raw("services");
  if (!copy || typeof copy !== "object") return null;

  return (
    <section className="grid gap-5" aria-labelledby="services-heading">
      <header className="grid gap-2">
        <h2 id="services-heading" className="font-heading text-title font-semibold">
          {copy.title}
        </h2>
        <p className="max-w-3xl text-foreground-secondary">{copy.description}</p>
        {copy.body && <p className="max-w-3xl leading-relaxed">{copy.body}</p>}
      </header>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <h3 className="font-heading text-lg font-semibold">Service Categories</h3>
            <CardDescription>Browse services by type and specialization</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-foreground-secondary">
              Organized categories with search and filter for finding the right service.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <h3 className="font-heading text-lg font-semibold">Provider Profiles</h3>
            <CardDescription>Verified professionals with portfolios and ratings</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-foreground-secondary">
              Genuine provider information, genuine pricing, and delivery expectations.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <h3 className="font-heading text-lg font-semibold">Booking & Quotes</h3>
            <CardDescription>Request proposals and manage service orders</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-foreground-secondary">
              Clear scope definition, timeline estimation, and secure payment workflows.
            </p>
          </CardContent>
        </Card>
      </div>
      <p className="text-sm text-foreground-secondary">
        {copy.status}
      </p>
    </section>
  );
}

export function CoursesEntrySection() {
  const t = useTranslations("PublicPages");
  const copy = t.raw("courses");
  if (!copy || typeof copy !== "object") return null;

  return (
    <section className="grid gap-5" aria-labelledby="courses-heading">
      <header className="grid gap-2">
        <h2 id="courses-heading" className="font-heading text-title font-semibold">
          {copy.title}
        </h2>
        <p className="max-w-3xl text-foreground-secondary">{copy.description}</p>
        {copy.body && <p className="max-w-3xl leading-relaxed">{copy.body}</p>}
      </header>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <h3 className="font-heading text-lg font-semibold">Course Catalogue</h3>
            <CardDescription>Published courses across subjects and levels</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-foreground-secondary">
              Filter by subject, instructor, language, duration, and access type.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <h3 className="font-heading text-lg font-semibold">Instructor Profiles</h3>
            <CardDescription>Verified educators with credentials</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-foreground-secondary">
              Genuine instructor identity, experience, and published course history.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <h3 className="font-heading text-lg font-semibold">Curriculum & Progress</h3>
            <CardDescription>Structured lessons with protected content</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-foreground-secondary">
              Sections, lessons, previews, enrollment state, and progress tracking.
            </p>
          </CardContent>
        </Card>
      </div>
      <p className="text-sm text-foreground-secondary">
        {copy.status}
      </p>
    </section>
  );
}

export function ContactEntrySection() {
  const t = useTranslations("PublicPages");
  const copy = t.raw("contact");
  if (!copy || typeof copy !== "object") return null;

  return (
    <section className="grid gap-5 max-w-3xl" aria-labelledby="contact-heading">
      <header className="grid gap-2">
        <h2 id="contact-heading" className="font-heading text-title font-semibold">
          {copy.title}
        </h2>
        <p className="text-foreground-secondary">{copy.description}</p>
        {copy.body && <p className="leading-relaxed">{copy.body}</p>}
      </header>
      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <h3 className="font-heading text-lg font-semibold">Support Email</h3>
            <CardDescription>For general inquiries and platform questions</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-foreground-secondary">
              A verified support email address will be published here.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <h3 className="font-heading text-lg font-semibold">Contact Form</h3>
            <CardDescription>Structured inquiries with category routing</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-foreground-secondary">
              A validated contact form with backend submission handling will be available.
            </p>
          </CardContent>
        </Card>
      </div>
      <p className="text-sm text-foreground-secondary">
        {copy.status}
      </p>
    </section>
  );
}

export function FAQEntrySection() {
  const t = useTranslations("PublicPages");
  const copy = t.raw("faq");
  if (!copy || typeof copy !== "object") return null;

  return (
    <section className="grid gap-5 max-w-3xl" aria-labelledby="faq-heading">
      <header className="grid gap-2">
        <h2 id="faq-heading" className="font-heading text-title font-semibold">
          {copy.title}
        </h2>
        <p className="text-foreground-secondary">{copy.description}</p>
        {copy.body && <p className="leading-relaxed">{copy.body}</p>}
      </header>
      <div className="grid gap-3">
        <Card>
          <CardContent className="py-2">
            <p className="text-sm text-foreground-secondary">
              The FAQ will be populated with operational guidance as public workflows become available.
            </p>
          </CardContent>
        </Card>
      </div>
      <p className="text-sm text-foreground-secondary">
        {copy.status}
      </p>
    </section>
  );
}

export function HelpEntrySection() {
  const t = useTranslations("PublicPages");
  const copy = t.raw("help");
  if (!copy || typeof copy !== "object") return null;

  return (
    <section className="grid gap-5 max-w-3xl" aria-labelledby="help-heading">
      <header className="grid gap-2">
        <h2 id="help-heading" className="font-heading text-title font-semibold">
          {copy.title}
        </h2>
        <p className="text-foreground-secondary">{copy.description}</p>
      </header>
      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <h3 className="font-heading text-lg font-semibold">Documentation</h3>
            <CardDescription>Guides and reference for using ZIKA</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-foreground-secondary">
              Comprehensive documentation will be published here.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <h3 className="font-heading text-lg font-semibold">Support Channels</h3>
            <CardDescription>Ways to get help with your account</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-foreground-secondary">
              Verified support channels will be listed when available.
            </p>
          </CardContent>
        </Card>
      </div>
      <p className="text-sm text-foreground-secondary">
        {copy.status}
      </p>
    </section>
  );
}

export function LegalEntrySection({ copyKey }: { copyKey: string }) {
  const t = useTranslations("PublicPages");
  const copy = t.raw(copyKey);
  if (!copy || typeof copy !== "object") return null;

  return (
    <section className="grid gap-5 max-w-3xl" aria-labelledby={copyKey}>
      <header className="grid gap-2">
        <h2 id={copyKey} className="font-heading text-title font-semibold">
          {copy.title}
        </h2>
        <p className="text-foreground-secondary">{copy.description}</p>
        {copy.body && <p className="leading-relaxed">{copy.body}</p>}
      </header>
      <div className="grid gap-3">
        <Card>
          <CardContent className="py-2">
            <p className="text-sm text-foreground-secondary">
              {copy.status}
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
