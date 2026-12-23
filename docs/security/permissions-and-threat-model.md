# ZIKA Phase 2 Permissions and Threat Model

## Phase 2 boundary

The dashboard and admin routes are static blocked states. They are not
authorization evidence.

## Required Phase 3 controls

- Authenticated session enforcement.
- Account status checks.
- Role and permission resolution.
- Resource ownership and tenant scope.
- Server-side route/action guards.
- Database grants and RLS.
- Audit behavior.

## Threat rules

- Frontend navigation visibility is not authorization.
- Page configuration is declarative only.
- No private data is exposed by Phase 2 shells.
- No auth/RBAC system is introduced in Phase 2.
