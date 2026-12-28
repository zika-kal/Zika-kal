import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/locales";
import { RecoveryForm } from "../auth/recovery-form";
import { authPageMetadata } from "../auth/auth-metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return authPageMetadata(lang, "recoveryTitle");
}

export default async function ForgotPasswordPage({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string }>;
  searchParams: Promise<{ error?: string | string[] }>;
}) {
  const [{ lang }, query] = await Promise.all([params, searchParams]);
  if (!isLocale(lang)) notFound();
  const t = await getTranslations("Auth");
  const errorMessage =
    query.error === "session_expired" || query.error === "temporary_failure"
      ? t(query.error === "session_expired" ? "sessionExpired" : "temporaryFailure")
      : null;
  return (
    <main className="mx-auto grid min-h-screen w-full min-w-0 max-w-md place-items-center px-page-gutter py-section">
      <section className="min-w-0 w-full rounded-xl border border-border bg-surface p-6">
        <h1 className="text-title font-bold">{t("recoveryTitle")}</h1>
        {errorMessage ? (
          <p className="mt-4 text-sm" role="alert" aria-live="assertive">
            {errorMessage}
          </p>
        ) : null}
        <div className="mt-6">
          <RecoveryForm locale={lang} />
        </div>
      </section>
    </main>
  );
}
