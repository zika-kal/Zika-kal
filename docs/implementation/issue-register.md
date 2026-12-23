# ZIKA Phase 2 Issue Register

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
