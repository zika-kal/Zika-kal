import { NextRequest, NextResponse } from "next/server";
import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { getAuthSiteOrigin } from "@/lib/site-origin";
import { getSupabaseEnv } from "@/lib/supabase/env";
import { isLocale } from "@/i18n/locales";
import { isSafeInternalRedirect } from "@/modules/identity/authorization";
import { logAuthFailure, mapSupabaseAuthError } from "@/modules/identity/auth-errors";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ lang: string }> },
) {
  const { lang } = await context.params;
  const locale = isLocale(lang) ? lang : "am";
  const code = request.nextUrl.searchParams.get("code");
  const next = request.nextUrl.searchParams.get("next");
  const env = getSupabaseEnv();
  const origin = getAuthSiteOrigin(request.headers, request.url);

  if (!origin) {
    return NextResponse.json(
      { error: "backend_unavailable" },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  const loginRedirect = (error: string) => {
    const loginUrl = new URL(`/${locale}/login`, origin);
    loginUrl.searchParams.set("error", error);
    return NextResponse.redirect(loginUrl);
  };

  if (!env) return loginRedirect("backend_unavailable");
  if (!code) return loginRedirect("invalid_link");

  const pendingCookies: Array<{
    name: string;
    value: string;
    options: CookieOptions;
  }> = [];
  const pendingHeaders: Record<string, string> = {};
  const supabase = createServerClient(env.url, env.publishableKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        for (const { name, value, options } of cookiesToSet) {
          pendingCookies.push({ name, value, options });
        }
        Object.assign(pendingHeaders, headers);
      },
    },
  });
  let data;
  try {
    const result = await supabase.auth.exchangeCodeForSession(code);
    if (result.error) {
      logAuthFailure(result.error, "callback", "auth/callback");
      return loginRedirect(mapSupabaseAuthError(result.error, "callback"));
    }
    data = result.data;
  } catch (error) {
    logAuthFailure(error, "callback", "auth/callback");
    return loginRedirect(mapSupabaseAuthError(error, "callback"));
  }
  if (!data.session || !data.user) return loginRedirect("invalid_link");

  const recoveryDestination = `/${locale}/reset-password`;
  const destination =
    isSafeInternalRedirect(next) && next === recoveryDestination
      ? recoveryDestination
      : `/${locale}/workspace`;
  const redirectResponse = NextResponse.redirect(
    new URL(destination, origin),
  );
  for (const { name, value, options } of pendingCookies) {
    redirectResponse.cookies.set(name, value, options);
  }
  for (const [name, value] of Object.entries(pendingHeaders)) {
    redirectResponse.headers.set(name, value);
  }
  return redirectResponse;
}
