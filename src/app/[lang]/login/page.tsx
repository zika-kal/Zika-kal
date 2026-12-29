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
  return authPageMetadata(lang, "loginTitle");
}

export default async function LoginPage({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string }>;
  searchParams: Promise<{
    next?: string | string[];
    error?: string | string[];
  }>;
}) {
  const [{ lang }, query] = await Promise.all([params, searchParams]);
  if (!isLocale(lang)) notFound();
  const callbackError =
    query.error === "auth_failed" ||
      query.error === "backend_unavailable" ||
      query.error === "generic_error" ||
      query.error === "invalid_link" ||
      query.error === "invalid_session" ||
      query.error === "provider_email_needs_verification" ||
      query.error === "rate_limited" ||
      query.error === "temporary_failure" ||
      query.error === "session_expired"
      ? query.error
      : undefined;
  return (
    <AuthPage
      locale={lang}
      mode="login"
      next={typeof query.next === "string" ? query.next : undefined}
      callbackError={callbackError}
    />
  );
}
