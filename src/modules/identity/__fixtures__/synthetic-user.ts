import type { AuthorizationContext } from "../authorization";

export const SYNTHETIC_USER = Object.freeze({
  id: "phase3-synthetic-user-001",
  email: "phase3-user@example.test",
});

export const SYNTHETIC_CUSTOMER_CONTEXT: AuthorizationContext = Object.freeze({
  userId: SYNTHETIC_USER.id,
  accountActive: true,
  roles: Object.freeze([{ role: "customer" as const, active: true }]),
  permissions: Object.freeze(["profiles.read_self"]),
});

export const SYNTHETIC_ADMIN_CONTEXT: AuthorizationContext = Object.freeze({
  userId: SYNTHETIC_USER.id,
  accountActive: true,
  roles: Object.freeze([{ role: "admin" as const, active: true }]),
  permissions: Object.freeze(["admin.analytics.read"]),
});
