import { z } from "zod";

export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_MAX_LENGTH = 72;

export type PasswordIssueCode =
  | "PASSWORD_REQUIRED"
  | "PASSWORD_TOO_SHORT"
  | "PASSWORD_TOO_LONG"
  | "PASSWORD_NO_LOWERCASE"
  | "PASSWORD_NO_UPPERCASE"
  | "PASSWORD_NO_DIGIT"
  | "PASSWORD_NO_SPECIAL"
  | "PASSWORD_HAS_WHITESPACE"
  | "PASSWORD_CONTAINS_EMAIL"
  | "PASSWORD_TOO_COMMON";

export interface PasswordValidationResult {
  valid: boolean;
  issues: PasswordIssueCode[];
}

export interface PasswordContext {
  email?: string;
  username?: string;
}

const COMMON_PASSWORDS = new Set([
  "password", "password1", "password123", "passw0rd", "12345678",
  "123456789", "1234567890", "qwerty123", "qwertyuiop", "iloveyou",
  "admin123", "welcome1", "letmein1", "zika1234",
]);

const LOWERCASE = /\p{Ll}/u;
const UPPERCASE = /\p{Lu}/u;
const DIGIT = /\p{Nd}/u;
const SPECIAL = /[^\p{L}\p{Nd}\s]/u;
const WHITESPACE = /\s/u;

function includesIdentity(password: string, context: PasswordContext): boolean {
  const lower = password.toLowerCase();
  const candidates: string[] = [];
  if (context.email) {
    const local = context.email.split("@")[0]?.toLowerCase() ?? "";
    if (local.length >= 4) candidates.push(local);
  }
  if (context.username && context.username.trim().length >= 4) {
    candidates.push(context.username.trim().toLowerCase());
  }
  return candidates.some((candidate) => lower.includes(candidate));
}

export function validatePassword(
  password: string,
  context: PasswordContext = {},
): PasswordValidationResult {
  const issues: PasswordIssueCode[] = [];
  if (!password) return { valid: false, issues: ["PASSWORD_REQUIRED"] };
  const length = [...password].length;
  if (length < PASSWORD_MIN_LENGTH) issues.push("PASSWORD_TOO_SHORT");
  if (length > PASSWORD_MAX_LENGTH) issues.push("PASSWORD_TOO_LONG");
  if (!LOWERCASE.test(password)) issues.push("PASSWORD_NO_LOWERCASE");
  if (!UPPERCASE.test(password)) issues.push("PASSWORD_NO_UPPERCASE");
  if (!DIGIT.test(password)) issues.push("PASSWORD_NO_DIGIT");
  if (!SPECIAL.test(password)) issues.push("PASSWORD_NO_SPECIAL");
  if (WHITESPACE.test(password)) issues.push("PASSWORD_HAS_WHITESPACE");
  if (includesIdentity(password, context)) issues.push("PASSWORD_CONTAINS_EMAIL");
  if (COMMON_PASSWORDS.has(password.toLowerCase())) issues.push("PASSWORD_TOO_COMMON");
  return { valid: issues.length === 0, issues };
}

export function isPasswordValid(
  password: string,
  context: PasswordContext = {},
): boolean {
  return validatePassword(password, context).valid;
}

export const passwordInputSchema = z.string().superRefine((password, context) => {
  for (const issue of validatePassword(password).issues) {
    context.addIssue({ code: "custom", message: issue });
  }
});
