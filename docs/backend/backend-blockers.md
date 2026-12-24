# ZIKA Backend Compatibility Blockers

## Current repository state

- Supabase SSR and client packages are now locally installed.
- Public Supabase environment names are configured locally.
- No generated Database types exist.
- The Phase 3 identity provider is wired to the verified profile, role and
  direct-permission contracts; effective permission checks use the live RPC.

## LIVE read-only inspection

Workspace MCP config targets project `cvjzxkfdeyseqatdsept` with
`read_only=true`. The initial SQL identity query succeeded on database
`postgres` as `supabase_read_only_user` on 2026-12-24.

## Required consequence

The LIVE profile/RBAC/RLS/grant/function/trigger contracts described in the
current Phase 3 report are catalog-verified. Normal authenticated-user RLS
behavior, email provider settings, and tenant isolation remain unverified.

No LIVE write occurred.

## Phase 3 local implementation boundary

- Supabase SSR browser/server clients and a claims-based Auth session adapter
  exist locally; session refresh runs in the Next.js proxy.
- Private dashboard and admin routes call a deny-by-default server-side
  workspace guard before rendering private workspace content.
- Claims subject is matched against the LIVE canonical `profiles.id`; status
  and global role/direct-permission assignments use verified columns.
- Active roles are filtered by status, revocation, expiry and global scope.
- Effective permissions use authenticated `has_permission(text)` RPC checks;
  the manager-gated role-permission tables are not exposed as general reads.
- Authenticated-user RLS outcomes remain unverified because the catalog role
  has `BYPASSRLS=true`.
- Login, registration, recovery, reset, callback and logout are wired to
  Supabase Auth locally, but no real provider workflow was exercised here.
- Implemented workspace navigation includes only current customer/Admin
  destinations and route guards independently revalidate access. Authenticated
  browser switching remains unverified.
- Owner fields/FKs and selected policies are verified. No tenant/workspace
  scope target relation was found, so tenant isolation remains blocked.

## Historical failed LIVE read-only attempts

Attempted on 2026-12-23:

- Project reference: `cvjzxkfdeyseqatdsept`
- Project name: `zika`
- Region: `eu-west-3`
- Status: `ACTIVE_HEALTHY`
- PostgreSQL: `17.12.0.002`
- Read-only SQL attempt: failed before query execution with
  `28P01: password authentication failed for user "postgres"`.

No catalog, table, column, relationship, role, permission, RLS policy, grant,
function or trigger evidence was obtained from this attempt. No LIVE write
occurred.

## Latest read-only MCP attempt

Attempted again on 2026-12-23:

- MCP read-only transport initialization failed while opening the
  project read-only endpoint.
- No catalog, table, column, policy, grant, function or trigger evidence was
  returned.
- No LIVE write occurred.

## Phase 3 closure read-only attempt — 2026-12-24

- Supabase project discovery found `zika` at
  `cvjzxkfdeyseqatdsept` and confirmed status `ACTIVE_HEALTHY`.
- `list_tables` read-only access failed with password authentication for
  `supabase_read_only_user`.
- `list_migrations` read-only access failed with password authentication for
  `postgres`.
- No table, column, view, function, trigger, RLS policy, grant, role assignment,
  profile status, permission assignment or ownership relationship was returned.
- No Supabase write or mutation was attempted.

## Current LIVE verification — 2026-12-24

- `public`: 103 tables; `private`: 6 tables. RLS is enabled on all 109; FORCE
  RLS is enabled on 26 public and all 6 private tables.
- `profiles.id` is the primary key and FK to `auth.users.id`; profile statuses
  are `active`, `suspended`, `deactivated`. Signup trigger creates profile and
  default active customer role.
- `roles` has 18 live roles; `permissions` has 118 codes; `role_permissions`
  has 205 mappings. Six currently effective global role assignments span five
  users. Five profiles are active.
- RBAC tables have authenticated SELECT policies/grants; assignment table
  policies restrict ordinary reads to own assignments. `anon` has no effective
  table privileges on the six RBAC tables.
- `has_role(text)` and `has_permission(text)` overloads are stable
  SECURITY DEFINER, owned by postgres, use an empty search path and are
  executable by authenticated but not anon. Trigger helpers and audit writer
  were inspected; their search path is empty and authenticated users cannot
  execute the audit writer directly.
- Explicit owner FKs/policies were verified for builder sites, business
  listings and vendor stores. No tenant/workspace/org ID columns or scope-ID
  foreign-key targets were found in inspected public schema.
- `supabase_read_only_user` has SELECT on all 109 app tables and no table
  mutation privileges or schema CREATE. It has `BYPASSRLS=true`.

## Exact external evidence required

To move the remaining items from BLOCKED to VERIFIED:

1. Approved test identity for authenticated browser and RLS behavior.
2. Provider email-confirmation and redirect allowlist configuration evidence.
3. Owner decision on tenant/workspace isolation because no matching schema
  relationship was found.
4. Safe isolated test identities for cross-user ownership and IDOR checks,
   without creating or modifying real accounts.
