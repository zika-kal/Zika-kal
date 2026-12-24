# ZIKA Phase 3 Route Authorization Matrix

| Route/action | Shell | Authentication | Account/role/permission | Ownership/tenant | Enforcement | Test result |
|---|---|---|---|---|---|---|
| `/[lang]` | Public | Not required | None | None | Existing public server component | Existing route tests pass |
| `/[lang]/login` | Public | Credentials submitted to Supabase Auth | No role is granted by the form; successful default destination comes from live profile/roles | None | Zod input validation; safe internal `next`; server resolves authorized destination | Browser form rendering and mocked login-routing tests pass; LIVE login not run |
| `/[lang]/register` | Public | Supabase Auth signup and confirmation callback | Client cannot select role/profile; LIVE `auth.users` trigger creates profile and default active `customer` assignment | None | Zod input validation; callback origin must match request host | Browser form and mocked origin tests pass; email confirmation/provider config and LIVE signup NOT VERIFIED |
| `/[lang]/forgot-password` | Public | Email recovery request | No account disclosure in app response | None | Zod email validation; same-origin callback URL | Mocked reset-link test passes; LIVE delivery not run |
| `GET /[lang]/auth/callback` | Public, one-time code | Exchanges Supabase PKCE code for a session | Does not grant an application role | None | Provider code exchange; locale validation; same-site `next` validation | Three mocked callback tests pass; LIVE exchange not run |
| `/[lang]/reset-password` | Account | Verified active canonical identity required | Account status must be active; no role required | Authenticated account only | Page resolves canonical profile; `updatePassword` independently rechecks claims | Account-status route tests pass; LIVE password update not run |
| `/[lang]/account/security` | Account | Verified active canonical identity required | Suspended/deactivated accounts denied | Authenticated account only | Server page resolves canonical profile; logout is a separate action | Account-status route tests pass; LIVE session not run |
| `signIn`, `signUp`, `requestPasswordReset` actions | N/A | Public authentication entry points | Role data is never accepted | None | Server-side schema validation; Supabase Auth is the provider | Mocked targeted tests; LIVE auth not run |
| `updatePassword` action | N/A | Verified claims required | No app-role inference | Authenticated account only | Independent server-side claims check before provider update | Mocked authenticated/anonymous cases pass |
| `signOut` action | N/A | Provider sign-out result checked | No role required | Current browser session | Redirects only after provider confirms success; errors returned to localized form | Mocked success, failure, and missing-config cases pass |
| `/[lang]/dashboard` | Dashboard | Supabase claims plus matching `profiles.id` required | `account_status=active`, global active `customer` role, and `has_permission('profiles.read_self')` required | No tenant/workspace contract found | Server identity, role guard and live permission RPC guard; destination repeats check | Anonymous browser denial and mocked route tests pass; authenticated RPC/RLS NOT VERIFIED |
| `/[lang]/admin` | Admin | Supabase claims plus matching `profiles.id` required | `account_status=active`, global active `admin` or `super_admin`, and `has_permission('admin.analytics.read')` required; `platform_owner` is absent from LIVE roles | No tenant/workspace contract found | Server identity, role guard and live permission RPC guard; destination repeats check | Anonymous browser denial and mocked route tests pass; authenticated RPC/RLS NOT VERIFIED |
| Workspace launcher/navigation | Server-rendered shell navigation | Context from verified live identity resolver | Only implemented customer/Admin destinations for the active roles above | No tenant/workspace route exists | Links are filtered by server context; each target rechecks independently | Unit tests cover single/multi-role filtering and active route; authenticated browser navigation NOT VERIFIED |
| Workspace switch helper | Server helper | Provider re-resolution required for every switch | Destination role rechecked against live resolved context | No tenant/workspace scope target found | Rejects malformed/unauthorized destinations and preserves `am`/`en`; direct route also guards | Unit tests pass; authenticated browser switch NOT VERIFIED |

## Current protection caveat

The identity provider now uses verified LIVE profile/status and self-readable
assignment contracts. The authenticated SQL role used for catalog review has
`BYPASSRLS=true`, so the catalog work does not prove what an ordinary
authenticated PostgREST request returns. No approved test identity was
available for live authenticated route, session, or RLS tests.

The authenticated `has_permission(text)` RPC is wired into a server-only
The authenticated `has_permission(text)` RPC is used by the server-only
`requireLivePermissions` helper at the dashboard (`profiles.read_self`) and
Admin (`admin.analytics.read`) server route entrypoints; the route allow/deny
tests are still mocked, so actual authenticated RPC behavior is NOT VERIFIED.
`role_permissions` is not
directly readable for ordinary users. No business-data mutation actions exist.
Ownership fields, FKs and selected owner policies are cataloged, but cross-user
runtime behavior is not tested. No tenant/workspace ID or scope-target
relationship was found.
