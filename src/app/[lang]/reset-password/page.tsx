import { getTranslations } from "next-intl/server";
import { redirect } from "next/navigation";
import { isLocale } from "@/i18n/locales";
import { resolveSupabaseIdentity } from "@/modules/identity/identity.server";
import { RecoveryForm } from "../auth/recovery-form";
import { authPageMetadata } from "../auth/auth-metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) redirect("/am/forgot-password");
  return authPageMetadata(lang, "newPasswordTitle");
}

export default async function ResetPasswordPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) return redirect("/am/forgot-password");
  const identityResult = await resolveSupabaseIdentity();
  if (identityResult.status === "unavailable") {
    return redirect(`/${lang}/forgot-password?error=temporary_failure`);
  }
  if (identityResult.status !== "resolved") {
    return redirect(`/${lang}/forgot-password?error=session_expired`);
  }
  if (!identityResult.identity.accountActive) {
    return redirect(`/${lang}/forgot-password`);
  }
  const t = await getTranslations("Auth");
  return (
    <main className="mx-auto grid min-h-screen w-full min-w-0 max-w-md place-items-center px-page-gutter py-section">
      <section className="min-w-0 w-full rounded-xl border border-border bg-surface p-6">
        <h1 className="text-title font-bold">{t("newPasswordTitle")}</h1>
        <div className="mt-6">
          <RecoveryForm locale={lang} reset />
        </div>
      </section>
    </main>
  );
}
