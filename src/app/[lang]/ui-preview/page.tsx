import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/locales";
import { ZikaUiPrototype } from "@/components/ui-preview/zika-ui-prototype";
export const metadata: Metadata = { title: "ZIKA UI Prototype", description: "Interactive, non-production ZIKA page design preview.", robots: { index: false, follow: false } };
export default async function UiPreviewPage({params}:{params:Promise<{lang:string}>}) {
 const {lang}=await params;
 if(!isLocale(lang)) notFound();
 return <ZikaUiPrototype lang={lang}/>;
}
