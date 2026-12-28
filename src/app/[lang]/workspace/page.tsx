import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { isLocale } from "@/i18n/locales";
import { resolveAuthorizedWorkspaceEntryResult } from "@/modules/identity/authorization.server";
import { resolveSupabaseIdentity, supabaseIdentityProvider } from "@/modules/identity/identity.server";

export default async function WorkspaceLauncherPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) redirect("/am/login");

  const t = await getTranslations("Auth");
  const identityResult = await resolveSupabaseIdentity();

  if (identityResult.status === "unauthenticated") {
    redirect(`/${lang}/login?next=/${lang}/workspace`);
  }
  if (identityResult.status === "unavailable") {
    return <main className="mx-auto grid min-h-svh max-w-xl content-center px-page-gutter py-section"><h1 className="text-title font-bold">{t("temporaryFailure")}</h1></main>;
  }
  if (!identityResult.identity.accountActive) {
    return <main className="mx-auto grid min-h-svh max-w-xl content-center px-page-gutter py-section"><h1 className="text-title font-bold">{t("accountUnavailable")}</h1></main>;
  }

  const result = await resolveAuthorizedWorkspaceEntryResult(identityResult.identity, supabaseIdentityProvider);
  if (result.status === "authorized") redirect(`/${lang}${result.workspace.href}`);

  const message = result.status === "unavailable" ? t("temporaryFailure") : t("workspaceUnavailable");
  return <main className="mx-auto grid min-h-svh max-w-xl content-center px-page-gutter py-section"><h1 className="text-title font-bold">{message}</h1></main>;
}

export function generateMetadata() {
  return { robots: { index: false, follow: false } };
}
