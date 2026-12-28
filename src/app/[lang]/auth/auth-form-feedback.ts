import type { AuthActionState } from "@/app/actions/auth";
import { authErrorMessageKey } from "@/modules/identity/auth-errors";

export function getAuthFormFeedback(
  state: AuthActionState,
  callbackError?: "auth_failed" | "backend_unavailable" | "generic_error" |
    "invalid_link" | "invalid_session" | "provider_email_needs_verification" |
    "rate_limited" | "temporary_failure" | "session_expired",
  passwordMismatch = false,
) {
  const errorCode = state.code === "idle" ? callbackError : state.code;
  const emailErrorKey =
    state.field === "email" ? authErrorMessageKey(state.code) : null;
  const fullNameErrorKey =
    state.field === "full_name" ? authErrorMessageKey(state.code) : null;
  const passwordErrorKey =
    state.field === "password" ? authErrorMessageKey(state.code) : null;
  const confirmationErrorKey =
    passwordMismatch || state.code === "password_mismatch"
      ? "passwordMismatch"
      : state.field === "confirmPassword"
        ? state.code === "invalid"
          ? "confirmationRequired"
          : authErrorMessageKey(state.code)
        : null;
  const hasFieldError =
    emailErrorKey || fullNameErrorKey || passwordErrorKey ||
    confirmationErrorKey;

  return {
    emailErrorKey,
    fullNameErrorKey,
    passwordErrorKey,
    confirmationErrorKey,
    formErrorKey:
      hasFieldError || state.code === "check_email" || errorCode === "provider_email_needs_verification" || state.code === "provider_email_needs_verification"
        ? null
        : authErrorMessageKey(
            passwordMismatch ? "password_mismatch" : errorCode ?? "idle",
          ),
  };
}
