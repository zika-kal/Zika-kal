import {
  AuthApiError,
  AuthRetryableFetchError,
  AuthSessionMissingError,
  AuthWeakPasswordError,
} from "@supabase/supabase-js";
import { describe, expect, it } from "vitest";
import { mapSupabaseAuthError } from "./auth-errors";

function apiError(code: string, status = 400) {
  return new AuthApiError("private provider detail", status, code);
}

describe("Supabase authentication error mapping", () => {
  it("maps invalid credentials without relying on raw provider text", () => {
    expect(mapSupabaseAuthError(apiError("invalid_credentials"), "login"))
      .toBe("invalid_credentials");
    expect(mapSupabaseAuthError(new Error("invalid credentials"), "login"))
      .toBe("auth_failed");
  });

  it("collapses credential, confirmation, and banned-account signals to one login result", () => {
    for (const code of [
      "invalid_credentials",
      "email_not_confirmed",
      "provider_email_needs_verification",
      "user_banned",
    ]) {
      expect(mapSupabaseAuthError(apiError(code), "login"))
        .toBe("invalid_credentials");
    }
  });

  it("maps rate limits, network failures, and backend failures", () => {
    expect(mapSupabaseAuthError(apiError("over_request_rate_limit", 429), "login"))
      .toBe("rate_limited");
    expect(mapSupabaseAuthError(
      new AuthRetryableFetchError("private network detail", 0),
      "login",
    ))
      .toBe("temporary_failure");
    expect(mapSupabaseAuthError(new TypeError("unexpected code failure"), "login"))
      .toBe("auth_failed");
    expect(mapSupabaseAuthError(apiError("unexpected_failure", 503), "login"))
      .toBe("temporary_failure");
  });

  it("maps stable signup validation and anti-enumeration codes", () => {
    expect(mapSupabaseAuthError(apiError("user_already_exists"), "signup"))
      .toBe("check_email");
    expect(mapSupabaseAuthError(apiError("email_exists"), "signup"))
      .toBe("check_email");
    expect(mapSupabaseAuthError(apiError("signup_disabled"), "signup"))
      .toBe("signup_unavailable");
    expect(mapSupabaseAuthError(apiError("email_provider_disabled"), "signup"))
      .toBe("signup_unavailable");
    expect(mapSupabaseAuthError(apiError("email_address_not_authorized"), "signup"))
      .toBe("signup_unavailable");
    expect(mapSupabaseAuthError(apiError("validation_failed"), "signup"))
      .toBe("invalid");
    expect(mapSupabaseAuthError(apiError("email_address_invalid"), "signup"))
      .toBe("invalid_email");
    expect(mapSupabaseAuthError(apiError("weak_password"), "signup"))
      .toBe("weak_password");
    expect(mapSupabaseAuthError(apiError("same_password"), "signup"))
      .toBe("same_password");
    for (const reason of ["length", "characters", "pwned"] as const) {
      expect(
        mapSupabaseAuthError(
          new AuthWeakPasswordError("private provider detail", 422, [reason]),
          "password_update",
        ),
      ).toBe("weak_password");
    }
  });

  it("maps recovery validation, rate limiting, and anti-enumeration codes", () => {
    expect(mapSupabaseAuthError(apiError("user_not_found"), "recovery"))
      .toBe("password_reset");
    expect(mapSupabaseAuthError(apiError("email_address_not_authorized"), "recovery"))
      .toBe("password_reset");
    expect(mapSupabaseAuthError(apiError("email_address_invalid"), "recovery"))
      .toBe("invalid_email");
    expect(mapSupabaseAuthError(apiError("over_email_send_rate_limit", 429), "recovery"))
      .toBe("rate_limited");
  });

  it("keeps recovery enumeration-resistant and maps reset-session errors", () => {
    expect(
      mapSupabaseAuthError(new AuthSessionMissingError(), "password_update"),
    ).toBe("session_expired");
    expect(mapSupabaseAuthError(apiError("session_expired"), "password_update"))
      .toBe("session_expired");
    expect(mapSupabaseAuthError(apiError("reauthentication_needed"), "password_update"))
      .toBe("reauth_required");
    expect(mapSupabaseAuthError(apiError("reauthentication_not_valid"), "password_update"))
      .toBe("reauth_required");
    expect(mapSupabaseAuthError(apiError("same_password"), "password_update"))
      .toBe("same_password");
  });

  it("classifies expired callback links without leaking provider details", () => {
    for (const code of [
      "otp_expired",
      "flow_state_expired",
      "flow_state_not_found",
      "bad_code_verifier",
      "pkce_code_verifier_not_found",
    ]) {
      expect(mapSupabaseAuthError(apiError(code), "callback")).toBe("invalid_link");
    }
    expect(mapSupabaseAuthError(apiError("session_expired"), "callback"))
      .toBe("session_expired");
    expect(mapSupabaseAuthError(new Error("SQL detail"), "callback"))
      .toBe("auth_failed");
  });
});
