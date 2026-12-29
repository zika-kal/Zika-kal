import { z } from "zod";

const lowercase = /[a-z]/;
const uppercase = /[A-Z]/;
const digit = /[0-9]/;
const specialCharacters = "!@#$%^&*()_+-=[]{};'\\\\:\\\"|<>?,./`~";

export function hasSpecialCharacter(value: string): boolean {
  return [...specialCharacters].some((character) => value.includes(character));
}

export const MIN_PASSWORD_LENGTH = 8;


export function getPasswordRequirements(value: string) {
  return {
    minLength: value.length >= MIN_PASSWORD_LENGTH,
    lowercase: lowercase.test(value),
    uppercase: uppercase.test(value),
    number: digit.test(value),
    special: hasSpecialCharacter(value),
  };
}

export const passwordInputSchema = z
  .string()
  .min(1, { message: "Enter your password." })
  .min(MIN_PASSWORD_LENGTH, {
    message: "Your password must contain at least 8 characters.",
  })
  .refine(
    (value) =>
      lowercase.test(value) &&
      uppercase.test(value) &&
      digit.test(value) &&
      hasSpecialCharacter(value),
    {
      message:
        "Choose a password that meets this service's security requirements.",
    },
  );
