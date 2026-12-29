import { getTranslations } from "next-intl/server";
import { redirect } from "next/navigation";
import { isLocale } from "@/i18n/locales";
import { supabaseIdentityProvider } from "@/modules/identity/identity.server";
import { SignOutForm } from "./sign-out-form";
import { SignOutAllDevicesForm } from "./sign-out-all-devices-form";
import Link from "next/link";

export default async function AccountSecurityPage({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string }>;
  searchParams?: Promise<{ notice?: string | string[] }>;
}) {
  const { lang } = await params;
  const query: { notice?: string | string[] } = searchParams
    ? await searchParams
    : {};
  if (!isLocale(lang)) redirect("/am/login");
  const identity = await supabaseIdentityProvider.resolve();
  if (!identity?.accountActive) {
    redirect(`/${lang}/login?next=/${lang}/account/security`);
  }
  const t = await getTranslations("Auth");
  const notice =
    query.notice === "weak_password" ? t("passwordUpdateRequired") : null;

  return (
    <main className="mx-auto min-h-screen max-w-xl px-page-gutter py-section">
      <h1 className="text-title font-bold">{t("securityTitle")}</h1>
      <section className="mt-6 rounded-xl border border-border bg-surface p-6">
        <p className="text-sm text-foreground-secondary">{t("signedIn")}</p>
        {notice ? (
          <p className="mt-4 text-sm" role="status" aria-live="polite">
            {notice}
          </p>
        ) : null}
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            className="inline-flex min-h-11 items-center rounded-md border border-input px-4 py-2 text-sm font-medium underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            href={`/${lang}/reset-password`}
          >
            {t("passwordEntry")}
          </Link>
          <SignOutForm locale={lang} />
          <div className="grid gap-3">
            <p className="text-sm text-foreground-secondary">{t("signOutAllDevicesHint")}</p>
            <SignOutAllDevicesForm locale={lang} />
          </div>
        </div>
      </section>
    </main>
  );
}
