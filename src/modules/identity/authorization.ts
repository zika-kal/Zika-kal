export const ZIKA_ROLES = [
  "admin",
  "customer",
  "content_admin",
  "finance_admin",
  "vendor",
  "freelancer",
  "affiliate",
  "student",
  "instructor",
  "business_owner",
  "developer",
  "moderator",
  "security_admin",
  "support_agent",
  "support_admin",
  "super_admin",
  "platform_owner",
  "user_admin",
  "vendor_admin",
] as const;

export type ZikaRole = (typeof ZIKA_ROLES)[number];

export type WorkspaceId =
  | "customer"
  | "vendor"
  | "freelancer"
  | "affiliate"
  | "student"
  | "instructor"
  | "business_owner"
  | "developer"
  | "support_agent"
  | "moderator"
  | "admin";

export type RoleAssignment = {
  role: ZikaRole;
  active: boolean;
};

export type AuthorizationContext = {
  userId: string;
  accountActive: boolean;
  roles: readonly RoleAssignment[];
  permissions: readonly string[];
};

export type WorkspaceRoute = {
  id: WorkspaceId;
  href: string;
};

export type AuthorizationDecision =
  | { allowed: true; context: AuthorizationContext }
  | {
      allowed: false;
      reason:
        | "unauthenticated"
        | "account_restricted"
        | "workspace_not_authorized"
        | "backend_contract_required";
    };

export const WORKSPACE_ROLES: Readonly<Record<WorkspaceId, readonly ZikaRole[]>> =
  Object.freeze({
    customer: ["customer"],
    vendor: ["vendor"],
    freelancer: ["freelancer"],
    affiliate: ["affiliate"],
    student: ["student"],
    instructor: ["instructor"],
    business_owner: ["business_owner"],
    developer: ["developer"],
    support_agent: ["support_agent"],
    moderator: ["moderator"],
    admin: ["admin", "super_admin"],
  });

export const WORKSPACE_ENTRY_PERMISSIONS = Object.freeze({
  customer: Object.freeze(["profiles.read_self"]),
  admin: Object.freeze(["admin.analytics.read"]),
});

export const WORKSPACE_ROUTES: readonly WorkspaceRoute[] = Object.freeze([
  Object.freeze({ id: "customer", href: "/dashboard" }),
  Object.freeze({ id: "admin", href: "/admin" }),
]);

export function hasActiveRole(
  context: AuthorizationContext,
  roles: readonly ZikaRole[],
): boolean {
  return context.roles.some(
    (assignment) =>
      assignment.active && roles.some((role) => role === assignment.role),
  );
}

export function hasPermission(
  context: AuthorizationContext,
  permission: string,
): boolean {
  return context.permissions.includes(permission);
}

export function hasEveryPermission(
  context: AuthorizationContext,
  permissions: readonly string[],
): boolean {
  if (permissions.length === 0) return false;
  return permissions.every((permission) => hasPermission(context, permission));
}

export function ownsResource(
  context: AuthorizationContext,
  ownerUserId: string | null | undefined,
): boolean {
  return Boolean(
    context.userId &&
      ownerUserId &&
      context.userId === ownerUserId,
  );
}

export function belongsToTenant(
  context: AuthorizationContext,
  tenantUserIds: readonly string[],
): boolean {
  if (!context.userId || tenantUserIds.length === 0) return false;
  return tenantUserIds.includes(context.userId);
}

export function isSafeInternalRedirect(
  destination: unknown,
): destination is string {
  if (
    typeof destination !== "string" ||
    !destination.startsWith("/") ||
    destination.startsWith("//") ||
    /[\\\u0000-\u0020\u007f]/u.test(destination)
  ) {
    return false;
  }

  try {
    const parsed = new URL(destination, "https://zika.invalid");
    return parsed.origin === "https://zika.invalid" &&
      parsed.pathname.startsWith("/") &&
      !parsed.pathname.startsWith("//");
  } catch {
    return false;
  }
}
