const CONTROL_CHARACTERS = /[\u0000-\u001F\u007F-\u009F]/;
const CHECK_BASE = "https://redirect-check.invalid";
const MAX_DESTINATION_LENGTH = 2048;

export const POST_AUTH_ALLOWED_SEGMENTS = Object.freeze([
  "dashboard", "admin", "account", "reset-password", "workspace",
] as const);

export function isSafeInternalPath(value: unknown): value is string {
  if (typeof value !== "string" || value.length === 0 || value.length > MAX_DESTINATION_LENGTH) return false;
  if (!value.startsWith("/") || value.startsWith("//")) return false;
  if (value.includes("\\") || CONTROL_CHARACTERS.test(value)) return false;
  try {
    const parsed = new URL(value, CHECK_BASE);
    return parsed.origin === CHECK_BASE && !parsed.pathname.startsWith("//");
  } catch {
    return false;
  }
}

export function resolvePostAuthDestination(next: unknown, locale: string): string | null {
  if (!isSafeInternalPath(next)) return null;
  const parsed = new URL(next, CHECK_BASE);
  const [, lang, segment] = parsed.pathname.split("/");
  if (lang !== locale) return null;
  if (!segment || !(POST_AUTH_ALLOWED_SEGMENTS as readonly string[]).includes(segment)) return null;
  return \`\${parsed.pathname}\${parsed.search}\`;
}
