"use client";

import { useActionState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import {
  requestPasswordReset,
  updatePassword,
  type AuthActionState,
} from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel, Input } from "@/components/ui/form";
import type { Locale } from "@/i18n/locales";
import { authErrorMessageKey } from "@/modules/identity/auth-errors";

const initialState: AuthActionState = { code: "idle" };

export function RecoveryForm({
  locale,
  reset = false,
}: {
  locale: Locale;
  reset?: boolean;
}) {
  const t = useTranslations("Auth");
  const [state, action, pending] = useActionState(
    reset ? updatePassword : requestPasswordReset,
    initialState,
  );
  const fieldId = reset ? "password" : "email";
  const fieldErrorKey =
    state.code === "invalid" &&
      state.field === (reset ? "password" : "email")
      ? "invalid"
      : null;
  const errorKey =
    fieldErrorKey || state.code === "password_reset"
      ? null
      : authErrorMessageKey(state.code);

  return (
    <form
      action={action}
      className="grid gap-5"
      noValidate
      aria-busy={pending || undefined}
    >
      <input type="hidden" name="locale" value={locale} />
      <Field>
        <FieldLabel htmlFor={fieldId}>
          {t(reset ? "password" : "email")}
        </FieldLabel>
        <Input
          id={fieldId}
          name={reset ? "password" : "email"}
          type={reset ? "password" : "email"}
          autoComplete={reset ? "new-password" : "email"}
          minLength={reset ? 8 : undefined}
          maxLength={reset ? 72 : undefined}
          required
          {...(!reset
            ? {
                inputMode: "email" as const,
                dir: "ltr" as const,
                defaultValue: state.email ?? "",
              }
            : {})}
          aria-invalid={fieldErrorKey ? true : undefined}
          aria-describedby={fieldErrorKey ? `${fieldId}-error` : undefined}
        />
        {fieldErrorKey ? (
          <FieldError id={`${fieldId}-error`}>{t(fieldErrorKey)}</FieldError>
        ) : null}
      </Field>
      {errorKey ? <FieldError>{t(errorKey)}</FieldError> : null}
      {state.code === "password_reset" ? (
        <p
          role="status"
          aria-live="polite"
          className="text-sm text-success"
        >
          {t("passwordReset")}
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
