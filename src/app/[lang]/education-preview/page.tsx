import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/locales";
import { ZikaEducationWorkspace } from "@/components/education-preview/zika-education-workspace";

export const metadata: Metadata = {
  title: "ZIKA Education Preview",
  description: "Interactive Student, Instructor and Education Admin workspace prototype.",
  robots: { index: false, follow: false },
};

export default async function EducationPreviewPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <ZikaEducationWorkspace lang={lang} />;
}
