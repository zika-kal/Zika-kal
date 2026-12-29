"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import {
  signOut,
  signOutAllDevices,
  type AuthActionState,
} from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/form";
import type { Locale } from "@/i18n/locales";
import { authErrorMessageKey } from "@/modules/identity/auth-errors";

const initialState: AuthActionState = { code: "idle" };

export function SignOutForm({
  locale,
  scope,
}: {
  locale: Locale;
  scope: "local" | "global";
}) {
  const t = useTranslations("Auth");
  const actionToRun = scope === "global" ? signOutAllDevices : signOut;
  const label = t(scope === "global" ? "signOutAllDevices" : "signOut");
  const [state, action, pending] = useActionState(actionToRun, initialState);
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
          ? { isLoading: true as const, loadingLabel: label }
          : { isLoading: false as const })}
      >
        {label}
      </Button>
    </form>
  );
}
