import { describe, expect, it } from "vitest";
import { mapSupabaseAuthError } from "./auth-errors";

describe("Supabase authentication error mapping", () => {
  it("recognizes invalid credentials without relying on raw error text", () => {
    expect(
      mapSupabaseAuthError(
        { code: "invalid_credentials", message: "private provider detail" },
        "login",
      ),
    ).toBe("invalid_credentials");
  });

  it("recognizes unconfirmed email only from its stable provider code", () => {
    expect(
      mapSupabaseAuthError({ code: "email_not_confirmed" }, "login"),
    ).toBe("email_not_confirmed");
    expect(mapSupabaseAuthError(new Error("email not confirmed"), "login"))
      .toBe("auth_failed");
  });

  it("maps rate limits and network or service failures to actionable states", () => {
    expect(mapSupabaseAuthError({ status: 429 }, "login")).toBe("rate_limited");
    expect(mapSupabaseAuthError(new TypeError("fetch failed"), "login"))
      .toBe("temporary_failure");
    expect(mapSupabaseAuthError(new TypeError("fetch failed"), "recovery"))
      .toBe("temporary_failure");
    expect(mapSupabaseAuthError({ status: 503 }, "login"))
      .toBe("temporary_failure");
  });

  it("uses trusted account and signup signals without exposing raw errors", () => {
    expect(mapSupabaseAuthError({ code: "user_banned" }, "login"))
      .toBe("account_unavailable");
    expect(mapSupabaseAuthError({ code: "user_already_exists" }, "signup"))
      .toBe("check_email");
    expect(mapSupabaseAuthError({ code: "weak_password" }, "signup"))
      .toBe("invalid");
    expect(mapSupabaseAuthError({ code: "unknown", message: "SQL detail" }, "login"))
      .toBe("auth_failed");
    expect(mapSupabaseAuthError({ code: "invalid_credentials" }, "recovery"))
      .toBe("auth_failed");
  });
});
