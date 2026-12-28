import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminShell } from "@/components/shells/workspace-shell";
import { BlockedState } from "@/components/ui/ui-state";
import { isLocale } from "@/i18n/locales";
import { resolvePageConfig } from "@/modules/page-management/page-config-resolver";
import {
  getComponentVariantPresentation,
  getPagePresentation,
} from "@/modules/page-management/page-ui";
import {
  requireLivePermissions,
  resolveWorkspaceAccess,
} from "@/modules/identity/authorization.server";
import { WORKSPACE_ENTRY_PERMISSIONS } from "@/modules/identity/authorization";
import { PermissionDeniedState } from "@/components/ui/ui-state";
import { supabaseIdentityProvider } from "@/modules/identity/identity.server";

export default async function AdminPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const workspaceAccess = await resolveWorkspaceAccess(
    "admin",
    supabaseIdentityProvider,
  );
  if (!workspaceAccess.allowed) {
    return <PermissionDeniedState />;
  }
  const permissionAccess = await requireLivePermissions(
    WORKSPACE_ENTRY_PERMISSIONS.admin,
    supabaseIdentityProvider,
  );
  if (!permissionAccess.allowed) return <PermissionDeniedState />;

  const resolvedPage = resolvePageConfig("admin.workspace");
  if (
    resolvedPage.config.design.shell !== "admin" ||
    resolvedPage.config.lifecycle !== "blocked"
  ) {
    notFound();
  }

  const section = resolvedPage.sections[0];
  if (!section) notFound();

  const pagePresentation = getPagePresentation(
    resolvedPage.page.values,
    resolvedPage.config.design.responsive,
  );
  const sectionPresentation = getPagePresentation(
    section.values,
    undefined,
    "section",
  );
  const variantPresentation = getComponentVariantPresentation(
    section.componentVariant,
  );
  const t = await getTranslations("Admin");

  return (
    <AdminShell lang={lang} context={workspaceAccess.context}>
      <section
        {...pagePresentation.dataAttributes}
        {...sectionPresentation.dataAttributes}
        {...variantPresentation.dataAttributes}
        className={`${pagePresentation.className} ${sectionPresentation.className} ${variantPresentation.className}`}
      >
        <h1 className="text-title font-bold">{t("title")}</h1>
        {section.componentVariant === "blocked" ||
        resolvedPage.config.lifecycle === "blocked" ? (
          <BlockedState />
        ) : null}
      </section>
    </AdminShell>
  );
}

export function generateMetadata(): Metadata {
  return {
    robots: {
      index: false,
      follow: false,
    },
  };
}
