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
  email_not_confirmed: "emailNotConfirmed",
  provider_email_needs_verification: "providerEmailNeedsVerification",
  rate_limited: "rateLimited",
  email_rate_limited: "emailRateLimited",
  captcha_failed: "captchaFailed",
  validation_failed: "validationFailed",
  insufficient_aal: "insufficientAal",
  temporary_failure: "temporaryFailure",
  account_unavailable: "accountUnavailable",
  signup_unavailable: "signupUnavailable",
  invalid_link: "invalidLink",
  session_expired: "sessionExpired",
  invalid_session: "invalidSession",
  reauthentication_needed: "reauthenticationNeeded",
  reauthentication_not_valid: "reauthenticationNotValid",
  same_password: "samePassword",
  mfa_verification_failed: "mfaVerificationFailed",
  mfa_challenge_expired: "mfaChallengeExpired",
  mfa_verification_rejected: "mfaVerificationRejected",
  auth_failed: "genericError",
  generic_error: "genericError",
  offline: "offline",
  check_email: "checkEmail",
  password_reset: "passwordReset",
  password_updated: "passwordUpdated",
  workspace_unavailable: "workspaceUnavailable",
  backend_unavailable: "genericError",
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
  | "callback"
  | "resend";

export function authErrorMessageKey(
  code: AuthActionCode,
): (typeof AUTH_ERROR_MESSAGE_KEYS)[AuthErrorCode] | null {
  return code === "idle" ? null : AUTH_ERROR_MESSAGE_KEYS[code];
}

const RATE_LIMIT_CODES = [
  "over_request_rate_limit",
  "over_email_send_rate_limit",
  "over_sms_send_rate_limit",
] as const;

const SESSION_EXPIRED_CODES = [
  "session_expired",
  "session_not_found",
  "refresh_token_not_found",
  "refresh_token_already_used",
] as const;

const INVALID_SESSION_CODES = ["bad_jwt", "no_authorization"] as const;

const INVALID_LINK_CODES = [
  "otp_expired",
  "flow_state_expired",
  "flow_state_not_found",
  "bad_code_verifier",
  "pkce_code_verifier_not_found",
] as const;

export function mapSupabaseAuthError(
  error: unknown,
  operation: AuthOperation,
): AuthErrorCode {
  if (isAuthRetryableFetchError(error)) return "temporary_failure";
  if (isAuthWeakPasswordError(error)) return "weak_password";
  if (!isAuthError(error)) {
    return operation === "logout" ? "auth_failed" : "generic_error";
  }

  const code = error.code ?? "";
  const status = error.status;

  if (code === "over_email_send_rate_limit") return "email_rate_limited";
  if (status === 429 || RATE_LIMIT_CODES.includes(code as typeof RATE_LIMIT_CODES[number])) {
    return "rate_limited";
  }
  if (status !== undefined && status >= 500) return "temporary_failure";

  if (code === "offline") return "offline";
  if (code === "captcha_failed") return "captcha_failed";
  if (code === "provider_email_needs_verification") return "provider_email_needs_verification";
  if (code === "validation_failed") return "validation_failed";
  if (code === "insufficient_aal") return "insufficient_aal";
  if (code === "mfa_verification_failed") return "mfa_verification_failed";
  if (code === "mfa_challenge_expired") return "mfa_challenge_expired";
  if (code === "mfa_verification_rejected") return "mfa_verification_rejected";

  if (SESSION_EXPIRED_CODES.includes(code as typeof SESSION_EXPIRED_CODES[number]) ||
      (operation === "password_update" && isAuthSessionMissingError(error))) {
    return "session_expired";
  }
  if (INVALID_SESSION_CODES.includes(code as typeof INVALID_SESSION_CODES[number])) {
    return "invalid_session";
  }
  if (INVALID_LINK_CODES.includes(code as typeof INVALID_LINK_CODES[number])) {
    return "invalid_link";
  }
  if (code === "reauthentication_needed") return "reauthentication_needed";
  if (code === "reauthentication_not_valid") return "reauthentication_not_valid";
  if (code === "same_password") return "same_password";
  if (code === "weak_password") return "weak_password";
  if (code === "email_address_invalid") return "invalid_email";

  if (operation === "signup" || operation === "resend") {
    if (["user_already_exists", "email_exists"].includes(code)) return "check_email";
    if (operation === "resend" && code === "user_not_found") return "check_email";
    if (["signup_disabled", "email_provider_disabled"].includes(code)) {
      return "signup_unavailable";
    }
    if (code === "email_address_not_authorized") return "generic_error";
  }

  if (operation === "login") {
    if (["invalid_credentials", "invalid_login_credentials", "user_not_found", "user_banned"].includes(code)) {
      // GoTrue checks IsBanned before password verification; keep this response
      // indistinguishable from invalid credentials to prevent account enumeration.
      return "invalid_credentials";
    }
    if (code === "email_not_confirmed") return "email_not_confirmed";
  }

  if (operation === "recovery") {
    if (code === "user_not_found") return "password_reset";
    if (code === "email_address_not_authorized") return "generic_error";
  }

  if (operation === "logout") return "auth_failed";
  return "generic_error";
}

/**
 * Log only the allowlisted diagnostic fields. Never pass provider messages,
 * email addresses, passwords, tokens, request bodies, or exception objects.
 */
export function logAuthFailure(
  error: unknown,
  operation: AuthOperation,
  route: string,
): void {
  const providerCode = isAuthError(error) ? error.code ?? "" : "";
  const safeCode = /^[a-z0-9_]{1,64}$/i.test(providerCode)
    ? providerCode
    : "GENERIC_ERROR";
  const status = isAuthError(error) && Number.isInteger(error.status)
    ? error.status
    : null;
  const safeRoute = /^[a-z0-9/_-]{1,80}$/i.test(route) ? route : "auth";
  // Operation is intentionally encoded in the route label so the log schema
  // remains limited to code, status, route, and time.
  console.warn("zika_auth_failure", {
    code: safeCode,
    status,
    route: safeRoute || operation,
    time: new Date().toISOString(),
  });
}
