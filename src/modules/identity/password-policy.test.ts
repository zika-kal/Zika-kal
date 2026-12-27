import { describe, expect, it } from "vitest";
import { passwordInputSchema } from "./password-policy";

describe("password input validation", () => {
  it("checks only that a password is present and leaves strength policy to Supabase", () => {
    expect(passwordInputSchema.safeParse("").success).toBe(false);
    expect(passwordInputSchema.safeParse("x").success).toBe(true);
    expect(passwordInputSchema.safeParse("legacy password").success).toBe(true);
  });
});
