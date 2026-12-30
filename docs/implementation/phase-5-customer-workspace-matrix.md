# ZIKA Phase 5 Customer Workspace Completion Matrix

| Page / route | UI status | Interactions | Backend integration | Permissions and ownership | EN/AM | Tests |
|---|---|---|---|---|---|---|
| Overview `/[lang]/dashboard` | COMPLETE | Responsive shortcut cards link to workspace pages | No customer aggregates are queried; no fake summaries are shown | Customer workspace route plus live `profiles.read_self` guard | COMPLETE | TypeScript, lint, Vitest, build |
| Orders `/[lang]/dashboard/orders` | COMPLETE | Status filter and real empty state | BLOCKED — no verified order list contract | Server customer authorization; order rows must enforce owner RLS | COMPLETE | TypeScript, lint, tests, build |
| Order detail `/[lang]/dashboard/orders/[orderId]` | COMPLETE | Back link and truthful unavailable detail state | BLOCKED — no verified order-detail or ownership contract | Order lookup must verify `auth.uid()` owner and eligible status actions | COMPLETE | TypeScript, lint, tests, build |
| Wishlist `/[lang]/dashboard/wishlist` | COMPLETE | Empty state | BLOCKED — no verified wishlist contract | Owner-scoped reads and mutations required | COMPLETE | TypeScript, lint, tests, build |
| Addresses `/[lang]/dashboard/addresses` | COMPLETE | Disabled form and explicit backend-blocked notice | BLOCKED — no verified address schema/repository contract | Owner-scoped CRUD and default-address authorization required | COMPLETE | TypeScript, lint, tests, build |
| Downloads `/[lang]/dashboard/downloads` | COMPLETE | Empty entitlement state | BLOCKED — no verified entitlement/download-history contract | Must verify entitlement and signed/authorized download ownership | COMPLETE | TypeScript, lint, tests, build |
| My Learning `/[lang]/dashboard/my-learning` | COMPLETE | Empty enrollment state | BLOCKED — no verified enrollment/progress/certificate contract | Enrollment and lesson access ownership required | COMPLETE | TypeScript, lint, tests, build |
| My Services & Projects `/[lang]/dashboard/my-services` | COMPLETE | Empty project state | BLOCKED — no verified service/project/milestone contract | Owner/customer and seller/service boundaries required | COMPLETE | TypeScript, lint, tests, build |
| Memberships `/[lang]/dashboard/memberships` | COMPLETE | Blocked state | BLOCKED — no verified membership/subscription contract | Account ownership and entitlement authorization required | COMPLETE | TypeScript, lint, tests, build |
| Profile `/[lang]/dashboard/profile` | COMPLETE | Disabled fields and backend-blocked notice | BLOCKED — no verified profile-update repository contract | Canonical `profiles.id` must match authenticated subject | COMPLETE | TypeScript, lint, tests, build |
| Requests `/[lang]/dashboard/requests` | COMPLETE | Empty request state | BLOCKED — no verified request contract | Owner-scoped request reads and mutations required | COMPLETE | TypeScript, lint, tests, build |
| Support `/[lang]/dashboard/support` | COMPLETE | Local required-field validation; truthful submission blocked state | BLOCKED — no verified support-ticket API contract | Authenticated submitter, owner read/update and support routing authorization required | COMPLETE | TypeScript, lint, tests, build |
| Notifications `/[lang]/dashboard/notifications` | COMPLETE | Empty notification state | BLOCKED — no verified notification/read-state contract | Notification owner checks and read mutation authorization required | COMPLETE | TypeScript, lint, tests, build |
| Settings `/[lang]/dashboard/settings` | COMPLETE | Disabled preference controls and backend-blocked notice | BLOCKED — no verified preference contract | Owner-scoped preference reads/writes required | COMPLETE | TypeScript, lint, tests, build |
| Language `/[lang]/dashboard/language` | COMPLETE | Functional English/Amharic locale links | Application locale routing only; no preference persistence contract | No private data operation; server route remains authorized | COMPLETE | TypeScript, lint, tests, build |
| Security `/[lang]/dashboard/security` | COMPLETE | Links to existing account-security route | Existing password/session UI remains runtime-verified only locally | Verified authenticated active session; live provider behavior still blocked | COMPLETE | TypeScript, lint, tests, build |

## Shared implementation boundaries

- All dashboard routes are protected by the existing server layout guard and independent workspace/permission checks.
- UI components do not access Supabase directly.
- No fake customer records, orders, earnings, transactions or entitlement records are rendered.
- Unverified data operations show empty, blocked or unavailable states.
- Backend mutations are not simulated as successful.
- Responsive layout, existing dashboard shell, theme tokens and EN/AM provider are reused.

## Exact future backend work

1. Verify and expose typed customer repositories for orders, wishlist, addresses, downloads, learning, services/projects, memberships, profile, requests, support and notifications.
2. Verify exact table/column/RLS contracts and owner predicates for each operation.
3. Add only owner-scoped server actions/API routes after contract verification.
4. Use approved disposable identities to verify authenticated reads, mutation outcomes, cross-user denial and tenant boundaries.
5. Add browser/component tests for mounted forms and interaction states after Radix/browser infrastructure is approved.
