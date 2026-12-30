import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { DashboardShell } from "@/components/shells/workspace-shell";
import { PermissionDeniedState } from "@/components/ui/ui-state";
import { isLocale } from "@/i18n/locales";
import {
  requireLivePermissions,
  resolveWorkspaceAccess,
} from "@/modules/identity/authorization.server";
import { WORKSPACE_ENTRY_PERMISSIONS } from "@/modules/identity/authorization";
import { supabaseIdentityProvider } from "@/modules/identity/identity.server";

export default async function DashboardLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const workspaceAccess = await resolveWorkspaceAccess(
    "customer",
    supabaseIdentityProvider,
  );
  if (!workspaceAccess.allowed) return <PermissionDeniedState />;

  const permissionAccess = await requireLivePermissions(
    WORKSPACE_ENTRY_PERMISSIONS.customer,
    supabaseIdentityProvider,
  );
  if (!permissionAccess.allowed) return <PermissionDeniedState />;

  return (
    <DashboardShell lang={lang} context={workspaceAccess.context}>
      {children}
    </DashboardShell>
  );
}
