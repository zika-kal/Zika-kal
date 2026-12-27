export const AUTH_ERROR_MESSAGE_KEYS = {
  invalid: "invalid",
  password_mismatch: "passwordMismatch",
  invalid_credentials: "invalidCredentials",
  email_not_confirmed: "invalidCredentials",
  rate_limited: "rateLimited",
  temporary_failure: "temporaryFailure",
  account_unavailable: "accountUnavailable",
  auth_failed: "authFailed",
  check_email: "checkEmail",
  password_reset: "passwordReset",
  workspace_unavailable: "workspaceUnavailable",
  backend_unavailable: "backendUnavailable",
} as const;

export type AuthErrorCode = keyof typeof AUTH_ERROR_MESSAGE_KEYS;
export type AuthActionCode = AuthErrorCode | "idle";
export type AuthField = "email" | "password" | "confirmPassword";

export function authErrorMessageKey(
  code: AuthActionCode,
): (typeof AUTH_ERROR_MESSAGE_KEYS)[AuthErrorCode] | null {
  return code === "idle" ? null : AUTH_ERROR_MESSAGE_KEYS[code];
}

type AuthOperation = "login" | "signup" | "recovery";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function mapSupabaseAuthError(
  error: unknown,
  operation: AuthOperation,
): AuthErrorCode {
  const details = isRecord(error) ? error : {};
  const code = typeof details.code === "string" ? details.code : "";
  const status = typeof details.status === "number" ? details.status : null;

  if (
    status === 429 ||
    [
      "over_request_rate_limit",
      "over_email_send_rate_limit",
      "over_sms_send_rate_limit",
      "over_mfa_verification_rate_limit",
    ].includes(code)
  ) {
    return "rate_limited";
  }

  if (operation === "signup" && [
    "user_already_exists",
    "email_exists",
  ].includes(code)) {
    return "check_email";
  }

  if (operation === "signup" && [
    "weak_password",
    "email_address_invalid",
    "validation_failed",
  ].includes(code)) {
    return "invalid";
  }

  if (operation === "login" && code === "invalid_credentials") {
    return "invalid_credentials";
  }
  if (operation === "login" && code === "email_not_confirmed") {
    return "email_not_confirmed";
  }
  if (operation === "login" && code === "user_banned") {
    return "account_unavailable";
  }

  if (
    (status !== null && status >= 500) ||
    (error instanceof Error &&
      (error.name === "AuthRetryableFetchError" || error instanceof TypeError))
  ) {
    return "temporary_failure";
  }

  return "auth_failed";
}
