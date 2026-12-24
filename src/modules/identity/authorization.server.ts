import type {
  AuthorizationContext,
  AuthorizationDecision,
  WorkspaceRoute,
  WorkspaceId,
} from "./authorization";
import {
  hasActiveRole,
  hasEveryPermission,
  WORKSPACE_ROUTES,
  ownsResource,
  WORKSPACE_ROLES,
} from "./authorization";
import { createSupabaseServerClient } from "@/lib/supabase/server";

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
  if (
    sessionError ||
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
  return WORKSPACE_ROUTES.filter((workspace) =>
    hasActiveRole(context, WORKSPACE_ROLES[workspace.id]),
  );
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
  const access = await resolveWorkspaceAccess(workspace, provider);
  if (!access.allowed) return access;

  const route = WORKSPACE_ROUTES.find((item) => item.id === workspace);
  if (!route) {
    return {
      allowed: false,
      reason: "workspace_not_authorized",
    };
  }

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
