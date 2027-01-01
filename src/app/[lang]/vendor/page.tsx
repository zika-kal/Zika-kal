import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/locales";
import { ZikaUiPrototype } from "@/components/ui-preview/zika-ui-prototype";

export const metadata: Metadata = {
  title: "ZIKA Vendor Workspace",
  description: "Bilingual vendor workspace preview with sample-only records.",
  robots: { index: false, follow: false },
};

export default async function VendorWorkspacePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <ZikaUiPrototype
      lang={lang}
      initialPage="vendor"
      initialVendorView="overview"
      vendorOnly
    />
  );
}
