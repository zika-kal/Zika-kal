import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/locales";
import { LoginForm } from "./login-form";

export async function AuthPage({
  locale,
  mode,
  next,
  callbackError,
}: {
  locale: Locale;
  mode: "login" | "register";
  next?: string;
  callbackError?: "auth_failed" | "backend_unavailable" | "generic_error" |
    "invalid_link" | "invalid_session" | "provider_email_needs_verification" |
    "rate_limited" | "temporary_failure" | "session_expired";
}) {
  const t = await getTranslations("Auth");
  const isLogin = mode === "login";

  return (
    <main className="grid min-h-svh place-items-center bg-background px-page-gutter py-10 sm:py-14">
      <div className="grid w-full max-w-md gap-6">
        <header className="flex items-center justify-between gap-4">
          <Link
            href="/"
            aria-label={t("home")}
            className="inline-flex min-h-11 items-center rounded-md px-2 font-heading text-2xl font-bold tracking-tight text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            ZIKA
          </Link>
          <span className="text-sm font-medium text-foreground-secondary">
            DREAM • TRADE • GROW
          </span>
        </header>

        <section
          aria-labelledby="auth-title"
          className="w-full rounded-2xl border border-border bg-surface p-6 shadow-card sm:p-9"
        >
          <div className="mb-7 grid gap-2">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              {t("authKicker")}
            </p>
            <h1
              id="auth-title"
              className="font-heading text-title font-bold tracking-tight"
            >
              {t(isLogin ? "loginTitle" : "registerTitle")}
            </h1>
            <p className="text-sm leading-relaxed text-foreground-secondary">
              {t(isLogin ? "loginDescription" : "registerDescription")}
            </p>
          </div>
          <LoginForm
            locale={locale}
            mode={mode}
            next={next}
            callbackError={callbackError}
          />
        </section>
      </div>
    </main>
  );
}
