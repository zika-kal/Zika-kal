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
  searchParams,
}: {
  params: Promise<{ lang: string }>;
  searchParams: Promise<{ next?: string | string[] }>;
}) {
  const [{ lang }, query] = await Promise.all([params, searchParams]);
  if (!isLocale(lang)) notFound();

  return (
    <AuthPage
      locale={lang}
      mode="register"
      next={typeof query.next === "string" ? query.next : undefined}
    />
  );
}
