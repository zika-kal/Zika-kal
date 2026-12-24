import { describe, expect, it } from "vitest";
import { prepareRegistrationFormData } from "./registration-form-data";

function createRegistrationData(
  password: string,
  confirmPassword: string,
): FormData {
  const formData = new FormData();
  formData.set("email", "person@example.com");
  formData.set("password", password);
  formData.set("confirmPassword", confirmPassword);
  formData.set("locale", "en");
  return formData;
}

describe("registration form data", () => {
  it("rejects mismatched passwords before creating an auth submission", () => {
    const result = prepareRegistrationFormData(
      createRegistrationData("correct-horse", "different-password"),
    );

    expect(result).toEqual({
      ok: false,
      reason: "password_mismatch",
    });
  });

  it("forwards only the registration contract fields after matching", () => {
    const result = prepareRegistrationFormData(
      createRegistrationData("long-enough-password", "long-enough-password"),
    );

    expect(result.ok).toBe(true);
    if (!result.ok) return;

    expect([...result.formData.entries()]).toEqual([
      ["email", "person@example.com"],
      ["password", "long-enough-password"],
      ["locale", "en"],
    ]);
    expect(result.formData.has("confirmPassword")).toBe(false);
  });
});
