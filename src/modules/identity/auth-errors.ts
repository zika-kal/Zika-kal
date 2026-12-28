import {
  isAuthError,
  isAuthRetryableFetchError,
  isAuthSessionMissingError,
  isAuthWeakPasswordError,
} from "@supabase/supabase-js";

export const AUTH_ERROR_MESSAGE_KEYS = {
  invalid: "invalid",
  invalid_email: "invalidEmail",
  invalid_full_name: "invalidFullName",
  password_required: "passwordRequired",
  weak_password: "weakPassword",
  password_mismatch: "passwordMismatch",
  invalid_credentials: "invalidCredentials",
  rate_limited: "rateLimited",
  temporary_failure: "temporaryFailure",
  account_unavailable: "accountUnavailable",
  signup_unavailable: "signupUnavailable",
  invalid_link: "invalidLink",
  session_expired: "sessionExpired",
  reauth_required: "reauthRequired",
  same_password: "samePassword",
  auth_failed: "authFailed",
  check_email: "checkEmail",
  password_reset: "passwordReset",
  password_updated: "passwordUpdated",
  workspace_unavailable: "workspaceUnavailable",
  backend_unavailable: "backendUnavailable",
} as const;

export type AuthErrorCode = keyof typeof AUTH_ERROR_MESSAGE_KEYS;
export type AuthActionCode = AuthErrorCode | "idle";
export type AuthField = "email" | "full_name" | "password" | "confirmPassword";
export type AuthOperation =
  | "login"
  | "signup"
  | "recovery"
  | "password_update"
  | "logout"
  | "callback";

export function authErrorMessageKey(
  code: AuthActionCode,
): (typeof AUTH_ERROR_MESSAGE_KEYS)[AuthErrorCode] | null {
  return code === "idle" ? null : AUTH_ERROR_MESSAGE_KEYS[code];
}

export function mapSupabaseAuthError(
  error: unknown,
  operation: AuthOperation,
): AuthErrorCode {
  if (isAuthRetryableFetchError(error)) {
    return "temporary_failure";
  }

  if (isAuthWeakPasswordError(error)) {
    return "weak_password";
  }

  if (!isAuthError(error)) return "auth_failed";

  const code = error.code ?? "";
  const status = error.status;

  if (
    status === 429 ||
    [
      "over_request_rate_limit",
      "over_email_send_rate_limit",
      "over_sms_send_rate_limit",
    ].includes(code)
  ) {
    return "rate_limited";
  }

  if (status !== undefined && status >= 500) return "temporary_failure";

  if (code === "weak_password") return "weak_password";
  if (code === "email_address_invalid") return "invalid_email";
  if (code === "same_password") return "same_password";

  if (
    operation === "signup" &&
    ["user_already_exists", "email_exists"].includes(code)
  ) {
    return "check_email";
  }
  if (
    operation === "signup" &&
    ["signup_disabled", "email_provider_disabled", "email_address_not_authorized"]
      .includes(code)
  ) {
    return "signup_unavailable";
  }
  if (operation === "signup" && code === "validation_failed") return "invalid";
  if (
    operation === "login" &&
    [
      "invalid_credentials",
      "email_not_confirmed",
      "provider_email_needs_verification",
      "user_banned",
    ].includes(code)
  ) {
    return "invalid_credentials";
  }
  if (operation === "recovery" && code === "user_not_found") {
    return "password_reset";
  }
  if (
    operation === "recovery" &&
    ["email_address_invalid", "email_address_not_authorized"].includes(code)
  ) {
    return code === "email_address_invalid"
      ? "invalid_email"
      : "password_reset";
  }
  if (operation === "password_update" && isAuthSessionMissingError(error)) {
    return "session_expired";
  }
  if (
    operation === "password_update" &&
    ["session_not_found", "session_expired", "refresh_token_not_found",
      "refresh_token_already_used", "bad_jwt"].includes(code)
  ) {
    return "session_expired";
  }
  if (
    operation === "password_update" &&
    ["reauthentication_needed", "reauthentication_not_valid"].includes(code)
  ) {
    return "reauth_required";
  }
  if (
    operation === "callback" &&
    ["otp_expired", "flow_state_expired", "flow_state_not_found",
      "bad_code_verifier", "pkce_code_verifier_not_found"]
      .includes(code)
  ) {
    return "invalid_link";
  }
  if (
    operation === "callback" &&
    ["session_not_found", "session_expired", "refresh_token_not_found",
      "refresh_token_already_used", "bad_jwt"].includes(code)
  ) {
    return "session_expired";
  }

  return "auth_failed";
}
