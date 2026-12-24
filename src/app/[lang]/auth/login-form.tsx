"use client";

import { useActionState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { signIn, signUp, type AuthActionState } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel, Input } from "@/components/ui/form";
import type { Locale } from "@/i18n/locales";

const initialState: AuthActionState = { code: "idle" };

export function LoginForm({
  locale,
  mode,
  next,
  callbackError,
}: {
  locale: Locale;
  mode: "login" | "register";
  next?: string;
  callbackError?: "auth_failed" | "backend_unavailable";
}) {
  const t = useTranslations("Auth");
  const [state, action, pending] = useActionState(
    mode === "login" ? signIn : signUp,
    initialState,
  );

  const errorCode = state.code === "idle" ? callbackError : state.code;
  const errorKey =
    errorCode === "invalid"
      ? "invalid"
      : errorCode === "auth_failed"
        ? "authFailed"
        : errorCode === "check_email"
          ? "checkEmail"
          : errorCode === "backend_unavailable"
            ? "backendUnavailable"
            : null;

  return (
    <form action={action} className="grid gap-5" noValidate>
      <input type="hidden" name="locale" value={locale} />
      {next ? <input type="hidden" name="next" value={next} /> : null}
      <Field>
        <FieldLabel htmlFor="email">{t("email")}</FieldLabel>
        <Input id="email" name="email" type="email" autoComplete="email" required />
      </Field>
      <Field>
        <FieldLabel htmlFor="password">{t("password")}</FieldLabel>
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete={mode === "login" ? "current-password" : "new-password"}
          minLength={8}
          maxLength={72}
          required
        />
      </Field>
      {errorKey ? <FieldError>{t(errorKey)}</FieldError> : null}
      <Button
        type="submit"
        {...(pending
          ? {
              isLoading: true as const,
              loadingLabel: t(mode === "login" ? "submitLogin" : "submitRegister"),
            }
          : { isLoading: false as const })}
      >
        {t(mode === "login" ? "submitLogin" : "submitRegister")}
      </Button>
      <div className="grid gap-3 text-sm">
        {mode === "login" ? (
          <Link
            className="text-foreground underline underline-offset-4"
            href={`/${locale}/forgot-password`}
          >
            {t("forgotPassword")}
          </Link>
        ) : null}
        <p className="text-foreground-secondary">
          {t(mode === "login" ? "registerPrompt" : "loginPrompt")}{" "}
          <Link
            className="font-medium text-foreground underline underline-offset-4"
            href={`/${locale}/${mode === "login" ? "register" : "login"}`}
          >
            {t(mode === "login" ? "submitRegister" : "submitLogin")}
          </Link>
        </p>
      </div>
    </form>
  );
}
