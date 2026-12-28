import { describe, expect, it } from "vitest";
import { passwordInputSchema } from "./password-policy";

const supportedSpecialCharacters = "!@#$%^&*()_+-=[]{};'\\:\"|<>?,./`~";

describe("password input validation", () => {
  it("requires a non-empty password", () => {
    expect(passwordInputSchema.safeParse("").success).toBe(false);
  });

  it("requires lowercase, uppercase, digit, and a supported special character", () => {
    expect(passwordInputSchema.safeParse("lowercase1!").success).toBe(false);
    expect(passwordInputSchema.safeParse("UPPERCASE1!").success).toBe(false);
    expect(passwordInputSchema.safeParse("Password!!").success).toBe(false);
    expect(passwordInputSchema.safeParse("Password123").success).toBe(false);
    expect(passwordInputSchema.safeParse("Password1!").success).toBe(true);
  });

  it("accepts every special character supported by Supabase Auth", () => {
    for (const character of [...supportedSpecialCharacters]) {
      expect(
        passwordInputSchema.safeParse(`Password1${character}`).success,
      ).toBe(true);
    }
  });
});
