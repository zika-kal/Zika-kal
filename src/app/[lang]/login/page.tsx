import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/locales";
import { LoginForm } from "../auth/login-form";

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
    query.error === "auth_failed" || query.error === "backend_unavailable"
      ? query.error
      : undefined;
  const t = await getTranslations("Auth");

  return (
    <main className="mx-auto grid min-h-screen w-full min-w-0 max-w-md place-items-center px-page-gutter py-section">
      <section className="min-w-0 w-full rounded-xl border border-border bg-surface p-6">
        <h1 className="text-title font-bold">{t("loginTitle")}</h1>
        <div className="mt-6">
          <LoginForm
            locale={lang}
            mode="login"
            next={typeof query.next === "string" ? query.next : undefined}
            callbackError={callbackError}
          />
        </div>
      </section>
    </main>
  );
}
