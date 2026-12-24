"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { signOut, type AuthActionState } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/form";
import type { Locale } from "@/i18n/locales";

const initialState: AuthActionState = { code: "idle" };

export function SignOutForm({ locale }: { locale: Locale }) {
  const t = useTranslations("Auth");
  const [state, action, pending] = useActionState(signOut, initialState);
  const errorKey =
    state.code === "backend_unavailable"
      ? "backendUnavailable"
      : state.code === "auth_failed"
        ? "authFailed"
        : null;

  return (
    <form action={action} className="grid justify-items-start gap-3">
      <input type="hidden" name="locale" value={locale} />
      <FieldError>{errorKey ? t(errorKey) : null}</FieldError>
      <Button
        type="submit"
        variant="outline"
        {...(pending
          ? { isLoading: true as const, loadingLabel: t("signOut") }
          : { isLoading: false as const })}
      >
        {t("signOut")}
      </Button>
    </form>
  );
}
