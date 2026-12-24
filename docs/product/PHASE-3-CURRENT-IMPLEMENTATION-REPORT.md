# ZIKA Phase 3 — Current Implementation Report

## Execution Summary

Implemented locally:

- Supabase SSR browser/server client factories.
- Supabase session refresh in the Next.js proxy.
- Login, registration, password recovery, password reset and logout actions.
- Auth callback code exchange.
- Localized login, registration, recovery and account-security routes.
- Server-side Supabase claim/session resolution.
- Centralized deny-by-default role, permission, ownership and tenant helpers.
- Fail-closed dashboard/admin route guards.
- Same-origin callback construction and safe internal redirect validation.
- PKCE code exchange for signup and recovery; recovery reaches password reset.
- Session refresh cookies propagated to both the proxy response and downstream
  request.
- Password updates recheck the provider claims session in the Server Action.
- Logout failures are returned to the localized UI instead of reporting success.
- Public navigation removal of private workspace links.
- Localized English and Amharic authentication navigation and error states.

Preserved:

- Existing Phase 2 routes, shells, themes, typography and page configuration.
- Existing untracked and tracked user changes.
- Existing `preview` branch and HEAD.

## Repository Baseline

- Starting branch: `preview`.
- Starting HEAD: `cc1e59303359d160b683808741d00874f98817d5`.
- The worktree already contained tracked and untracked changes, including the
  Phase 3 implementation, reports, route matrix, package changes, localization
  and unrelated workspace edits. They were preserved and not reset, restored,
  stashed or cleaned.
- Initial `git status --short` (no staged entries):

```text
 M .vscode/mcp.json
 M docs/backend/backend-blockers.md
 M docs/implementation/issue-register.md
 M docs/implementation/phase-status.md
 M docs/security/security-review-register.md
 M messages/am.json
 M messages/en.json
 M package-lock.json
 M package.json
 M src/app/[lang]/admin/page.tsx
 M src/app/[lang]/dashboard/page.tsx
 M src/app/[lang]/route-integration.test.tsx
 M src/components/shells/shell-navigation.tsx
 M src/proxy.ts
?? .vscode/docs/
?? .vscode/settings.json
?? docs/implementation/phase-3-route-auth-matrix.md
?? docs/product/PHASE-3-CURRENT-IMPLEMENTATION-REPORT.md
?? docs/product/PHASE-3-PARTIAL-REPORT.md
?? docs/product/ZIKA-PHASE-3-IDENTITY-RBAC-WORKSPACE-ROU.md
?? src/app/[lang]/account/
?? src/app/[lang]/auth/
?? src/app/[lang]/forgot-password/
?? src/app/[lang]/login/
?? src/app/[lang]/register/
?? src/app/[lang]/reset-password/
?? src/app/actions/
?? src/lib/supabase/
?? src/modules/identity/
?? src/proxy.test.ts
```
- No `.env` contents were inspected or modified; the build loaded environment
  configuration normally.

Still blocked pending approved runtime evidence:

- Authenticated-user RLS behavior; the available SQL role bypasses RLS.
- Real authentication/email flows; no approved test identity is available.
- Cross-user resource authorization and tenant isolation; no tenant/workspace
  contract or safe test identities were found.

## LIVE Backend Evidence

- Project: `cvjzxkfdeyseqatdsept`
- Workspace MCP configuration targets this project with `read_only=true`.
- Read-only identity query succeeded on database `postgres` as
  `supabase_read_only_user` at `2026-12-24 12:36:02.297053+00`.
- `public` contains 103 tables and `private` contains 6; RLS is enabled on all
  109. FORCE RLS is enabled on 26 public and all 6 private tables.
- The RBAC catalogue contains 18 roles, 118 permissions and 205
  role-permission mappings. Five profiles are active. Six effective global
  role assignments exist across five users: one `admin` and five `customer`.
- `profiles.id` is the primary key and references `auth.users.id ON DELETE
  CASCADE`; valid account statuses are `active`, `suspended`, and `deactivated`.
- `user_roles` records status, scope, expiry and revocation; `user_permissions`
  records direct permission, scope, expiry and revocation. Both reference
  profiles; role-permission mappings reference roles and permissions.
- The six RBAC tables have authenticated `SELECT` privileges and policies for
  authenticated reads; no effective `anon` table privilege was found for them.
- `has_role(text)` and `has_permission(text)` are stable `SECURITY DEFINER`
- `public.has_permission(_permission text) RETURNS boolean` is stable
  `SECURITY DEFINER`, owned by `postgres`, pinned to `search_path=""`; its ACL
  grants EXECUTE to `authenticated` and `service_role`, not `anon`. It reads
  `auth.uid()`, requires an active profile and accepts current unrevoked,
  unexpired global role-derived or direct permission assignments. The
  one-argument RPC call uses the exact named argument `_permission`. The
  separate three-argument overload checks supplied scope.
- `public.has_role(_role_code text) RETURNS boolean` follows the same owner,
  security-definer and empty-search-path pattern; authenticated can execute it
  and anon cannot.
- Auth-user triggers create the canonical profile and default active customer
  role, and synchronize profile email changes. Profile updates are self-only;
  a trigger rejects client changes to protected identity/status fields.
- `builder_sites.owner_user_id`, `business_listings.owner_user_id` and
  `vendor_stores.owner_user_id` reference profiles and have owner policies.
  No tenant/workspace/organization ID columns or scope-target relationships
  were found in the inspected public schema.
- The MCP role has SELECT on all 109 application tables and no table
  INSERT/UPDATE/DELETE/TRUNCATE/REFERENCES/TRIGGER privileges or schema CREATE.
  It has `BYPASSRLS=true`, so its reads do not verify normal client RLS results.
- No LIVE write occurred.

## Authentication
## Isolated test-account readiness — 2026-12-24

- No local Supabase project/configuration was present. `supabase` CLI is not
  available and the `docker` executable is missing; no isolated Auth/Postgres
  stack could be started.
- No Playwright/E2E setup or approved local test identities were present.
- The configured Supabase MCP connection targets LIVE with `read_only=true`;
  it was not used to create, modify or delete users or database records.
- **Test users created: none.** Roles assigned: none. Test data created or
  cleaned up: none. No credentials or `.env` contents were inspected.
- The shared browser has no authenticated session: `/en/account/security`
  redirects to `/en/login?next=/en/account/security`. Anonymous dashboard
  access renders Access unavailable. These checks do not test Auth/RLS as an
  authenticated user.

## Authentication

The provider-facing implementation uses `@supabase/ssr` and
`@supabase/supabase-js`. Session refresh occurs in the Next.js proxy and
server clients use request cookies. Identity resolution verifies the claims
subject against `profiles.id`, enforces the live account status, and resolves
global active/unrevoked/unexpired role assignments plus direct global user
permissions from the verified columns. Scoped assignments do not grant global
workspace access.

Authentication screens and actions compile and render. Real registration,
login, recovery and reset success remain not LIVE-verified because no approved
end-to-end test identity or provider-setting evidence was available.

Focused tests mock the provider to verify recovery callback construction,
external-origin rejection, one-time callback exchange, safe callback
destinations, password-update session checks, logout outcomes, refreshed
cookie propagation, canonical profile matching, profile status, multi-role
resolution, and inactive/scoped/revoked/expired assignment rejection. The
server permission guard checks each required code through the authenticated
`has_permission(text)` RPC and fails closed on subject mismatch or RPC error.
The customer dashboard and Admin server routes now call it with
`profiles.read_self` and `admin.analytics.read`, respectively. Route-level
allow/deny tests use mocks; no authenticated browser request has exercised the
LIVE RPC.
These tests do not establish LIVE login, email delivery, password recovery or
redirect allowlist behavior.

## Authorization

Dashboard and Admin routes resolve identity from the server-side Supabase
session and LIVE profile/assignment tables, then deny if claims, profile, or
assignment reads fail. Dashboard requires a global active `customer` role;
Admin requires global `admin` or `super_admin`. Login defaults to the first
server-authorized implemented workspace, and desktop/mobile navigation only
shows server-authorized destinations. Each route repeats its own guard. Only
customer dashboard and Admin placeholder routes currently exist. Both call
the live boolean RPC guard after their workspace-role checks. No Phase 3
business mutation actions are implemented, and authenticated RPC outcomes
remain unverified.

## Pre-existing Phase 3 file inventory

These files were already present as uncommitted work when this verification
pass began; their original additions are not attributed to this pass.

Added:

- `src/lib/supabase/env.ts`
- `src/lib/supabase/browser.ts`
- `src/lib/supabase/server.ts`
- `src/modules/identity/identity.server.ts`
- `src/app/actions/auth.ts`
- `src/app/[lang]/auth/login-form.tsx`
- `src/app/[lang]/auth/recovery-form.tsx`
- `src/app/[lang]/login/page.tsx`
- `src/app/[lang]/register/page.tsx`
- `src/app/[lang]/forgot-password/page.tsx`
- `src/app/[lang]/reset-password/page.tsx`
- `src/app/[lang]/auth/callback/route.ts`
- `src/app/[lang]/account/security/page.tsx`

Updated:

- `src/proxy.ts`
- `src/app/[lang]/login/page.tsx`
- `src/app/[lang]/auth/callback/route.ts`
- `src/app/[lang]/account/security/page.tsx`
- `src/app/[lang]/dashboard/page.tsx`
- `src/app/[lang]/admin/page.tsx`
- `src/modules/identity/authorization.ts`
- `src/modules/identity/authorization.test.ts`
- `docs/backend/backend-blockers.md`
- `docs/implementation/phase-status.md`
- `docs/implementation/phase-3-route-auth-matrix.md`
- `docs/security/security-review-register.md`
- `docs/product/PHASE-3-CURRENT-IMPLEMENTATION-REPORT.md`
- `messages/en.json`
- `messages/am.json`

## Files changed in this pass

Created:

- `src/app/actions/auth.test.ts`
- `src/app/[lang]/auth/callback/route.test.ts`
- `src/app/[lang]/account/security/sign-out-form.tsx`
- `src/proxy.test.ts`

Modified:

- `src/proxy.ts`
- `src/modules/identity/authorization.ts`
- `src/modules/identity/authorization.test.ts`
- `src/app/actions/auth.ts`
- `src/app/[lang]/login/page.tsx`
- `src/app/[lang]/auth/login-form.tsx`
- `src/app/[lang]/auth/recovery-form.tsx`
- `src/app/[lang]/auth/callback/route.ts`
- `src/app/[lang]/account/security/page.tsx`
- `docs/backend/backend-blockers.md`
- `docs/implementation/issue-register.md`
- `docs/implementation/phase-status.md`
- `docs/implementation/phase-3-route-auth-matrix.md`
- `docs/security/security-review-register.md`
- `docs/product/PHASE-3-CURRENT-IMPLEMENTATION-REPORT.md`

## Additional changes in the current reconciliation

Modified:

- `src/modules/identity/authorization.ts`
- `src/modules/identity/identity.server.ts`
- `src/modules/identity/authorization.server.ts`
- `src/modules/identity/authorization.test.ts`
- `src/app/[lang]/route-integration.test.tsx`
- `src/app/actions/auth.ts` and `src/app/actions/auth.test.ts`
- `src/app/[lang]/dashboard/page.tsx` and `src/app/[lang]/admin/page.tsx`
- `src/app/[lang]/route-integration.test.tsx`
- `src/app/[lang]/login/page.tsx`, `register/page.tsx`,
  `forgot-password/page.tsx` and `reset-password/page.tsx`
- `src/components/shells/workspace-shell.tsx`, `shell-header.tsx`,
  `shell-navigation.tsx` and `shells.test.tsx`
- The existing backend blocker, issue, phase-status, route matrix, security
  review and current implementation report documents.

Created:

- `src/modules/identity/identity.server.test.ts`

No `.vscode` configuration, environment file, database object or user data was
modified.

## Verification

| Check | Result | Evidence |
|---|---|---|
| TypeScript | PASS | `npx tsc --noEmit` |
| ESLint | PASS | `npm run lint`, no warnings |
| Unit tests | PASS | `npm test`: 14 files, 88 tests |
| Focused permission guard | PASS | `npm test -- src/modules/identity/authorization.test.ts`: 19 tests; mocked RPC outcomes only |
| Protected route permission wiring | PASS | Route integration suite: 7 tests; permission allow/deny decisions use mocks |
| Production build | PASS | `npm run build`: 19 routes generated |
| Browser runtime | PARTIAL | `/en/login` returned HTTP 200; anonymous `/en/dashboard` and `/en/admin` rendered Access unavailable; anonymous `/en/account/security` redirected to login; reset route redirected to recovery without a session |
| Auth action/callback checks | PASS | Mocked Supabase tests for recovery callback, origin validation, code exchange, password session check and logout outcomes |
| LIVE authentication flows | BLOCKED | No approved test identity; provider email/redirect settings are unavailable through this connection |
| LIVE schema/RBAC catalog | PASS | Read-only SQL inspected tables, columns, keys, RLS, grants, functions, triggers and assignment aggregates |
| Authenticated LIVE RLS | BLOCKED | MCP SQL role has `BYPASSRLS=true`; no approved test identity is available |
| Permission RPC runtime | BLOCKED | Dashboard uses `profiles.read_self`; Admin uses `admin.analytics.read`; browser has no authenticated session and no isolated Supabase is available |
| Ownership/IDOR/tenant isolation | PARTIAL/BLOCKED | Owner keys, FKs and selected policies inspected; no tenant/workspace model or approved cross-user identity |
| Responsive auth UI | PASS | Browser at 375px and 1280px; auth layout stays within viewport and fields have accessible names |
| Workspace nav | TESTED | Unit tests cover customer-only filtering, multi-role destinations and current-route semantics; authenticated browser nav NOT VERIFIED |
| Accessibility automation | NOT RUN | No approved automated accessibility test setup is installed |

## Remaining Blockers

- Disposable test identities for LIVE-free integration testing.
- Isolated Supabase test infrastructure; no local project/config, CLI, Docker
  executable or browser E2E harness is available in this environment.
- Authenticated-user RLS execution, because the available SQL role bypasses RLS.
- Real permission allow/deny RPC checks; production route callers exist, but no
  approved authenticated test session is present.
- Provider email confirmation and redirect allowlist settings.
- Tenant/workspace ownership contract; no matching key or scope-target relation was found in the inspected public schema.
- Role-derived permission enumeration; ordinary authenticated reads are restricted, so exact checks must use `has_permission`.

## Repository-local closure changes in this execution

- Empty permission requirements now fail closed.
- Missing canonical user IDs fail authentication.
- `resolveAuthorizedWorkspaces` provides only implemented destinations for
  active server-resolved roles.
- `resolveWorkspaceSwitch` revalidates destination authorization and preserves
  `am`/`en` locale selection.
- Ownership and tenant checks reject missing canonical identities and
  mismatched/cross-user identifiers.
- Synthetic Vitest coverage was added for inactive roles, revoked permissions,
  workspace launch filtering, switch denial, malformed destinations,
  ownership mismatches and tenant mismatches.

## Current reconciliation changes

- The identity provider now checks the LIVE `profiles` row and account status,
  then resolves only known global active role assignments and direct global
  permissions with valid expiry/revocation state.
- Local role codes now match the 18 LIVE codes. `platform_owner` remains in the
  product specification but does not exist in the LIVE role catalogue and
  grants no local access.
- Login chooses the first authorized implemented workspace when no safe `next`
  destination is supplied. Desktop and mobile workspace navigation is filtered
  by the server-resolved role list; each target route rechecks access.
- `requireLivePermissions` checks effective inherited/direct permissions via
  the authenticated `has_permission(text)` RPC and fails closed on errors.
- `/account/security` and `/reset-password` now require a canonical active
  profile through `supabaseIdentityProvider`; claims alone are insufficient.
- The mobile auth layout overflow found at 375px was fixed across login,
  registration, recovery and reset pages.
- Workspace-role and permission tests, direct-route denial tests, and
  authorized-navigation tests pass.

Ownership schema and selected owner policies are verified, but resource-level
cross-user behavior is not runtime-tested. No tenant/workspace identifier or
scope target was found, so tenant isolation cannot be claimed.

Earlier failed SQL/MCP access attempts recorded above are historical; the
current read-only catalog check succeeded. The available role bypasses RLS,
therefore authenticated-client RLS remains blocked.

## Final Status

**PHASE 3 PARTIALLY COMPLETE — BLOCKERS REMAIN**
