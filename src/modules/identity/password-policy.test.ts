import { describe, expect, it } from "vitest";
import {
  isPasswordValid,
  PASSWORD_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
  passwordInputSchema,
  validatePassword,
} from "./password-policy";

describe("password input validation", () => {
  it("enforces the minimum and maximum lengths", () => {
    expect(PASSWORD_MIN_LENGTH).toBe(8);
    expect(PASSWORD_MAX_LENGTH).toBe(72);
    expect(passwordInputSchema.safeParse("Aa1!abc").success).toBe(false);
    expect(passwordInputSchema.safeParse("Aa1!abcd").success).toBe(true);
    expect(passwordInputSchema.safeParse("Aa1!" + "a".repeat(69)).success).toBe(false);
  });

  it("requires lowercase, uppercase, digit, and special characters", () => {
    for (const password of ["", "lowercase1!", "UPPERCASE1!", "NoDigits!!", "NoSpecial1"]) {
      expect(passwordInputSchema.safeParse(password).success).toBe(false);
    }
    expect(passwordInputSchema.safeParse("Password1!").success).toBe(true);
    expect(passwordInputSchema.safeParse("MyP@ssw0rd").success).toBe(true);
  });

  it("rejects whitespace, common passwords, and identity fragments", () => {
    expect(validatePassword("Password 1!").issues).toContain("PASSWORD_HAS_WHITESPACE");
    expect(validatePassword("Zika1234").issues).toContain("PASSWORD_TOO_COMMON");
    expect(validatePassword("KalUser9!", { email: "kaluser@example.com" }).issues)
      .toContain("PASSWORD_CONTAINS_EMAIL");
    expect(validatePassword("MyUserName9!", { username: "MyUserName" }).issues)
      .toContain("PASSWORD_CONTAINS_EMAIL");
  });

  it("keeps the boolean helper consistent with the detailed result", () => {
    expect(isPasswordValid("SecurePass9!")).toBe(true);
    expect(isPasswordValid("weak")).toBe(false);
  });
});
