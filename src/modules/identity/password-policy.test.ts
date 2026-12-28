import { describe, expect, it } from "vitest";
import { passwordInputSchema } from "./password-policy";

describe("password input validation", () => {
  it("enforces lowercase, uppercase, digit, and special character requirements", () => {
    // Should fail: missing required character types
    expect(passwordInputSchema.safeParse("").success).toBe(false);
    expect(passwordInputSchema.safeParse("x").success).toBe(false); // only lowercase
    expect(passwordInputSchema.safeParse("X").success).toBe(false); // only uppercase
    expect(passwordInputSchema.safeParse("1234").success).toBe(false); // only digits
    expect(passwordInputSchema.safeParse("!@#$").success).toBe(false); // only special chars
    expect(passwordInputSchema.safeParse("legacy password").success).toBe(false); // no required types

    // Should pass: contains all required character types
    expect(passwordInputSchema.safeParse("Ab1!").success).toBe(false); // below minimum length
    expect(passwordInputSchema.safeParse("Password1!").success).toBe(true);
    expect(passwordInputSchema.safeParse("MyP@ssw0rd").success).toBe(true);
  });
});
