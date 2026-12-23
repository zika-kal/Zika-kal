# ZIKA Backend Compatibility Blockers

## Current repository state

- No local Supabase client exists under `src`.
- No generated Database types exist.
- `.env` contains no Supabase variable name.
- No backend operation is wired from the Phase 2 foundation.

## LIVE read-only inspection

Supabase project `cvjzxkfdeyseqatdsept` is `ACTIVE_HEALTHY`, but the
read-only `list_tables` MCP call failed with password authentication for
`supabase_read_only_user`.

## Required consequence

No table, column, relationship, grant, RLS policy, RPC, function or storage
contract is claimed as verified. Backend-dependent functionality remains
`BLOCKED — BACKEND CONTRACT REQUIRED`.

No LIVE write occurred.
