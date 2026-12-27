import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/locales";
import { AuthPage } from "../auth/auth-page";
import { authPageMetadata } from "../auth/auth-metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return authPageMetadata(lang, "registerTitle");
}

export default async function RegisterPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return <AuthPage locale={lang} mode="register" />;
}
