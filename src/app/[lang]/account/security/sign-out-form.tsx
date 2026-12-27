"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { signOut, type AuthActionState } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/form";
import type { Locale } from "@/i18n/locales";
import { authErrorMessageKey } from "@/modules/identity/auth-errors";

const initialState: AuthActionState = { code: "idle" };

export function SignOutForm({ locale }: { locale: Locale }) {
  const t = useTranslations("Auth");
  const [state, action, pending] = useActionState(signOut, initialState);
  const errorKey = authErrorMessageKey(state.code);

  return (
    <form
      action={action}
      className="grid justify-items-start gap-3"
      aria-busy={pending || undefined}
      onSubmit={(event) => {
        if (pending) event.preventDefault();
      }}
    >
      <input type="hidden" name="locale" value={locale} />
      <FieldError aria-live="assertive">
        {errorKey ? t(errorKey) : null}
      </FieldError>
      <Button
        type="submit"
        variant="outline"
        disabled={pending}
        {...(pending
          ? { isLoading: true as const, loadingLabel: t("signOut") }
          : { isLoading: false as const })}
      >
        {t("signOut")}
      </Button>
    </form>
  );
}
