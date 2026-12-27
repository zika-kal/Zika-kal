import { describe, expect, it } from "vitest";
import { prepareRegistrationFormData } from "./registration-form-data";

function createRegistrationData(
  password: string,
  confirmPassword: string,
): FormData {
  const formData = new FormData();
  formData.set("email", "person@example.com");
  formData.set("full_name", "Test Person");
  formData.set("password", password);
  formData.set("confirmPassword", confirmPassword);
  formData.set("locale", "en");
  formData.set("next", "/en/dashboard");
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

  it("forwards confirmation only to the server action after matching", () => {
    const result = prepareRegistrationFormData(
      createRegistrationData("Good-Password9!", "Good-Password9!"),
    );

    expect(result.ok).toBe(true);
    if (!result.ok) return;

    expect([...result.formData.entries()]).toEqual([
      ["email", "person@example.com"],
      ["full_name", "Test Person"],
      ["password", "Good-Password9!"],
      ["confirmPassword", "Good-Password9!"],
      ["locale", "en"],
      ["next", "/en/dashboard"],
    ]);
  });
});
