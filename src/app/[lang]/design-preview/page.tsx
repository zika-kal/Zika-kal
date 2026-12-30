import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ZikaWeaveExperience } from "@/components/design-preview/zika-weave-experience";
import { isLocale } from "@/i18n/locales";

export const metadata: Metadata = {
  title: "ZIKA — 3D Design Preview",
  description: "Interactive 3D woven-wave concept for the ZIKA digital business ecosystem.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function DesignPreviewPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!isLocale(lang)) notFound();

  return <ZikaWeaveExperience lang={lang} />;
}
