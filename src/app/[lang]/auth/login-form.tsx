"use client";

import { useActionState, useEffect, useState } from "react";
import { Check, Eye, EyeOff } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  signIn,
  signUp,
  resendConfirmation,
  type AuthActionState,
} from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldLabel,
  Input,
} from "@/components/ui/form";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/locales";
import { getAuthFormFeedback } from "./auth-form-feedback";
import { prepareRegistrationFormData } from "./registration-form-data";
import { getPasswordRequirements, MIN_PASSWORD_LENGTH } from "@/modules/identity/password-policy";
import { authErrorMessageKey } from "@/modules/identity/auth-errors";

const initialState: AuthActionState = { code: "idle" };

function PasswordField({
  id,
  name,
  label,
  autoComplete,
  showPasswordLabel,
  hidePasswordLabel,
  invalid,
  error,
  onInputChange,
  value,
  onValueChange,
}: {
  id: string;
  name: string;
  label: string;
  autoComplete: string;
  showPasswordLabel: string;
  hidePasswordLabel: string;
  invalid?: boolean;
  error?: string;
  onInputChange?: () => void;
  value: string;
  onValueChange: (value: string) => void;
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
          value={value}
          onChange={(event) => {
            onValueChange(event.target.value);
            onInputChange?.();
          }}
          required
          aria-invalid={invalid || undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className="pe-12"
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
      {error ? <FieldError id={`${id}-error`}>{error}</FieldError> : null}
    </Field>
  );
}


function PasswordStrengthFeedback({
  password,
  labels,
}: {
  password: string;
  labels: Record<string, string>;
}) {
  const requirements = getPasswordRequirements(password);
  const passed = Object.values(requirements).filter(Boolean).length;
  const strength = passed <= 1 ? "weak" : passed <= 3 ? "fair" : passed === 4 ? "good" : "strong";
  const strengthLabel = labels[strength];
  const strengthColor = {
    weak: "bg-destructive text-destructive",
    fair: "bg-amber-500 text-amber-600 dark:text-amber-400",
    good: "bg-orange-500 text-orange-600 dark:text-orange-400",
    strong: "bg-emerald-600 text-emerald-600 dark:text-emerald-400",
  }[strength];
  const items = [
    ["minLength", labels.minLength, requirements.minLength],
    ["lowercase", labels.lowercase, requirements.lowercase],
    ["uppercase", labels.uppercase, requirements.uppercase],
    ["number", labels.number, requirements.number],
    ["special", labels.special, requirements.special],
  ] as const;

  return (
    <section
      aria-label={labels.requirements}
      aria-live="polite"
      className="grid gap-1.5"
    >
      <div className="flex items-center justify-between gap-2 text-sm">
        <span className="font-medium text-foreground-secondary">{labels.strength}</span>
        <span className={`font-semibold ${strengthColor.split(" ").slice(1).join(" ")}`} data-password-strength={strength}>
          {strengthLabel}
        </span>
      </div>
      <div
        className="grid grid-cols-4 gap-1"
        role="img"
        aria-label={`${labels.strength}: ${strengthLabel}`}
      >
        {[1, 2, 3, 4].map((segment) => (
          <span
            key={segment}
            aria-hidden="true"
            className={`h-1 rounded-full ${segment <= Math.ceil(passed / 5 * 4) ? strengthColor.split(" ")[0] : "bg-muted"}`}
          />
        ))}
      </div>
      <p className="text-xs font-medium text-foreground-secondary">
        {labels.requirements}
      </p>
      <ul className="grid grid-cols-1 gap-y-1 text-sm">
        {items.map(([key, label, met]) => (
          <li key={key} className="flex min-w-0 items-center gap-2">
            <Check
              aria-hidden="true"
              className={`size-4 shrink-0 ${met ? "text-emerald-600 dark:text-emerald-400" : "text-muted-foreground"}`}
            />
            <span className={met ? "font-medium text-emerald-600 dark:text-emerald-400" : "text-foreground-secondary"}>
              {label}
            </span>
          </li>
        ))}
      </ul>
    </section>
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
  callbackError?: "auth_failed" | "backend_unavailable" | "generic_error" |
    "invalid_link" | "invalid_session" | "provider_email_needs_verification" |
    "rate_limited" | "temporary_failure" | "session_expired";
}) {
  const t = useTranslations("Auth");
  const [passwordMismatch, setPasswordMismatch] = useState(false);
  const [password, setPassword] = useState("");
  const [passwordErrorDismissed, setPasswordErrorDismissed] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState("");
  const [offline, setOffline] = useState(false);

  async function registerAction(
    previousState: AuthActionState,
    submittedData: FormData,
  ): Promise<AuthActionState> {
    const prepared = prepareRegistrationFormData(submittedData);
    if (!prepared.ok) {
      setPasswordMismatch(true);
      const email = submittedData.get("email");
      const fullName = submittedData.get("full_name");
      return {
        ...previousState,
        code: "idle",
        ...(typeof email === "string" ? { email } : {}),
        ...(typeof fullName === "string" ? { fullName } : {}),
      };
    }

    setPasswordMismatch(false);
    return signUp(previousState, prepared.formData);
  }

  const [resendState, resendAction, resendPending] = useActionState(
    resendConfirmation,
    initialState,
  );
  const [state, action, pending] = useActionState(
    mode === "login" ? signIn : registerAction,
    initialState,
  );
  const [email, setEmail] = useState(state.email ?? "");
  const [fullName, setFullName] = useState(state.fullName ?? "");

  useEffect(() => {
    const handleOnline = () => setOffline(false);
    window.addEventListener("online", handleOnline);
    return () => window.removeEventListener("online", handleOnline);
  }, []);

  useEffect(() => {
    if (state.code === "check_email") {
      setPassword("");
      setConfirmPassword("");
      return;
    }
    if (mode === "login" && state.code !== "idle") {
      setPassword("");
    }
  }, [mode, state]);

  const isRegister = mode === "register";
  const idPrefix = isRegister ? "register" : "login";
  const feedback = getAuthFormFeedback(state, callbackError, passwordMismatch);
  const emailError =
    feedback.emailErrorKey ? t(feedback.emailErrorKey) : undefined;
  const fullNameError =
    feedback.fullNameErrorKey ? t(feedback.fullNameErrorKey) : undefined;
  const passwordError = !passwordErrorDismissed && feedback.passwordErrorKey
    ? feedback.passwordErrorKey === "weakPassword"
      ? t("weakPassword", { minLength: MIN_PASSWORD_LENGTH })
      : t(feedback.passwordErrorKey)
    : undefined;
  const resendErrorKey = resendState.code !== "idle" && resendState.code !== "check_email"
    ? authErrorMessageKey(resendState.code)
    : null;
  const confirmationError =
    feedback.confirmationErrorKey
      ? t(feedback.confirmationErrorKey)
      : undefined;

  return (
    <form
      action={action}
      className="grid gap-5"
      noValidate
      aria-busy={pending || undefined}
      onSubmit={(event) => {
        setPasswordErrorDismissed(false);
        if (pending || (typeof navigator !== "undefined" && !navigator.onLine)) {
          event.preventDefault();
          if (typeof navigator !== "undefined" && !navigator.onLine) setOffline(true);
        }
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
          maxLength={320}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          aria-invalid={emailError ? true : undefined}
          aria-describedby={emailError ? `${idPrefix}-email-error` : undefined}
        />
        {emailError ? (
          <FieldError id={`${idPrefix}-email-error`}>{emailError}</FieldError>
        ) : null}
      </Field>
      {isRegister ? (
        <Field>
          <FieldLabel htmlFor="register-full-name">{t("fullName")}</FieldLabel>
          <Input
            id="register-full-name"
            name="full_name"
            type="text"
            autoComplete="name"
            maxLength={200}
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            aria-invalid={fullNameError ? true : undefined}
            aria-describedby={
              fullNameError ? "register-full-name-error" : undefined
            }
          />
          {fullNameError ? (
            <FieldError id="register-full-name-error">
              {fullNameError}
            </FieldError>
          ) : null}
        </Field>
      ) : null}
      <PasswordField
        id={`${idPrefix}-password`}
        name="password"
        label={t("password")}
        autoComplete={isRegister ? "new-password" : "current-password"}
        showPasswordLabel={t("showPassword")}
        hidePasswordLabel={t("hidePassword")}
        invalid={Boolean(passwordError)}
        error={passwordError}
        value={password}
        onValueChange={setPassword}
        onInputChange={() => {
          setPasswordMismatch(false);
          setPasswordErrorDismissed(true);
        }}
      />
      {isRegister && password.length > 0 ? (
        <PasswordStrengthFeedback
          password={password}
          labels={{
            strength: t("passwordStrength"),
            weak: t("strengthWeak"),
            fair: t("strengthFair"),
            good: t("strengthGood"),
            strong: t("strengthStrong"),
            requirements: t("passwordRequirements"),
            minLength: t("requirementMinLength", { minLength: MIN_PASSWORD_LENGTH }),
            lowercase: t("requirementLowercase"),
            uppercase: t("requirementUppercase"),
            number: t("requirementNumber"),
            special: t("requirementSpecial"),
          }}
        />
      ) : null}
      {isRegister ? (
        <>
          <PasswordField
            id="register-confirm-password"
          name="confirmPassword"
          label={t("confirmPassword")}
          autoComplete="new-password"
          showPasswordLabel={t("showPassword")}
          hidePasswordLabel={t("hidePassword")}
          invalid={Boolean(confirmationError)}
          error={confirmationError}
          value={confirmPassword}
          onValueChange={setConfirmPassword}
            onInputChange={() => setPasswordMismatch(false)}
          />
          {confirmPassword.length > 0 && !confirmationError ? (
            <p
              className={`text-xs ${password === confirmPassword ? "text-success" : "text-destructive"}`}
              role={password === confirmPassword ? "status" : "alert"}
              aria-live="polite"
            >
              {password === confirmPassword ? t("passwordsMatch") : t("passwordMismatch")}
            </p>
          ) : null}
        </>
      ) : null}
      {offline || feedback.formErrorKey ? (
        <FieldError role="alert" aria-live="assertive">
          {t(offline ? "offline" : feedback.formErrorKey!)}
        </FieldError>
      ) : null}
      {resendErrorKey ? (
        <FieldError role="alert" aria-live="assertive">
          {t(resendErrorKey)}
        </FieldError>
      ) : null}
      {resendState.code === "check_email" ? (
        <p role="status" aria-live="polite" className="text-sm text-success">
          {t("checkEmail")}
        </p>
      ) : null}
      {state.code === "provider_email_needs_verification" ||
      callbackError === "provider_email_needs_verification" ? (
        <p role="status" aria-live="polite" className="text-sm text-success">
          {t("providerEmailNeedsVerification")}
        </p>
      ) : null}
      {state.code === "email_not_confirmed" ? (
        <Button
          type="submit"
          formAction={resendAction}
          disabled={resendPending || pending}
          variant="outline"
        >
          {t("resendConfirmation")}
        </Button>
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
