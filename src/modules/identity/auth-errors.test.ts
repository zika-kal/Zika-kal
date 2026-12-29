import {
  AuthApiError,
  AuthRetryableFetchError,
  AuthSessionMissingError,
  AuthWeakPasswordError,
} from "@supabase/supabase-js";
import { describe, expect, it, vi } from "vitest";
import { logAuthFailure, mapSupabaseAuthError } from "./auth-errors";

function apiError(code: string, status = 400) {
  return new AuthApiError("private provider detail", status, code);
}

describe("Supabase authentication error mapping", () => {
  it("maps missing users and invalid credentials to the same sign-in message", () => {
    for (const code of ["invalid_credentials", "invalid_login_credentials", "user_not_found", "user_banned"]) {
      expect(mapSupabaseAuthError(apiError(code), "login")).toBe("invalid_credentials");
    }
  });

  it("keeps confirmed-email states distinct but hides banned-account status before password verification", () => {
    expect(mapSupabaseAuthError(apiError("email_not_confirmed"), "login"))
      .toBe("email_not_confirmed");
    expect(mapSupabaseAuthError(apiError("provider_email_needs_verification"), "callback"))
      .toBe("provider_email_needs_verification");
    expect(mapSupabaseAuthError(apiError("user_banned"), "login"))
      .toBe("invalid_credentials");
    expect(mapSupabaseAuthError(apiError("invalid_login_credentials"), "login"))
      .toBe("invalid_credentials");
  });

  it("maps rate limits, captcha, validation, and assurance requirements", () => {
    expect(mapSupabaseAuthError(apiError("over_request_rate_limit", 429), "login"))
      .toBe("rate_limited");
    expect(mapSupabaseAuthError(apiError("over_email_send_rate_limit", 429), "recovery"))
      .toBe("rate_limited");
    expect(mapSupabaseAuthError(apiError("over_email_send_rate_limit", 429), "signup"))
      .toBe("rate_limited");
    expect(mapSupabaseAuthError(apiError("captcha_failed"), "signup")).toBe("captcha_failed");
    expect(mapSupabaseAuthError(apiError("validation_failed"), "login"))
      .toBe("validation_failed");
    expect(mapSupabaseAuthError(apiError("insufficient_aal"), "login"))
      .toBe("insufficient_aal");
  });

  it("maps signup anti-enumeration and configuration failures safely", () => {
    for (const code of ["user_already_exists", "email_exists"]) {
      expect(mapSupabaseAuthError(apiError(code), "signup")).toBe("check_email");
    }
    expect(mapSupabaseAuthError(apiError("user_not_found"), "resend")).toBe("check_email");
    for (const code of ["signup_disabled", "email_provider_disabled"]) {
      expect(mapSupabaseAuthError(apiError(code), "signup")).toBe("signup_unavailable");
    }
    expect(mapSupabaseAuthError(apiError("email_address_not_authorized"), "signup"))
      .toBe("generic_error");
    expect(mapSupabaseAuthError(apiError("email_address_invalid"), "signup"))
      .toBe("invalid_email");
    expect(mapSupabaseAuthError(apiError("weak_password"), "signup")).toBe("weak_password");
  });

  it("maps password recovery without revealing whether an account exists", () => {
    expect(mapSupabaseAuthError(apiError("user_not_found"), "recovery")).toBe("password_reset");
    expect(mapSupabaseAuthError(apiError("email_address_not_authorized"), "recovery"))
      .toBe("generic_error");
    expect(mapSupabaseAuthError(apiError("email_address_invalid"), "recovery"))
      .toBe("invalid_email");
  });

  it("maps expired links, expired sessions, invalid sessions, and reauthentication", () => {
    for (const code of ["otp_expired", "flow_state_expired", "flow_state_not_found"]) {
      expect(mapSupabaseAuthError(apiError(code), "callback")).toBe("invalid_link");
    }
    for (const code of ["session_expired", "session_not_found", "refresh_token_not_found",
      "refresh_token_already_used"]) {
      expect(mapSupabaseAuthError(apiError(code), "callback")).toBe("session_expired");
    }
    expect(mapSupabaseAuthError(apiError("bad_jwt"), "callback")).toBe("invalid_session");
    expect(mapSupabaseAuthError(apiError("no_authorization"), "callback")).toBe("invalid_session");
    expect(mapSupabaseAuthError(apiError("reauthentication_needed"), "password_update"))
      .toBe("reauthentication_needed");
    expect(mapSupabaseAuthError(apiError("reauthentication_not_valid"), "password_update"))
      .toBe("reauthentication_not_valid");
    expect(mapSupabaseAuthError(apiError("same_password"), "password_update"))
      .toBe("same_password");
    expect(mapSupabaseAuthError(new AuthSessionMissingError(), "password_update"))
      .toBe("session_expired");
  });

  it("maps MFA outcomes without pretending to enable an MFA flow", () => {
    expect(mapSupabaseAuthError(apiError("mfa_verification_failed"), "login"))
      .toBe("mfa_verification_failed");
    expect(mapSupabaseAuthError(apiError("mfa_challenge_expired"), "login"))
      .toBe("mfa_challenge_expired");
    expect(mapSupabaseAuthError(apiError("mfa_verification_rejected"), "login"))
      .toBe("mfa_verification_rejected");
  });

  it("logs only sanitized diagnostic fields", () => {
    const warning = vi.spyOn(console, "warn").mockImplementation(() => {});
    logAuthFailure(apiError("email_address_not_authorized", 400), "signup", "auth/signup");
    const payload = warning.mock.calls[0]?.[1] as Record<string, unknown>;
    expect(payload).toMatchObject({
      code: "email_address_not_authorized",
      status: 400,
      route: "auth/signup",
    });
    expect(payload).toHaveProperty("time");
    expect(JSON.stringify(payload)).not.toContain("private provider detail");
    warning.mockRestore();
  });

  it("maps explicit offline status to the offline message", () => {
    expect(mapSupabaseAuthError(apiError("offline"), "login")).toBe("offline");
  });

  it("uses a generic safe message for unknown codes and network failures", () => {
    expect(mapSupabaseAuthError(apiError("unexpected_failure"), "login")).toBe("generic_error");
    expect(mapSupabaseAuthError(apiError("conflict"), "signup")).toBe("generic_error");
    expect(mapSupabaseAuthError(new TypeError("private network detail"), "login"))
      .toBe("generic_error");
    expect(mapSupabaseAuthError(new AuthRetryableFetchError("private network detail", 0), "login"))
      .toBe("temporary_failure");
    expect(mapSupabaseAuthError(apiError("unexpected_failure", 503), "login"))
      .toBe("temporary_failure");
    expect(mapSupabaseAuthError(new AuthWeakPasswordError("private", 422, ["length"]), "signup"))
      .toBe("weak_password");
  });

  it("maps unclassified logout failures to a safe authentication failure", () => {
    expect(mapSupabaseAuthError(new Error("private provider detail"), "logout"))
      .toBe("auth_failed");
    expect(mapSupabaseAuthError(apiError("unexpected_failure"), "logout"))
      .toBe("auth_failed");
  });
});
