import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/locales";
import { ZikaPublicPlatformPreview } from "@/components/public-platform-preview/zika-public-platform-preview";

export const metadata: Metadata = {
  title: "ZIKA — Public Platform Preview",
  description: "Explore the ZIKA public marketplace and ecosystem in an interactive design preview.",
  robots: { index: false, follow: false },
};

export default async function DesignPreviewPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <ZikaPublicPlatformPreview lang={lang} />;
}
