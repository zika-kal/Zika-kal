import {
  isAuthError,
  isAuthSessionMissingError,
} from "@supabase/supabase-js";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type {
  AuthorizationContext,
  AuthorizationIdentityProvider,
} from "./authorization.server";
import { ZIKA_ROLES, type ZikaRole } from "./authorization";

type ProfileRow = {
  id: string;
  account_status: "active" | "suspended" | "deactivated";
};

type RoleRow = {
  role_code: string;
  status: string;
  scope_type: string | null;
  scope_id: string | null;
  expires_at: string | null;
  revoked_at: string | null;
};

type PermissionRow = {
  permission_code: string;
  scope_type: string | null;
  scope_id: string | null;
  expires_at: string | null;
  revoked_at: string | null;
};

export type SupabaseIdentityResolution =
  | { status: "resolved"; identity: AuthorizationContext }
  | { status: "unauthenticated" }
  | { status: "unavailable" };

const SESSION_ERROR_CODES = new Set([
  "bad_jwt",
  "session_expired",
  "session_not_found",
  "refresh_token_not_found",
  "refresh_token_already_used",
]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isRole(value: unknown): value is ZikaRole {
  return typeof value === "string" &&
    (ZIKA_ROLES as readonly string[]).includes(value);
}

function isUnexpired(expiresAt: string | null): boolean {
  if (expiresAt === null) return true;
  const timestamp = Date.parse(expiresAt);
  return Number.isFinite(timestamp) && timestamp > Date.now();
}

function isProfileRow(value: unknown): value is ProfileRow {
  return isRecord(value) &&
    typeof value.id === "string" &&
    (value.account_status === "active" ||
      value.account_status === "suspended" ||
      value.account_status === "deactivated");
}

export function isSupabaseSessionError(error: unknown): boolean {
  return isAuthSessionMissingError(error) ||
    (isAuthError(error) &&
      (error.status === 401 || SESSION_ERROR_CODES.has(error.code ?? "")));
}

function isRoleRow(value: unknown): value is RoleRow {
  return isRecord(value) &&
    typeof value.role_code === "string" &&
    typeof value.status === "string" &&
    (value.scope_type === null || typeof value.scope_type === "string") &&
    (value.scope_id === null || typeof value.scope_id === "string") &&
    (value.expires_at === null || typeof value.expires_at === "string") &&
    (value.revoked_at === null || typeof value.revoked_at === "string");
}

function isPermissionRow(value: unknown): value is PermissionRow {
  return isRecord(value) &&
    typeof value.permission_code === "string" &&
    (value.scope_type === null || typeof value.scope_type === "string") &&
    (value.scope_id === null || typeof value.scope_id === "string") &&
    (value.expires_at === null || typeof value.expires_at === "string") &&
    (value.revoked_at === null || typeof value.revoked_at === "string");
}

export async function resolveSupabaseIdentity(): Promise<SupabaseIdentityResolution> {
  try {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return { status: "unavailable" };

    const { data, error } = await supabase.auth.getClaims();
    const userId = data?.claims?.sub;
    if (error) {
      return isSupabaseSessionError(error)
        ? { status: "unauthenticated" }
        : { status: "unavailable" };
    }
    if (typeof userId !== "string" || !userId.trim()) {
      return { status: "unauthenticated" };
    }

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("id, account_status")
      .eq("id", userId)
      .maybeSingle();

    if (profileError || !isProfileRow(profile) || profile.id !== userId) {
      return { status: "unavailable" };
    }

    if (profile.account_status !== "active") {
      return {
        status: "resolved",
        identity: {
          userId,
          accountActive: false,
          roles: [],
          permissions: [],
        },
      };
    }

    const [roleResult, permissionResult] = await Promise.all([
      supabase
        .from("user_roles")
        .select("role_code, status, scope_type, scope_id, expires_at, revoked_at")
        .eq("user_id", userId),
      supabase
        .from("user_permissions")
        .select("permission_code, scope_type, scope_id, expires_at, revoked_at")
        .eq("user_id", userId),
    ]);

    if (roleResult.error || permissionResult.error) {
      return { status: "unavailable" };
    }

    const roles = (Array.isArray(roleResult.data) ? roleResult.data : [])
      .filter(isRoleRow)
      .filter(
        (row): row is RoleRow & { role_code: ZikaRole } =>
          isRole(row.role_code),
      )
      .map((row) => ({
        role: row.role_code,
        active: row.status === "active" &&
          row.revoked_at === null &&
          isUnexpired(row.expires_at) &&
          row.scope_type === null &&
          row.scope_id === null,
      }));

    const permissions = (Array.isArray(permissionResult.data)
      ? permissionResult.data
      : [])
      .filter(isPermissionRow)
      .filter((row) =>
        row.revoked_at === null &&
        isUnexpired(row.expires_at) &&
        row.scope_type === null &&
        row.scope_id === null
      )
      .map((row) => row.permission_code);

    return {
      status: "resolved",
      identity: {
        userId,
        accountActive: true,
        roles,
        permissions: [...new Set(permissions)],
      },
    };
  } catch {
    return { status: "unavailable" };
  }
}

export const supabaseIdentityProvider: AuthorizationIdentityProvider = {
  async resolve(): Promise<AuthorizationContext | null> {
    const result = await resolveSupabaseIdentity();
    return result.status === "resolved" ? result.identity : null;
  },
};

export async function resolveSupabaseSession() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;
  const { data, error } = await supabase.auth.getClaims();
  if (error || !data?.claims?.sub) return null;
  return data.claims;
}
