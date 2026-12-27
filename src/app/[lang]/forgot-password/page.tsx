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
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = await getTranslations("Auth");
  return (
    <main className="mx-auto grid min-h-screen w-full min-w-0 max-w-md place-items-center px-page-gutter py-section">
      <section className="min-w-0 w-full rounded-xl border border-border bg-surface p-6">
        <h1 className="text-title font-bold">{t("recoveryTitle")}</h1>
        <div className="mt-6">
          <RecoveryForm locale={lang} />
        </div>
      </section>
    </main>
  );
}
