import { NextRequest, NextResponse } from "next/server";
import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { getSupabaseEnv } from "@/lib/supabase/env";
import { isLocale } from "@/i18n/locales";
import { isSafeInternalRedirect } from "@/modules/identity/authorization";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ lang: string }> },
) {
  const { lang } = await context.params;
  const locale = isLocale(lang) ? lang : "am";
  const code = request.nextUrl.searchParams.get("code");
  const next = request.nextUrl.searchParams.get("next");
  const env = getSupabaseEnv();
  if (!code || !env) {
    const loginUrl = new URL(`/${locale}/login`, request.url);
    loginUrl.searchParams.set(
      "error",
      env ? "auth_failed" : "backend_unavailable",
    );
    return NextResponse.redirect(
      loginUrl,
    );
  }

  const pendingCookies: Array<{
    name: string;
    value: string;
    options: CookieOptions;
  }> = [];
  const supabase = createServerClient(env.url, env.publishableKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        for (const { name, value, options } of cookiesToSet) {
          pendingCookies.push({ name, value, options });
        }
      },
    },
  });
  const { error } = await supabase.auth.exchangeCodeForSession(code);
  if (error) {
    const loginUrl = new URL(`/${locale}/login`, request.url);
    loginUrl.searchParams.set("error", "auth_failed");
    return NextResponse.redirect(
      loginUrl,
    );
  }

  const destination =
    isSafeInternalRedirect(next) ? next : `/${locale}/dashboard`;
  const redirectResponse = NextResponse.redirect(
    new URL(destination, request.url),
  );
  for (const { name, value, options } of pendingCookies) {
    redirectResponse.cookies.set(name, value, options);
  }
  return redirectResponse;
}
