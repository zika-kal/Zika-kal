import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DashboardShell } from "@/components/shells/workspace-shell";
import { CustomerWorkspacePage } from "@/components/customer-workspace/customer-workspace-page";
import { PermissionDeniedState } from "@/components/ui/ui-state";
import { isLocale } from "@/i18n/locales";
import { requireLivePermissions, resolveWorkspaceAccess } from "@/modules/identity/authorization.server";
import { WORKSPACE_ENTRY_PERMISSIONS } from "@/modules/identity/authorization";
import { supabaseIdentityProvider } from "@/modules/identity/identity.server";
import { dashboardPageMetadata } from "./dashboard-metadata";

export default async function DashboardPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const workspaceAccess = await resolveWorkspaceAccess("customer", supabaseIdentityProvider);
  if (!workspaceAccess.allowed) return <PermissionDeniedState />;
  const permissionAccess = await requireLivePermissions(
    WORKSPACE_ENTRY_PERMISSIONS.customer,
    supabaseIdentityProvider,
  );
  if (!permissionAccess.allowed) return <PermissionDeniedState />;
  return (
    <DashboardShell lang={lang} context={workspaceAccess.context}>
      <CustomerWorkspacePage pageId="overview" />
    </DashboardShell>
  );
}

export async function generateMetadata({
  params,
}: {
  params?: Promise<{ lang: string }>;
} = {}): Promise<Metadata> {
  const lang = params ? (await params).lang : "en";
  return dashboardPageMetadata(lang, "overview");
}
