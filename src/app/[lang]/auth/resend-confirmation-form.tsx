"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { resendConfirmation, type AuthActionState } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/form";
import type { Locale } from "@/i18n/locales";
import { authErrorMessageKey } from "@/modules/identity/auth-errors";

const initialState: AuthActionState = { code: "idle" };

export function ResendConfirmationForm({ locale, email }: { locale: Locale; email: string }) {
  const t = useTranslations("Auth");
  const [state, action, pending] = useActionState(resendConfirmation, initialState);
  const errorKey = authErrorMessageKey(state.code);

  return (
    <form action={action} className="grid justify-items-start gap-2" aria-busy={pending || undefined}>
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="email" value={email} />
      {state.code === "check_email" ? (
        <p role="status" aria-live="polite" className="text-sm text-success">{t("checkEmail")}</p>
      ) : errorKey && state.code !== "idle" ? (
        <FieldError role="alert" aria-live="assertive">{t(errorKey)}</FieldError>
      ) : null}
      <Button type="submit" variant="link" disabled={pending} className="h-auto min-h-10 px-0">
        {t("resendConfirmation")}
      </Button>
    </form>
  );
}
