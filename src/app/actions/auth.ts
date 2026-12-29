"use server";

import { z } from "zod";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getAuthSiteOrigin } from "@/lib/site-origin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isSafeInternalRedirect } from "@/modules/identity/authorization";
import { resolveAuthorizedWorkspaceEntryResult } from "@/modules/identity/authorization.server";
import {
  resolveSupabaseIdentity,
  supabaseIdentityProvider,
} from "@/modules/identity/identity.server";
import { isLocale } from "@/i18n/locales";
import { passwordInputSchema } from "@/modules/identity/password-policy";
import {
  mapSupabaseAuthError,
  logAuthFailure,
  type AuthActionCode,
  type AuthErrorCode,
  type AuthField,
  type AuthOperation,
} from "@/modules/identity/auth-errors";

export type AuthActionState = {
  code: AuthActionCode;
  email?: string;
  fullName?: string;
  field?: AuthField;
};

const loginSchema = z.object({
  email: z.email().max(320),
  password: z.string().min(1),
});

const registrationSchema = z.object({
  email: z.email().max(320),
  full_name: z.string().trim().max(200).optional(),
  password: passwordInputSchema,
  confirmPassword: z.string().min(1),
});

const passwordUpdateSchema = z.object({
  password: passwordInputSchema,
  confirmPassword: z.string().min(1),
});

function authActionState(
  code: AuthActionCode,
  formData: FormData,
  field?: AuthField,
  route = "auth/action",
  logFailure = true,
): AuthActionState {
  if (logFailure && !["idle", "check_email", "password_reset", "password_updated"].includes(code)) {
    console.warn("zika_auth_failure", {
      code,
      status: null,
      route,
      time: new Date().toISOString(),
    });
  }
  const email = formData.get("email");
  const fullName = formData.get("full_name");
  return {
    code,
    ...(typeof email === "string" ? { email: email.slice(0, 320) } : {}),
    ...(typeof fullName === "string" ? { fullName: fullName.slice(0, 200) } : {}),
    ...(field ? { field } : {}),
  };
}

function validationField(path: PropertyKey | undefined): AuthField | undefined {
  return path === "email" || path === "full_name" || path === "password" ||
      path === "confirmPassword"
    ? path
    : undefined;
}

function validationCode(
  field: AuthField | undefined,
<<<<<<< HEAD
  formData: FormData,
=======
  _issueCode?: string,
  fieldValue?: FormDataEntryValue | null,
>>>>>>> origin/preview
): AuthActionCode {
  if (field === "email") return "invalid_email";
  if (field === "full_name") return "invalid_full_name";
  if (field === "confirmPassword") return "invalid";
  if (field === "password") {
<<<<<<< HEAD
    return typeof formData.get("password") === "string" &&
        String(formData.get("password")).length > 0
=======
    return typeof fieldValue === "string" && fieldValue.length > 0
>>>>>>> origin/preview
      ? "weak_password"
      : "password_required";
  }
  return "invalid";
}

function loginFailureState(
  error: unknown,
  formData: FormData,
): AuthActionState {
  logAuthFailure(error, "login", "auth/login");
  const code = mapSupabaseAuthError(error, "login");
  return authActionState(code, formData, providerErrorField(code), "auth/login", false);
}

function providerErrorField(code: AuthErrorCode): AuthField | undefined {
  if (code === "invalid_email") return "email";
  if (
    code === "weak_password" ||
    code === "same_password"
  ) {
    return "password";
  }
  return undefined;
}

function mappedAuthActionState(
  error: unknown,
  operation: AuthOperation,
  formData: FormData,
): AuthActionState {
  logAuthFailure(error, operation, `auth/${operation}`);
  const code = mapSupabaseAuthError(error, operation);
  return authActionState(code, formData, providerErrorField(code), `auth/${operation}`, false);
}

function getSafeNext(formData: FormData): string | null {
  const next = formData.get("next");
  return typeof next === "string" && isSafeInternalRedirect(next) ? next : null;
}

function safeLocale(formData: FormData): string {
  const locale = formData.get("locale");
  return isLocale(locale) ? locale : "am";
}

async function resolveWorkspaceEntry(
  identity: Parameters<typeof resolveAuthorizedWorkspaceEntryResult>[0],
) {
  try {
    return await resolveAuthorizedWorkspaceEntryResult(
      identity,
      supabaseIdentityProvider,
    );
  } catch {
    return { status: "unavailable" } as const;
  }
}

export async function resendConfirmation(
  _state: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const email = z.email().max(320).safeParse(formData.get("email"));
  if (!email.success) {
    return authActionState("invalid_email", formData, "email", "auth/resend-confirmation");
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) return authActionState("backend_unavailable", formData);

  try {
    const { error } = await supabase.auth.resend({
      type: "signup",
      email: email.data,
    });
    if (error) {
      const code = mapSupabaseAuthError(error, "resend");
      logAuthFailure(error, "resend", "auth/resend-confirmation");
      if (code !== "check_email") return authActionState(code, formData, undefined, "auth/resend-confirmation", false);
    }
  } catch (error) {
    const code = mapSupabaseAuthError(error, "resend");
    logAuthFailure(error, "resend", "auth/resend-confirmation");
    if (code !== "check_email") return authActionState(code, formData, undefined, "auth/resend-confirmation", false);
  }

  return authActionState("check_email", formData);
}

export async function signIn(
  _state: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
<<<<<<< HEAD
    const field = validationField(parsed.error.issues[0]?.path[0]);
    return authActionState(validationCode(field, formData), formData, field);
=======
    const issue = parsed.error.issues[0];
    const field = validationField(issue?.path[0]);
    const code = validationCode(field, issue?.code, formData.get("password"));
    return authActionState(code, formData, field, "auth/login");
>>>>>>> origin/preview
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) return authActionState("backend_unavailable", formData);

  let weakPassword = false;
  try {
    const result = await supabase.auth.signInWithPassword(parsed.data);
    if (result.error) return loginFailureState(result.error, formData);
    if (!result.data.session || !result.data.user) {
      return authActionState("session_expired", formData);
    }
    weakPassword = Boolean(result.data.weakPassword);
  } catch (error) {
    return loginFailureState(error, formData);
  }

  const lang = safeLocale(formData);
  const identityResult = await resolveSupabaseIdentity();
  if (identityResult.status !== "resolved") {
    return authActionState(
      identityResult.status === "unavailable"
        ? "temporary_failure"
        : "session_expired",
      formData,
    );
  }
  const identity = identityResult.identity;

  if (weakPassword) {
    if (!identity.accountActive) {
      return authActionState("account_unavailable", formData);
    }
    redirect(`/${lang}/account/security?notice=weak_password`);
  }

  if (!identity.accountActive) {
    return authActionState(
      "account_unavailable",
      formData,
    );
  }

  const workspaceResult = await resolveWorkspaceEntry(identity);
  if (workspaceResult.status === "unavailable") {
    return authActionState("temporary_failure", formData);
  }
  if (workspaceResult.status === "unauthenticated") {
    return authActionState("session_expired", formData);
  }
  if (workspaceResult.status === "denied") {
    return authActionState("workspace_unavailable", formData);
  }
  const workspace = workspaceResult.workspace;
  const next = getSafeNext(formData);
  if (next) redirect(next);
  redirect(`/${lang}${workspace.href}`);
}

export async function signUp(
  _state: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const parsed = registrationSchema.safeParse({
    email: formData.get("email"),
    full_name: formData.get("full_name") ?? undefined,
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });
  if (!parsed.success) {
<<<<<<< HEAD
    const field = validationField(parsed.error.issues[0]?.path[0]);
    return authActionState(validationCode(field, formData), formData, field);
=======
    const issue = parsed.error.issues[0];
    const field = validationField(issue?.path[0]);
    return authActionState(validationCode(field, issue?.code, formData.get("password")), formData, field, "auth/signup");
>>>>>>> origin/preview
  }
  if (parsed.data.password !== parsed.data.confirmPassword) {
    return authActionState("password_mismatch", formData, "confirmPassword", "auth/signup");
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) return authActionState("backend_unavailable", formData);

  const lang = safeLocale(formData);
  const origin = getAuthSiteOrigin(await headers());
  if (!origin) return authActionState("backend_unavailable", formData);

  let hasSession = false;
  try {
    const result = await supabase.auth.signUp({
      email: parsed.data.email,
      password: parsed.data.password,
      options: {
        emailRedirectTo: new URL(`/${lang}/auth/callback`, origin).toString(),
        data: {
          full_name: parsed.data.full_name || null,
          preferred_locale: lang,
        },
      },
    });
    if (result.error) {
      return mappedAuthActionState(result.error, "signup", formData);
    }
    if (result.data.session) {
      if (!result.data.user) {
        return authActionState("session_expired", formData);
      }
      hasSession = true;
    }
  } catch (error) {
    return mappedAuthActionState(error, "signup", formData);
  }

  if (!hasSession) return authActionState("check_email", formData);

  const identityResult = await resolveSupabaseIdentity();
  if (identityResult.status !== "resolved") {
    return authActionState(
      identityResult.status === "unavailable"
        ? "temporary_failure"
        : "session_expired",
      formData,
    );
  }
  const identity = identityResult.identity;
  if (!identity.accountActive) {
    return authActionState("account_unavailable", formData);
  }

  const workspaceResult = await resolveWorkspaceEntry(identity);
  if (workspaceResult.status === "unavailable") {
    return authActionState("temporary_failure", formData);
  }
  if (workspaceResult.status === "unauthenticated") {
    return authActionState("session_expired", formData);
  }
  if (workspaceResult.status === "denied") {
    return authActionState("workspace_unavailable", formData);
  }
  const workspace = workspaceResult.workspace;
  const next = getSafeNext(formData);
  if (next) redirect(next);
  redirect(`/${lang}${workspace.href}`);
}

export async function requestPasswordReset(
  _state: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const email = z.email().max(320).safeParse(formData.get("email"));
  if (!email.success) {
    return authActionState("invalid_email", formData, "email", "auth/recovery");
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) return authActionState("backend_unavailable", formData);

  const lang = safeLocale(formData);
  const origin = getAuthSiteOrigin(await headers());
  if (!origin) return authActionState("backend_unavailable", formData);
  const callbackUrl = new URL(`/${lang}/auth/callback`, origin);
  callbackUrl.searchParams.set("next", `/${lang}/reset-password`);

  try {
    const { error } = await supabase.auth.resetPasswordForEmail(email.data, {
      redirectTo: callbackUrl.toString(),
    });
    if (error) {
      return mappedAuthActionState(error, "recovery", formData);
    }
  } catch (error) {
    return mappedAuthActionState(error, "recovery", formData);
  }
  return authActionState("password_reset", formData);
}

export async function updatePassword(
  _state: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const parsed = passwordUpdateSchema.safeParse({
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    const field = validationField(issue?.path[0]);
    const code = validationCode(field, issue?.code, formData.get("password"));
    return authActionState(
<<<<<<< HEAD
      validationCode(field, formData),
=======
      code,
>>>>>>> origin/preview
      formData,
      field,
      "auth/password-update",
    );
  }
  if (parsed.data.password !== parsed.data.confirmPassword) {
    return authActionState("password_mismatch", formData, "confirmPassword", "auth/password-update");
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) return authActionState("backend_unavailable", formData);

  let userId: string;
  try {
    const result = await supabase.auth.getClaims();
    if (result.error || !result.data?.claims?.sub) {
      const code = result.error
        ? mapSupabaseAuthError(result.error, "password_update")
        : "session_expired";
      return authActionState(
        code,
        formData,
        result.error ? providerErrorField(code) : undefined,
      );
    }
    userId = result.data.claims.sub;
  } catch (error) {
    return mappedAuthActionState(error, "password_update", formData);
  }

  const identityResult = await resolveSupabaseIdentity();
  if (identityResult.status === "unavailable") {
    return authActionState("temporary_failure", formData);
  }
  if (
    identityResult.status !== "resolved" ||
    identityResult.identity.userId !== userId
  ) {
    return authActionState("session_expired", formData);
  }
  const identity = identityResult.identity;
  if (!identity.accountActive) {
    return authActionState("account_unavailable", formData);
  }

  try {
    const { error } = await supabase.auth.updateUser({
      password: parsed.data.password,
    });
    if (error) {
      return mappedAuthActionState(error, "password_update", formData);
    }
  } catch (error) {
    return mappedAuthActionState(error, "password_update", formData);
  }

  return authActionState("password_updated", formData);
}

export async function signOut(
  _state: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return authActionState("backend_unavailable", formData);

  try {
    const { error } = await supabase.auth.signOut({ scope: "global" });
    if (error) {
      return mappedAuthActionState(error, "logout", formData);
    }
  } catch (error) {
    return mappedAuthActionState(error, "logout", formData);
  }

  redirect(`/${safeLocale(formData)}`);
}
