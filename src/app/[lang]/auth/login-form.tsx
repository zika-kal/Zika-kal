"use client";

import { useActionState, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  signIn,
  signUp,
  type AuthActionState,
} from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  Input,
} from "@/components/ui/form";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/locales";
import { authErrorMessageKey } from "@/modules/identity/auth-errors";
import { prepareRegistrationFormData } from "./registration-form-data";

const initialState: AuthActionState = { code: "idle" };

function PasswordField({
  id,
  name,
  label,
  autoComplete,
  showPasswordLabel,
  hidePasswordLabel,
  hint,
  invalid,
  error,
  onChange,
}: {
  id: string;
  name: string;
  label: string;
  autoComplete: string;
  showPasswordLabel: string;
  hidePasswordLabel: string;
  hint?: string;
  invalid?: boolean;
  error?: string;
  onChange?: () => void;
}) {
  const [visible, setVisible] = useState(false);

  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <div className="relative">
        <Input
          id={id}
          name={name}
          type={visible ? "text" : "password"}
          autoComplete={autoComplete}
          minLength={8}
          maxLength={72}
          required
          aria-invalid={invalid || undefined}
          aria-describedby={[
            hint ? `${id}-hint` : undefined,
            error ? `${id}-error` : undefined,
          ].filter(Boolean).join(" ") || undefined}
          className="pe-12"
          onChange={onChange}
        />
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={visible ? hidePasswordLabel : showPasswordLabel}
          aria-pressed={visible}
          aria-controls={id}
          onClick={() => setVisible((current) => !current)}
          className="absolute end-1 top-1/2 size-10 -translate-y-1/2"
        >
          {visible ? (
            <EyeOff aria-hidden="true" focusable="false" />
          ) : (
            <Eye aria-hidden="true" focusable="false" />
          )}
        </Button>
      </div>
      {hint ? (
        <FieldDescription id={`${id}-hint`}>{hint}</FieldDescription>
      ) : null}
      {error ? <FieldError id={`${id}-error`}>{error}</FieldError> : null}
    </Field>
  );
}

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
  const [passwordMismatch, setPasswordMismatch] = useState(false);

  async function registerAction(
    previousState: AuthActionState,
    submittedData: FormData,
  ): Promise<AuthActionState> {
    const prepared = prepareRegistrationFormData(submittedData);
    if (!prepared.ok) {
      setPasswordMismatch(true);
      const email = submittedData.get("email");
      return {
        ...previousState,
        ...(typeof email === "string" ? { email } : {}),
        field: "confirmPassword",
      };
    }

    setPasswordMismatch(false);
    return signUp(previousState, prepared.formData);
  }

  const [state, action, pending] = useActionState(
    mode === "login" ? signIn : registerAction,
    initialState,
  );

  const errorCode = state.code === "idle" ? callbackError : state.code;
  const errorKey = authErrorMessageKey(
    passwordMismatch ? "password_mismatch" : errorCode ?? "idle",
  );
  const isRegister = mode === "register";
  const idPrefix = isRegister ? "register" : "login";
  const emailError =
    state.code === "invalid" && state.field === "email"
      ? t("invalid")
      : undefined;
  const passwordError =
    state.code === "invalid" && state.field === "password"
      ? t("invalid")
      : undefined;
  const confirmationError =
    passwordMismatch || state.code === "password_mismatch"
      ? t("passwordMismatch")
      : undefined;

  return (
    <form
      action={action}
      className="grid gap-5"
      noValidate
      aria-busy={pending || undefined}
      onSubmit={(event) => {
        if (pending) event.preventDefault();
      }}
    >
      <input type="hidden" name="locale" value={locale} />
      {next ? <input type="hidden" name="next" value={next} /> : null}
      <Field>
        <FieldLabel htmlFor={`${idPrefix}-email`}>{t("email")}</FieldLabel>
        <Input
          id={`${idPrefix}-email`}
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          dir="ltr"
          required
          defaultValue={state.email ?? ""}
          aria-invalid={emailError ? true : undefined}
          aria-describedby={emailError ? `${idPrefix}-email-error` : undefined}
        />
        {emailError ? (
          <FieldError id={`${idPrefix}-email-error`}>{emailError}</FieldError>
        ) : null}
      </Field>
      <PasswordField
        id={`${idPrefix}-password`}
        name="password"
        label={t("password")}
        autoComplete={isRegister ? "new-password" : "current-password"}
        showPasswordLabel={t("showPassword")}
        hidePasswordLabel={t("hidePassword")}
        hint={isRegister ? t("passwordHint") : undefined}
        invalid={Boolean(passwordError)}
        error={passwordError}
      />
      {isRegister ? (
        <PasswordField
          id="register-confirm-password"
          name="confirmPassword"
          label={t("confirmPassword")}
          autoComplete="new-password"
          showPasswordLabel={t("showPassword")}
          hidePasswordLabel={t("hidePassword")}
          invalid={Boolean(confirmationError)}
          error={confirmationError}
          onChange={() => setPasswordMismatch(false)}
        />
      ) : null}
      {errorKey ? (
        <FieldError aria-live="assertive">{t(errorKey)}</FieldError>
      ) : null}
      {state.code === "check_email" ? (
        <p
          role="status"
          aria-live="polite"
          className="rounded-lg border border-success/30 bg-success-surface px-4 py-3 text-sm text-success"
        >
          {t("checkEmail")}
        </p>
      ) : null}
      <Button
        type="submit"
        disabled={pending}
        className="min-h-11 w-full"
        {...(pending
          ? {
              isLoading: true as const,
              loadingLabel: t(mode === "login" ? "submitLogin" : "submitRegister"),
            }
          : { isLoading: false as const })}
      >
        {t(mode === "login" ? "submitLogin" : "submitRegister")}
      </Button>
      <div className="grid gap-4 border-t border-border pt-5 text-sm">
        {mode === "login" ? (
          <Link
            className="min-h-10 justify-self-start rounded-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            href="/forgot-password"
          >
            {t("forgotPassword")}
          </Link>
        ) : null}
        <p className="text-foreground-secondary">
          {t(mode === "login" ? "registerPrompt" : "loginPrompt")}{" "}
          <Link
            className="inline-flex min-h-10 items-center rounded-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            href={isRegister ? "/login" : "/register"}
          >
            {t(mode === "login" ? "submitRegister" : "submitLogin")}
          </Link>
        </p>
      </div>
    </form>
  );
}
