import type {
  AuthorizationContext,
  AuthorizationDecision,
  WorkspaceRoute,
  WorkspaceId,
} from "./authorization";
import {
  hasActiveRole,
  hasEveryPermission,
  WORKSPACE_ENTRY_PERMISSIONS,
  WORKSPACE_ROUTES,
  ownsResource,
  WORKSPACE_ROLES,
} from "./authorization";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isSupabaseSessionError } from "./identity.server";

export type { AuthorizationContext } from "./authorization";

export type AuthorizationIdentityProvider = {
  resolve(): Promise<AuthorizationContext | null>;
};

const unavailableIdentityProvider: AuthorizationIdentityProvider = {
  async resolve() {
    return null;
  },
};

export async function resolveWorkspaceAccess(
  workspace: WorkspaceId,
  provider: AuthorizationIdentityProvider = unavailableIdentityProvider,
): Promise<AuthorizationDecision> {
  const context = await provider.resolve();
  if (!context) {
    return {
      allowed: false,
      reason: "backend_contract_required",
    };
  }
  if (!context.userId.trim()) {
    return { allowed: false, reason: "unauthenticated" };
  }
  if (!context.accountActive) {
    return { allowed: false, reason: "account_restricted" };
  }
  if (!context.userId) {
    return { allowed: false, reason: "unauthenticated" };
  }
  if (!hasActiveRole(context, WORKSPACE_ROLES[workspace])) {
    return { allowed: false, reason: "workspace_not_authorized" };
  }
  return { allowed: true, context };
}

export async function requirePermissions(
  context: AuthorizationContext,
  permissions: readonly string[],
): Promise<AuthorizationDecision> {
  if (!context.userId.trim()) {
    return { allowed: false, reason: "unauthenticated" };
  }
  if (!context.accountActive) {
    return { allowed: false, reason: "account_restricted" };
  }
  if (!hasEveryPermission(context, permissions)) {
    return { allowed: false, reason: "workspace_not_authorized" };
  }
  return { allowed: true, context };
}

export async function requireLivePermissions(
  permissions: readonly string[],
  provider: AuthorizationIdentityProvider = unavailableIdentityProvider,
): Promise<AuthorizationDecision> {
  if (permissions.length === 0 || permissions.some((permission) => !permission.trim())) {
    return { allowed: false, reason: "workspace_not_authorized" };
  }

  const context = await provider.resolve();
  if (!context) {
    return { allowed: false, reason: "backend_contract_required" };
  }
  if (!context.userId.trim()) {
    return { allowed: false, reason: "unauthenticated" };
  }
  if (!context.accountActive) {
    return { allowed: false, reason: "account_restricted" };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return { allowed: false, reason: "backend_contract_required" };
  }
  const { data: session, error: sessionError } = await supabase.auth.getClaims();
  if (sessionError) {
    return isSupabaseSessionError(sessionError)
      ? { allowed: false, reason: "unauthenticated" }
      : { allowed: false, reason: "backend_contract_required" };
  }
  if (
    typeof session?.claims?.sub !== "string" ||
    session.claims.sub !== context.userId
  ) {
    return { allowed: false, reason: "unauthenticated" };
  }

  for (const permission of permissions) {
    const { data, error } = await supabase.rpc("has_permission", {
      _permission: permission,
    });
    if (error) {
      return { allowed: false, reason: "backend_contract_required" };
    }
    if (data !== true) {
      return { allowed: false, reason: "workspace_not_authorized" };
    }
  }

  return { allowed: true, context };
}

export function resolveAuthorizedWorkspaces(
  context: AuthorizationContext,
): readonly WorkspaceRoute[] {
  if (!context.accountActive || !context.userId.trim()) return [];
  return WORKSPACE_ROUTES.filter((workspace) => {
    if (workspace.id !== "customer" && workspace.id !== "admin") return false;
    return hasActiveRole(context, WORKSPACE_ROLES[workspace.id]);
  });
}

/**
 * Selects the first implemented workspace whose role eligibility is met AND
 * whose required effective permission passes the trusted server-side
 * `has_permission` RPC check. Roles nominate candidates; the RPC authorizes.
 * Fail-closed: any missing identity, claims-subject mismatch, RPC error or
 * denied permission excludes the candidate. Returns null when no workspace
 * is authorized so callers can surface a safe, localized state instead of
 * falling back to an unauthorized destination.
 */
export async function resolveAuthorizedWorkspaceEntry(
  context: AuthorizationContext,
  provider: AuthorizationIdentityProvider = unavailableIdentityProvider,
): Promise<WorkspaceRoute | null> {
  const result = await resolveAuthorizedWorkspaceEntryResult(context, provider);
  return result.status === "authorized" ? result.workspace : null;
}

export type AuthorizedWorkspaceEntryResult =
  | { status: "authorized"; workspace: WorkspaceRoute }
  | { status: "denied" }
  | { status: "unauthenticated" }
  | { status: "unavailable" };

export async function resolveAuthorizedWorkspaceEntryResult(
  context: AuthorizationContext,
  provider: AuthorizationIdentityProvider = unavailableIdentityProvider,
): Promise<AuthorizedWorkspaceEntryResult> {
  let unavailable = false;
  let unauthenticated = false;

  for (const candidate of resolveAuthorizedWorkspaces(context)) {
    if (candidate.id !== "customer" && candidate.id !== "admin") continue;
    try {
      const permissionAccess = await requireLivePermissions(
        WORKSPACE_ENTRY_PERMISSIONS[candidate.id],
        provider,
      );
      if (permissionAccess.allowed) {
        return { status: "authorized", workspace: candidate };
      }
      if (permissionAccess.reason === "backend_contract_required") {
        unavailable = true;
      } else if (permissionAccess.reason === "unauthenticated") {
        unauthenticated = true;
      }
    } catch {
      unavailable = true;
    }
  }

  if (unavailable) return { status: "unavailable" };
  if (unauthenticated) return { status: "unauthenticated" };
  return { status: "denied" };
}

export type WorkspaceSwitchDecision =
  | { allowed: true; destination: string }
  | Extract<AuthorizationDecision,
      { allowed: false }>;

export async function resolveWorkspaceSwitch(
  destination: unknown,
  locale: unknown,
  provider: AuthorizationIdentityProvider = unavailableIdentityProvider,
): Promise<WorkspaceSwitchDecision> {
  if (
    typeof destination !== "string" ||
    !Object.hasOwn(WORKSPACE_ROLES, destination)
  ) {
    return {
      allowed: false,
      reason: "workspace_not_authorized",
    };
  }

  const workspace = destination as WorkspaceId;
  const route = WORKSPACE_ROUTES.find((item) => item.id === workspace);
  if (!route || !Object.hasOwn(WORKSPACE_ENTRY_PERMISSIONS, workspace)) {
    return { allowed: false, reason: "workspace_not_authorized" };
  }

  const access = await resolveWorkspaceAccess(workspace, provider);
  if (!access.allowed) return access;

  const permissionAccess = await requireLivePermissions(
    WORKSPACE_ENTRY_PERMISSIONS[workspace as keyof typeof WORKSPACE_ENTRY_PERMISSIONS],
    provider,
  );
  if (!permissionAccess.allowed) return permissionAccess;

  const safeLocale = locale === "en" ? "en" : "am";
  return {
    allowed: true,
    destination: `/${safeLocale}${route.href}`,
  };
}

export function requireOwnership(
  context: AuthorizationContext,
  ownerUserId: string | null | undefined,
): boolean {
  return ownsResource(context, ownerUserId);
}
