import { describe, expect, it } from "vitest";
import { MIN_PASSWORD_LENGTH, passwordInputSchema } from "./password-policy";

const supportedSpecialCharacters = "!@#$%^&*()_+-=[]{};'\\\\:\\\"|<>?,./`~";

describe("password input validation", () => {
  it("requires a non-empty password and the configured minimum length", () => {
    expect(passwordInputSchema.safeParse("").success).toBe(false);
    expect(MIN_PASSWORD_LENGTH).toBe(8);
    expect(passwordInputSchema.safeParse("Aa1!abc").success).toBe(false);
    expect(passwordInputSchema.safeParse("Aa1!abcd").success).toBe(true);
  });

<<<<<<< HEAD
    // Should pass: contains all required character types
    expect(passwordInputSchema.safeParse("Ab1!").success).toBe(false); // below minimum length
=======
  it("requires lowercase, uppercase, digit, and a supported special character", () => {
    expect(passwordInputSchema.safeParse("lowercase1!").success).toBe(false);
    expect(passwordInputSchema.safeParse("UPPERCASE1!").success).toBe(false);
    expect(passwordInputSchema.safeParse("Password!!").success).toBe(false);
    expect(passwordInputSchema.safeParse("Password123").success).toBe(false);
>>>>>>> origin/preview
    expect(passwordInputSchema.safeParse("Password1!").success).toBe(true);
  });

  it("accepts every special character supported by Supabase Auth", () => {
    for (const character of [...supportedSpecialCharacters]) {
      expect(passwordInputSchema.safeParse(`Password1${character}`).success).toBe(true);
    }
  });
});
