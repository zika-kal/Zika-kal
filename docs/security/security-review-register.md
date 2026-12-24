# ZIKA Security Review Register

## Phase 2 — Historical blocker

Status: **BLOCKED — LIVE SECURITY INSPECTION UNAVAILABLE**

The read-only Supabase MCP authentication failure prevented verification of
current grants, RLS, RPCs, functions, triggers and storage policies.

No security control was weakened and no LIVE backend change occurred.

## Phase 3 — Historical LIVE inspection failures

Status: **BLOCKED — READ-ONLY DATABASE ACCESS UNAVAILABLE**

An authorized read-only Supabase connection is required to inspect identity,
profile, role, permission, policy, grant, function and trigger contracts.
The project is reachable and reports `ACTIVE_HEALTHY`, but the SQL read attempt
failed with PostgreSQL password authentication for `postgres`.

The current local implementation remains fail-closed and does not use a
guessed Supabase schema or role/permission code.

The latest re-attempt failed during MCP transport initialization. No LIVE
catalog or security-contract evidence was obtained.

These statements record earlier attempts only. The read-only SQL connection
was subsequently restored and catalog evidence is recorded below.

## Phase 3 — Local authentication and session review
## Phase 3 — Local authentication and session review (historical)

Status: **LOCAL FIXES IMPLEMENTED — LIVE AUTHORIZATION BLOCKED**

Local issues identified and fixed:

- Session refresh now updates both the incoming request cookies and the
  localized Next.js proxy response.
- Password recovery links now pass through the PKCE callback before rendering
  the password-update screen.
- Signup and recovery callback origins are checked against the request host.
- Callback destinations reject non-internal redirects and callback failures
  return generic localized errors.
- Password updates independently verify Supabase claims in the Server Action.
- Logout no longer redirects as if successful when Supabase reports an error
  or client configuration is unavailable.

Evidence: focused Vitest coverage for refreshed cookie propagation, callback
exchange/redirect handling, external-origin rejection, authenticated password
updates, and logout outcomes. These tests use mocked Supabase clients and do
not verify LIVE provider behavior, account status, RBAC, RLS, ownership or
tenant isolation.

## Phase 3 — Repository authorization hardening

Status: **LOCAL DENY-BY-DEFAULT TESTS PASS — LIVE SECURITY NOT VERIFIED**

Local safeguards completed:

- Empty permission requirements fail closed.
- Missing user identity fails authentication.
- Restricted accounts expose no authorized workspace.
- Inactive roles do not grant workspace access.
- Workspace switching revalidates through the identity provider.
- Malformed and cross-workspace destinations are rejected.
- Ownership checks require matching canonical identity.
- Tenant membership checks reject missing users and missing membership lists.
- Browser-supplied roles are not accepted by the authorization helpers.

Evidence: Vitest authorization tests cover active/inactive roles,
admin separation, missing permissions, workspace resolution, workspace
switching, ownership, tenant membership and malformed redirects. No LIVE
Supabase test identity or verified ownership contract was available, so
cross-user, cross-tenant and RLS behavior remain NOT VERIFIED.

## Phase 3 — LIVE identity/RBAC review — 2026-12-24

Status: **CATALOG VERIFIED — AUTHENTICATED RLS/RUNTIME NOT VERIFIED**

Verified catalog facts:

- RLS is enabled on all 103 `public` and 6 `private` tables; FORCE RLS is set
  on 26 public and all 6 private tables.
- `profiles.id` is the primary key/FK to `auth.users.id`. The profile status
  check is `active`, `suspended` or `deactivated`; own-row SELECT/UPDATE is
  enforced and the profile trigger blocks client changes to protected fields.
- `user_roles` and `user_permissions` are self-readable by authenticated users;
  their SELECT policies compare `auth.uid()` with `user_id` or require the
  related manager permission. `roles` is readable by authenticated users;
  `role_permissions` and `permissions` are manager-gated.
- Authenticated table grants on the six RBAC tables are SELECT only. The
  profile/user assignment policies, helper functions and route guards remain
  separate enforcement layers.
- `has_role(text)` and both `has_permission` overloads are stable
  `SECURITY DEFINER`, owned by `postgres`, with `search_path=""` and schema-
  qualified references. Authenticated has EXECUTE; anon does not. The
  permission helper checks `auth.uid()`, active profile, status, revocation,
  expiry and global/scope matching.
- Signup trigger `handle_new_user()` inserts one profile and an active customer
  assignment with conflict protection. Auth email changes synchronize profile
  email. Relevant trigger functions and `write_audit_log` are also
  `SECURITY DEFINER` with empty search path; trigger functions are not directly
  executable by anon/authenticated, and `write_audit_log` is not executable by
  authenticated users.
- Owner policies for builder sites, business listings and vendor stores
  compare owner IDs to `auth.uid()`; their owner columns reference profiles.
  No tenant/workspace identifier or scope-target relationship was found.

Security classification:

- **NO ISSUE FOUND from catalog review:** the inspected identity helpers use
  explicit schema qualification, fixed empty search paths, caller identity and
  active/revocation/expiry checks; anon cannot execute them.
- **HARDENING:** frontend role allowlist now exactly matches the LIVE 18 roles;
- **HARDENING:** frontend role allowlist now exactly matches the LIVE 18 roles;
  unsupported product role `platform_owner` grants nothing. Dashboard and
  Admin server routes call the authenticated boolean permission RPC instead of
  reading manager-gated mapping tables. Route denial is mock-tested; LIVE
  authenticated allow/deny is not.
- **NOT VERIFIED:** actual authenticated PostgREST RLS outcomes, real session
  persistence/auth, cross-user owner denial, and tenant isolation. The MCP SQL
  role has `BYPASSRLS=true`; no approved test identity was supplied.
- **NEEDS OWNER DECISION:** no tenant/workspace model or target relation exists
  in the inspected public schema, despite product requirements for those
  isolation boundaries. No LIVE change was made or proposed for execution.
