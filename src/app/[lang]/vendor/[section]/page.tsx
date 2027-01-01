import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/locales";
import { ZikaUiPrototype } from "@/components/ui-preview/zika-ui-prototype";

export const metadata: Metadata = {
  title: "ZIKA Vendor Workspace",
  description: "Bilingual vendor workspace preview with sample-only records.",
  robots: { index: false, follow: false },
};

const sections = new Set([
  "overview", "store", "store-profile", "customizer", "store-pages",
  "store-navigation", "store-media", "store-seo", "domain", "store-preview",
  "publishing", "history", "store-settings", "products", "add-product",
  "digital-products", "inventory", "orders", "fulfillment", "customers",
  "refunds", "promotions", "reviews", "analytics", "earnings", "commissions",
  "expenses", "payouts", "financial-reports", "verification", "team",
  "notifications", "support", "settings",
]);

export default async function VendorSectionPage({
  params,
}: {
  params: Promise<{ lang: string; section: string }>;
}) {
  const { lang, section } = await params;
  if (!isLocale(lang) || !sections.has(section)) notFound();
  return (
    <ZikaUiPrototype
      lang={lang}
      initialPage="vendor"
      initialVendorView={section}
      vendorOnly
    />
  );
}
