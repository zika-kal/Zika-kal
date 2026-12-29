import { describe, expect, it } from "vitest";
import { getAuthFormFeedback } from "./auth-form-feedback";

describe("authentication form feedback", () => {
  it("shows field validation once and associates missing confirmation with its field", () => {
    expect(
      getAuthFormFeedback({
        code: "invalid_email",
        email: "invalid@example.invalid",
        field: "email",
      }),
    ).toMatchObject({
      emailErrorKey: "invalidEmail",
      formErrorKey: null,
    });
    expect(
      getAuthFormFeedback({
        code: "invalid",
        field: "confirmPassword",
      }),
    ).toMatchObject({
      confirmationErrorKey: "confirmationRequired",
      formErrorKey: null,
    });
  });

  it("shows password mismatch once beside confirmation", () => {
    expect(
      getAuthFormFeedback({
        code: "password_mismatch",
        field: "confirmPassword",
      }),
    ).toMatchObject({
      confirmationErrorKey: "passwordMismatch",
      formErrorKey: null,
    });
  });

  it("keeps non-field failures at form level and reserves success guidance for its live region", () => {
    expect(getAuthFormFeedback({ code: "temporary_failure" }).formErrorKey)
      .toBe("temporaryFailure");
    expect(getAuthFormFeedback({ code: "check_email" }).formErrorKey).toBeNull();
    expect(getAuthFormFeedback({ code: "idle" }, "provider_email_needs_verification").formErrorKey).toBeNull();
    expect(getAuthFormFeedback({ code: "provider_email_needs_verification" }).formErrorKey).toBeNull();
  });
});
