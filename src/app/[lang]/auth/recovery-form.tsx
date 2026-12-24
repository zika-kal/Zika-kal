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
  const errorKey =
    state.code === "invalid"
      ? "invalid"
      : state.code === "auth_failed"
        ? "authFailed"
        : state.code === "check_email"
          ? "checkEmail"
          : state.code === "backend_unavailable"
            ? "backendUnavailable"
            : null;

  return (
    <form action={action} className="grid gap-5" noValidate>
      <input type="hidden" name="locale" value={locale} />
      <Field>
        <FieldLabel htmlFor={reset ? "password" : "email"}>
          {t(reset ? "password" : "email")}
        </FieldLabel>
        <Input
          id={reset ? "password" : "email"}
          name={reset ? "password" : "email"}
          type={reset ? "password" : "email"}
          autoComplete={reset ? "new-password" : "email"}
          minLength={reset ? 8 : undefined}
          maxLength={reset ? 72 : undefined}
          required
        />
      </Field>
      {errorKey ? <FieldError>{t(errorKey)}</FieldError> : null}
      <Button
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
