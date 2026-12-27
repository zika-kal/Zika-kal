import type { AuthActionState } from "@/app/actions/auth";
import { authErrorMessageKey } from "@/modules/identity/auth-errors";

export function getAuthFormFeedback(
  state: AuthActionState,
  callbackError?: "auth_failed" | "backend_unavailable",
  passwordMismatch = false,
) {
  const errorCode = state.code === "idle" ? callbackError : state.code;
  const emailErrorKey =
    state.code === "invalid" && state.field === "email" ? "invalid" : null;
  const passwordErrorKey =
    state.code === "invalid" && state.field === "password" ? "invalid" : null;
  const confirmationErrorKey =
    passwordMismatch || state.code === "password_mismatch"
      ? "passwordMismatch"
      : state.code === "invalid" && state.field === "confirmPassword"
        ? "invalid"
        : null;
  const hasFieldError =
    emailErrorKey || passwordErrorKey || confirmationErrorKey;

  return {
    emailErrorKey,
    passwordErrorKey,
    confirmationErrorKey,
    formErrorKey:
      hasFieldError || state.code === "check_email"
        ? null
        : authErrorMessageKey(
            passwordMismatch ? "password_mismatch" : errorCode ?? "idle",
          ),
  };
}
