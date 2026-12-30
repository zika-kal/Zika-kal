# ZIKA Phase 2 Issue Register

The original issue statements below preserve their recorded history. Their
current disposition is summarized at the end of this file and supersedes any
earlier status that predates the 2026-12-24 LIVE read-only verification.

## I-001 — LIVE Supabase read-only inspection unavailable

Status: **BLOCKED**

Evidence:

- Supabase project `cvjzxkfdeyseqatdsept` is `ACTIVE_HEALTHY`.
- Read-only `list_tables` failed with password authentication for
  `supabase_read_only_user`.
- Repository source contains no local Supabase client or generated database
  types.

Impact:

- Backend contract mapping and generated Database types cannot be verified.
- Phase 2 backend compatibility remains blocked.

Required action:

- Restore/authorize read-only Supabase inspection through the approved MCP or
  separate read-only interface.

## I-002 — Radix interaction verification unavailable

Status: **BLOCKED**

Evidence:

- Existing routes do not mount DropdownMenu, Popover, Tabs, Tooltip or Dialog.
- Existing tests use server-rendered static markup.
- Playwright browser-provider packages and DOM test environments are not
  installed.

Impact:

- Keyboard, Escape, arrow-key, focus trap/restoration and disabled-item
  behavior cannot be claimed as verified.

Required action:

- Mount a representative component fixture in an approved test surface or
  add an approved browser test provider.

## I-003 — Authentication/RBAC remains Phase 3

Status: **DEFERRED**

Evidence:

- Dashboard/admin routes show static `BLOCKED` states.
- No server-side auth/RBAC implementation exists in the repository.

Impact:

- Private routes are not authorization-complete.

Required action:
- Phase 3 identity/RBAC implementation with server-side guards.

## I-004 — Supabase identity and role contract unavailable

Status: **BLOCKED**

Evidence:

- No local Supabase client or generated Database types exist.
- `.env` contains no Supabase URL or key variable.
- No verified profile, account-status, role-assignment or permission
  relationship is available locally.
- LIVE read-only Supabase catalog inspection previously failed
  authentication.

Implemented safely:

- A centralized, deny-by-default workspace authorization contract.
- Server-route guards for the existing dashboard and admin routes.
- Private navigation entries removed from the public navigation.
- Unit tests for missing provider, restricted accounts, inactive roles and
  active role authorization.

Impact:

- Registration, login, logout, recovery, session refresh, real profile
  reconciliation and effective-permission resolution are not implemented.
- The private dashboard and admin routes remain fail-closed.
- Workspaces cannot be claimed as verified against real accounts.

Required action:

- Restore an authorized read-only Supabase contract view and provide the
  verified auth/profile/role/permission integration contract.
- Separately approve any required dependency and LIVE configuration.

Historical note: The authentication workflows and claims-based Supabase
session adapter were added locally after this issue was first recorded. The
remaining unverified identity/RBAC contract and deny-by-default workspace
behavior are tracked in I-005; this issue's earlier statement that auth flows
were not implemented is no longer current.

## I-005 — Supabase SDK integrated but LIVE RBAC remains unavailable

Status: **BLOCKED**

Evidence:

- `@supabase/ssr` and `@supabase/supabase-js` are installed.
- Public URL and publishable-key environment names are configured.
- Browser, server, callback and session-refresh clients are implemented.
- The identity provider deliberately returns no identity context until the
  canonical profile/account-status/role contract is verified.
- Latest read-only MCP initialization failed before catalog access.

Impact:

- Login and account workflows can connect to Supabase but workspace
  authorization remains deny-by-default.
- No role assignment or fine-grained permission can be claimed verified.

Required action:

- Restore read-only catalog access.
- Verify exact profile, status, role, permission, RLS and grant contracts.

## I-006 — LIVE workspace membership and ownership remain unavailable

Status: **BLOCKED**

Evidence:

- The Supabase project is `ACTIVE_HEALTHY`, but read-only catalog access
  failed authentication for `supabase_read_only_user`.
- Migration listing failed authentication for `postgres`.
- No profile, account-status, role, permission, membership, owner or tenant
  relationship was obtained.
- Repository workspace switching and generic ownership helpers use synthetic
  authorization contexts only.

Impact:

- Workspace switching is not verified against real role assignments.
- Dashboard/admin access is not verified against actual user permissions.
- Resource ownership and tenant isolation are not verified against real
  columns, relationships or RLS policies.
- Cross-user and cross-tenant IDOR testing cannot be performed safely.

Required action:

- Restore an authorized read-only database view.
- Verify the exact profile/status/role/permission/membership/ownership
  contracts and RLS/grant behavior.
- Provide safe disposable identities for isolated integration testing.

## Current disposition — 2026-12-24

- **I-001 — RESOLVED for catalog inspection.** Workspace MCP targets the
  authorized project with `read_only=true`; the identity SQL test and catalog
  reads succeeded. Generated database types are still absent.
- **I-002 — BLOCKED.** No automated Radix interaction/accessibility harness is
  installed; this is separate from the Phase 3 route/auth checks.
- **I-003 — PARTIALLY IMPLEMENTED.** Auth flows, server identity resolution,
  role-based dashboard/Admin guards and destination filtering now exist.
  Approved authenticated runtime, email and browser-session tests remain
  blocked.
- **I-004 — CONTRACT VERIFIED; INTEGRATED.** Live `profiles`, `roles`,
  `permissions`, `role_permissions`, `user_roles` and `user_permissions`
  contracts were inspected; server resolution now uses the verified status,
  scope, expiry and revocation fields. This is not proof of normal-user RLS.
- **I-005 — PARTIALLY RESOLVED.** Live role codes match local authorization
  types; effective permissions are checked through authenticated
  `has_permission(text)`. The SQL catalog role has `BYPASSRLS=true`, and no
  approved test identity was available to validate these reads in a browser.
- **I-006 — PARTIALLY VERIFIED / BLOCKED.** Owner fields, foreign keys and
  selected owner policies were inspected. No tenant/workspace IDs or scope
  targets were found in the inspected public schema. Cross-user IDOR and
  tenant-isolation runtime checks require an owner-approved model and safe
  test identities.

## I-007 — Phase 5 customer data integration unavailable

Status: **UI COMPLETE — BLOCKED**

Evidence:

- The 15 customer workspace routes and order-detail route now have complete
  page-specific UI in the repository.
- No verified typed repositories or approved API actions were available for
  orders, wishlist, addresses, downloads, learning, services/projects,
  memberships, profile, requests, support, notifications or settings.
- A live authenticated test identity and runtime RLS evidence remain unavailable
  for customer owner-scoped operations.

Impact:

- Customer datasets correctly render empty or blocked states.
- Mutations are disabled or submit locally with a truthful backend-blocked
  result; they do not claim success.
- LIVE cross-user ownership and IDOR behavior cannot be claimed.

Required action:
- Restore owner-approved read-only contract verification for the exact customer
  tables and RPCs.
- Add typed repositories/server actions only after exact contracts are verified.
- Re-run an approved isolated authenticated test identity through UI and RLS
  integration.

Repository-local UI update — 2026-12-30:

- Distinct customer page layouts now cover all 15 routes and order detail.
- Backend-dependent controls are disabled or explicitly blocked.
- Address and support forms include complete accessible field structures and
  client-side support validation.
- Localized metadata, EN/AM key parity and existing theme controls are preserved.
- No backend operation or LIVE data behavior is marked verified.
