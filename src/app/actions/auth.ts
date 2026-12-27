"use server";

import { z } from "zod";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  isSafeInternalRedirect,
} from "@/modules/identity/authorization";
import { resolveAuthorizedWorkspaceEntry } from "@/modules/identity/authorization.server";
import { supabaseIdentityProvider } from "@/modules/identity/identity.server";
import { isLocale } from "@/i18n/locales";
import {
  mapSupabaseAuthError,
  type AuthActionCode,
  type AuthField,
} from "@/modules/identity/auth-errors";

export type AuthActionState = {
  code: AuthActionCode;
  email?: string;
  field?: AuthField;
};

const credentialsSchema = z.object({
  email: z.email(),
  password: z.string().min(8).max(72),
});

const registrationSchema = credentialsSchema.extend({
  confirmPassword: z.string(),
});

function authActionState(
  code: AuthActionCode,
  formData: FormData,
  field?: AuthField,
): AuthActionState {
  const email = formData.get("email");
  return {
    code,
    ...(typeof email === "string" ? { email } : {}),
    ...(field ? { field } : {}),
  };
}

function validationField(path: PropertyKey | undefined): AuthField | undefined {
  return path === "email" || path === "password" ||
      path === "confirmPassword"
    ? path
    : undefined;
}

function loginFailureState(
  error: unknown,
  formData: FormData,
): AuthActionState {
  const code = mapSupabaseAuthError(error, "login");
  // Keep account-specific login failures indistinguishable to prevent enumeration.
  return authActionState(
    code === "email_not_confirmed" || code === "account_unavailable"
      ? "invalid_credentials"
      : code,
    formData,
  );
}

function appOrigin(requestHeaders: Headers): string | null {
  const host = requestHeaders.get("x-forwarded-host") ??
    requestHeaders.get("host");
  if (!host || host !== host.trim() || /[\\/?#@,\s]/.test(host)) {
    return null;
  }

  let hostUrl: URL;
  try {
    hostUrl = new URL(`https://${host}`);
  } catch {
    return null;
  }
  if (
    hostUrl.username ||
    hostUrl.password ||
    hostUrl.pathname !== "/" ||
    hostUrl.search ||
    hostUrl.hash ||
    hostUrl.host.toLowerCase() !== host.toLowerCase()
  ) {
    return null;
  }

  const forwardedProtocol = requestHeaders.get("x-forwarded-proto");
  let protocol: "http:" | "https:";
  if (forwardedProtocol) {
    const normalizedProtocol = forwardedProtocol.trim().toLowerCase();
    if (normalizedProtocol !== "http" && normalizedProtocol !== "https") {
      return null;
    }
    protocol = normalizedProtocol === "http" ? "http:" : "https:";
  } else {
    const isLocalHost =
      hostUrl.hostname === "localhost" ||
      hostUrl.hostname.endsWith(".localhost") ||
      hostUrl.hostname === "127.0.0.1" ||
      hostUrl.hostname === "[::1]";
    protocol = isLocalHost ? "http:" : "https:";
  }

  const origin = requestHeaders.get("origin");
  if (origin) {
    let originUrl: URL;
    try {
      originUrl = new URL(origin);
    } catch {
      return null;
    }
    if (
      originUrl.protocol !== protocol ||
      originUrl.host.toLowerCase() !== hostUrl.host.toLowerCase() ||
      originUrl.username ||
      originUrl.password ||
      originUrl.pathname !== "/" ||
      originUrl.search ||
      originUrl.hash
    ) {
      return null;
    }
    return originUrl.origin;
  }

  return `${protocol}//${hostUrl.host}`;
}

export async function signIn(
  _state: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const parsed = credentialsSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return authActionState(
      "invalid",
      formData,
      validationField(parsed.error.issues[0]?.path[0]),
    );
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) return authActionState("backend_unavailable", formData);

  try {
    const { error } = await supabase.auth.signInWithPassword(parsed.data);
    if (error) return loginFailureState(error, formData);
  } catch (error) {
    return loginFailureState(error, formData);
  }

  const locale = formData.get("locale");
  const safeLocale = isLocale(locale) ? locale : "am";
  const next = formData.get("next");
  if (typeof next === "string" && isSafeInternalRedirect(next)) {
    redirect(next);
  }

  const identity = await supabaseIdentityProvider.resolve();
  const workspace = identity
    ? await resolveAuthorizedWorkspaceEntry(identity, supabaseIdentityProvider)
    : null;
  if (!workspace) return authActionState("workspace_unavailable", formData);
  redirect(`/${safeLocale}${workspace.href}`);
}

export async function signUp(
  _state: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const parsed = registrationSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });
  if (!parsed.success) {
    return authActionState(
      "invalid",
      formData,
      validationField(parsed.error.issues[0]?.path[0]),
    );
  }
  if (parsed.data.password !== parsed.data.confirmPassword) {
    return authActionState("password_mismatch", formData, "confirmPassword");
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) return authActionState("backend_unavailable", formData);

  const locale = formData.get("locale");
  const lang = isLocale(locale) ? locale : "am";
  const requestHeaders = await headers();
  const origin = appOrigin(requestHeaders);
  if (!origin) return authActionState("auth_failed", formData);
  try {
    const { error } = await supabase.auth.signUp({
      email: parsed.data.email,
      password: parsed.data.password,
      options: {
        emailRedirectTo: `${origin}/${lang}/auth/callback`,
      },
    });
    if (error) {
      return authActionState(mapSupabaseAuthError(error, "signup"), formData);
    }
  } catch (error) {
    return authActionState(mapSupabaseAuthError(error, "signup"), formData);
  }
  return authActionState("check_email", formData);
}

export async function requestPasswordReset(
  _state: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const email = z.email().safeParse(formData.get("email"));
  if (!email.success) return authActionState("invalid", formData, "email");

  const supabase = await createSupabaseServerClient();
  if (!supabase) return authActionState("backend_unavailable", formData);

  const locale = formData.get("locale");
  const lang = isLocale(locale) ? locale : "am";
  const requestHeaders = await headers();
  const origin = appOrigin(requestHeaders);
  if (!origin) return authActionState("auth_failed", formData);
  const callbackUrl = new URL(`/${lang}/auth/callback`, origin);
  callbackUrl.searchParams.set("next", `/${lang}/reset-password`);
  try {
    const { error } = await supabase.auth.resetPasswordForEmail(email.data, {
      redirectTo: callbackUrl.toString(),
    });
    if (error) {
      return authActionState(
        mapSupabaseAuthError(error, "recovery"),
        formData,
      );
    }
  } catch (error) {
    return authActionState(mapSupabaseAuthError(error, "recovery"), formData);
  }
  return authActionState("password_reset", formData);
}

export async function updatePassword(
  _state: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const password = z.string().min(8).max(72).safeParse(
    formData.get("password"),
  );
  if (!password.success) return { code: "invalid" };

  const supabase = await createSupabaseServerClient();
  if (!supabase) return { code: "backend_unavailable" };

  const { data, error: claimsError } = await supabase.auth.getClaims();
  if (claimsError || !data?.claims?.sub) return { code: "auth_failed" };

  const { error } = await supabase.auth.updateUser({
    password: password.data,
  });
  if (error) return { code: "auth_failed" };

  const locale = formData.get("locale");
  redirect(`/${isLocale(locale) ? locale : "am"}/account/security`);
}

export async function signOut(
  _state: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return { code: "backend_unavailable" };
  const { error } = await supabase.auth.signOut();
  if (error) return { code: "auth_failed" };
  const locale = formData.get("locale");
  redirect(`/${isLocale(locale) ? locale : "am"}`);
}
