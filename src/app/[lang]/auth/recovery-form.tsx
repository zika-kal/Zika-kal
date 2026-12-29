"use client";

import { useActionState, useEffect, useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import {
  requestPasswordReset,
  updatePassword,
  type AuthActionState,
} from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldLabel,
  Input,
} from "@/components/ui/form";
import type { Locale } from "@/i18n/locales";
import { authErrorMessageKey } from "@/modules/identity/auth-errors";
import { MIN_PASSWORD_LENGTH } from "@/modules/identity/password-policy";

const initialState: AuthActionState = { code: "idle" };

export function RecoveryForm({
  locale,
  reset = false,
}: {
  locale: Locale;
  reset?: boolean;
}) {
  const t = useTranslations("Auth");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [offline, setOffline] = useState(false);

  async function submitAction(
    previousState: AuthActionState,
    submittedData: FormData,
  ): Promise<AuthActionState> {
    const nextState = reset
      ? await updatePassword(previousState, submittedData)
      : await requestPasswordReset(previousState, submittedData);

    if (reset && nextState.code === "password_updated") {
      setPassword("");
      setConfirmPassword("");
    }

    return nextState;
  }

  const [state, action, pending] = useActionState(submitAction, initialState);
  const [email, setEmail] = useState(state.email ?? "");

  useEffect(() => {
    const handleOnline = () => setOffline(false);
    window.addEventListener("online", handleOnline);
    return () => window.removeEventListener("online", handleOnline);
  }, []);

  const emailErrorKey =
    !reset && state.field === "email"
      ? authErrorMessageKey(state.code)
      : null;
  const passwordErrorKey =
    reset && state.field === "password"
      ? authErrorMessageKey(state.code)
      : null;
  const confirmationErrorKey =
    reset && state.field === "confirmPassword"
      ? state.code === "invalid"
        ? "confirmationRequired"
        : authErrorMessageKey(state.code)
      : null;
  const hasFieldError =
    emailErrorKey || passwordErrorKey || confirmationErrorKey;
  const errorKey =
    hasFieldError ||
      state.code === "password_reset" ||
      state.code === "password_updated"
      ? null
      : authErrorMessageKey(state.code);

  return (
    <form
      action={action}
      className="grid gap-5"
      noValidate
      aria-busy={pending || undefined}
      onSubmit={(event) => {
        if (pending || (typeof navigator !== "undefined" && !navigator.onLine)) {
          event.preventDefault();
          if (typeof navigator !== "undefined" && !navigator.onLine) setOffline(true);
        }
      }}
    >
      <input type="hidden" name="locale" value={locale} />
      {!reset ? (
        <Field>
          <FieldLabel htmlFor="recovery-email">{t("email")}</FieldLabel>
          <Input
            id="recovery-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            dir="ltr"
            required
            maxLength={320}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            aria-invalid={emailErrorKey ? true : undefined}
            aria-describedby={
              emailErrorKey ? "recovery-email-error" : undefined
            }
          />
          {emailErrorKey ? (
            <FieldError id="recovery-email-error">
              {t(emailErrorKey)}
            </FieldError>
          ) : null}
        </Field>
      ) : (
        <>
          <Field>
            <FieldLabel htmlFor="reset-password">{t("password")}</FieldLabel>
            <Input
              id="reset-password"
              name="password"
              type="password"
              autoComplete="new-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              aria-invalid={passwordErrorKey ? true : undefined}
              aria-describedby={
                passwordErrorKey ? "reset-password-error" : undefined
              }
            />
            {passwordErrorKey ? (
              <FieldError id="reset-password-error">
                {passwordErrorKey === "weakPassword"
                  ? t("weakPassword", { minLength: MIN_PASSWORD_LENGTH })
                  : t(passwordErrorKey)}
              </FieldError>
            ) : null}
          </Field>
          <Field>
            <FieldLabel htmlFor="reset-confirm-password">
              {t("confirmPassword")}
            </FieldLabel>
            <Input
              id="reset-confirm-password"
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              required
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              aria-invalid={confirmationErrorKey ? true : undefined}
              aria-describedby={
                confirmationErrorKey
                  ? "reset-confirm-password-error"
                  : undefined
              }
            />
            {confirmationErrorKey ? (
              <FieldError id="reset-confirm-password-error">
                {t(confirmationErrorKey)}
              </FieldError>
            ) : null}
          </Field>
        </>
      )}
      {offline || errorKey ? (
        <FieldError role="alert" aria-live="assertive">
          {t(offline ? "offline" : errorKey!)}
        </FieldError>
      ) : null}
      {state.code === "password_reset" ? (
        <p
          role="status"
          aria-live="polite"
          className="text-sm text-success"
        >
          {t("passwordReset")}
        </p>
      ) : null}
      {reset && state.code === "password_updated" ? (
        <p role="status" aria-live="polite" className="text-sm text-success">
          {t("passwordUpdated")}
        </p>
      ) : null}
      <Button
        disabled={pending}
        type="submit"
        {...(pending
          ? {
              isLoading: true as const,
              loadingLabel: t(reset ? "submitPassword" : "submitRecovery"),
            }
          : { isLoading: false as const })}
      >
        {t(reset ? "submitPassword" : "submitRecovery")}
      </Button>
      <Link
        className="text-sm font-medium text-foreground underline underline-offset-4"
        href={`/${locale}/login`}
      >
        {t("submitLogin")}
      </Link>
    </form>
  );
}
