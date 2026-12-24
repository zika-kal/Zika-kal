ZIKA-PHASE-3-IDENTITY-RBAC-WORKSPACE-ROUTING.md
ZIKA — PHASE 3 COMPLETE EXECUTION & VERIFICATION

Identity, RBAC and Workspace Routing

Architecture Authority: ZIKA-MASTER-ARCH-003 — Master Architecture v1.3.1
Project: ZIKA — DREAM • TRADE • GROW
Execution Agent: GitHub Copilot
Repository: "/root/zika"
Branch: "preview"
Backend: Existing LIVE Supabase project — "cvjzxkfdeyseqatdsept"
Scope: Phase 3 only

---

1. MISSION

Implement Phase 3 of ZIKA as a secure, reliable, multi-role identity, authentication, authorization and workspace-routing foundation.

This must be a real implementation in the existing repository, not merely a visual mockup, documentation-only exercise or collection of placeholder routes.

Follow the approved ZIKA Master Architecture v1.3.1 and preserve all existing working Phase 1 and Phase 2 functionality.

Phase 3 must establish:

1. One canonical ZIKA identity per person.
2. Reliable authentication and session handling.
3. Reconciliation of existing profile and role implementations.
4. Secure multi-role account behavior.
5. Centralized role and fine-grained permission resolution.
6. Authorized workspace launcher and workspace switching.
7. Permission-aware navigation.
8. Server-side route, API and server-action authorization.
9. Ownership and tenant-scope enforcement.
10. Session and account-security experiences.
11. Automated authorization and cross-user security testing.
12. Documentation and a verified handoff to Phase 4.

Do not rebuild the existing Supabase backend or implement unrelated product domains.

The goal is to make every protected workspace and operation depend on verified server-side authorization—not merely frontend visibility.

---

2. AUTHORITY AND SOURCE OF TRUTH

Before implementation, read and inspect:

1. Complete "ZIKA-MASTER-ARCHITECTURE-AND-IMPLEMENTATION-v1.3.1.md".
2. Completed Phase 2 implementation and its actual repository changes.
3. Existing Phase 1 backend compatibility documentation and verified database types.
4. Repository-level instructions, including "AGENTS.md", README and Copilot instructions.
5. Existing authentication, profiles, roles, permissions, policies, server actions, API routes and middleware.
6. Current application routes, layouts, shells, localization and navigation.
7. Existing tests, CI workflows and installed package versions.
8. Locally available documentation for the installed Next.js, React and Supabase SDK versions.

Use this authority order:

1. Later explicit owner decisions.
2. Canonical approved Notion requirements and Main Decision Log, if authorized access is available.
3. Specific approved identity, role and workspace specifications.
4. Master Architecture v1.3.1.
5. Existing repository code and tests as evidence of current implementation.

Do not invent Notion content or claim that inaccessible sources were reviewed.

If a relevant specification is unavailable, record its exact title, unavailable status and affected requirements. Continue independent work that does not depend on the missing information.

Do not silently change an approved requirement to match an existing implementation. Record conflicts and resolve them according to the authority order.

---

3. PHASE 3 SCOPE

Implement the following workstreams.

A. Existing authentication architecture inspection and reconciliation.

B. Canonical account and profile identity.

C. Registration, login, logout and password recovery.

D. Session refresh, expiry and secure session behavior.

E. Account-status enforcement.

F. Multi-role account resolution.

G. Centralized role and permission authorization.

H. Authorized workspace launcher.

I. Secure workspace switching.

J. Permission-aware navigation.

K. Server-side route protection.

L. Server-action and API authorization.

M. Ownership and tenant-isolation enforcement.

N. Session and account-security pages.

O. English and Amharic localization.

P. Authorization, integration and security testing.

Q. Documentation, issue tracking and Phase 4 handoff.

Do not implement the full business functionality of later phases.

The MVP boundary is authentication/session handling, role and permission resolution, authorized workspace entry and server-side route/action guards for the roles needed by the existing MVP.

---

4. REPOSITORY SAFETY — MANDATORY

Before changing anything, record:

- Current working directory.
- Current branch.
- Current commit SHA.
- Complete "git status --short".
- Existing tracked modifications.
- Existing untracked files.
- Existing Phase 1 and Phase 2 implementation.
- Current authentication and authorization architecture.
- Existing route and workspace inventory.
- Existing database types and Supabase clients.
- Existing test scripts and package versions.

Preserve all existing work.

Known protections:

- Never modify "/root/zika/zika-download".
- Never overwrite or delete user-created files.
- Never use "git reset", "git restore", "git clean", "git stash" or branch switching.
- Never discard or silently replace existing implementation.
- Do not rewrite working authentication merely to introduce a preferred architecture.
- Do not introduce duplicate authorization systems.
- Do not modify files outside "/root/zika" without explicit authorization.
- Do not modify OmniRoute, local Ollama, Termux, Ubuntu or the user's development environment.

If an existing implementation conflicts with the architecture, inspect it and document the conflict before making dependent changes.

---

5. IDENTITY ARCHITECTURE

Follow Master Architecture Section 3.

5.1 One canonical identity

One person must have:

- One canonical ZIKA user account.
- One canonical profile.
- One globally unique username.
- One shared avatar/profile image.
- One account email and account-security context.
- One language preference and theme preference, unless a documented per-device override exists.

Role-specific information must remain in the appropriate domain profile or application.

Do not create duplicate global accounts for different roles.

Education follows the same identity model: Student and Instructor capabilities belong to the same canonical ZIKA account. A user may hold both roles when authorized.

5.2 Existing identity reconciliation

Inspect and document:

- Supabase Auth user identity.
- Profile records and their relationship to Auth users.
- Username uniqueness.
- Profile status and account status.
- Existing role-assignment records.
- Existing role catalogue.
- Existing permissions.
- Existing role-permission relationships.
- Existing user-role relationships.
- Existing policies and grants.
- Existing identity-related functions and triggers.

Use actual verified schema fields and relationships.

Do not assume a column, table, RPC or function exists because it appears in an old document or proposed design.

Do not create duplicate profile or role tables.

5.3 Role catalogue

The canonical role catalogue is:

- Customer
- Vendor
- Freelancer
- Affiliate
- Student
- Instructor
- Business Owner
- Developer
- Support Agent
- Moderator
- Admin
- Super Admin
- Platform Owner

Additional rules:

- Creator is a capability/profile attribute where appropriate, not an automatic separate global role.
- Product Partner/Promoter is a scoped relationship or capability, not a universal role.
- Supplier is a business entity/relationship.
- Business Owner is distinct from Vendor.
- Student and Instructor can coexist on one account.
- Administrative roles must not be treated as interchangeable universal bypasses.

Do not automatically assign every catalogue role to a user.

Do not grant privileged roles through public registration or client-side role selection.

Only verified, active and authorized assignments may grant access.

---

6. AUTHENTICATION FOUNDATION

Use the existing Supabase Auth integration.

Do not introduce another authentication provider or custom password cryptography.

6.1 Required authentication workflows

Inspect and reconcile the existing implementation of:

1. Registration.
2. Login.
3. Logout.
4. Email verification, where configured.
5. Password recovery request.
6. Password reset.
7. Session refresh.
8. Session expiry.
9. Authentication callback handling.
10. Account status handling.
11. Error and retry behavior.

Preserve existing working flows.

6.2 Authentication requirements

Verify:

- Authentication is performed through the existing supported provider.
- Passwords are never stored or logged by application code.
- Authentication secrets are never exposed to browser bundles.
- Session cookies use the secure settings appropriate to the actual environment.
- Session refresh uses the supported SDK mechanism.
- Expired or invalid sessions cannot continue accessing protected content.
- Logout invalidates the application's usable authenticated session.
- Redirects are validated and cannot be used for open redirects.
- Authentication errors do not expose sensitive provider internals.
- User-facing messages are localized.
- Duplicate submissions and race conditions are handled safely.

Do not invent unsupported MFA, session-revocation or device-management capabilities.

Optional MFA must remain deferred unless the existing provider, configuration and approved requirements support it.

6.3 Account status

Inspect actual account/profile status fields and their meaning.

Enforce verified account restrictions server-side.

At minimum, determine how the existing implementation handles:

- Active accounts.
- Pending verification.
- Suspended or disabled accounts.
- Deactivated accounts.
- Deleted or unavailable accounts.

Do not invent new status values or database fields.

A restricted account must not gain access merely because a session remains valid.

---

7. MULTI-ROLE ACCOUNT BEHAVIOR

Implement reliable multi-role resolution using verified existing role assignments.

7.1 Requirements

A user may have multiple active roles under one canonical identity.

The application must:

- Resolve all valid active roles.
- Exclude inactive, revoked or invalid assignments.
- Avoid stale authorization after role changes.
- Preserve one authenticated identity across workspaces.
- Prevent users from granting roles to themselves.
- Prevent unauthorized client-side role changes.
- Revalidate privileged access on the server.

7.2 Role resolution

Create or reuse one centralized role-resolution mechanism.

It must use verified backend records and explicit error handling.

It must not:

- Trust a role name supplied by the browser.
- Treat an unverified profile attribute as authorization.
- Assume every user has a Customer role unless the actual approved implementation establishes it.
- Grant Admin or Platform Owner access from a display label.
- Silently convert missing role data into privileged access.

7.3 Administrative separation

Respect the distinction between:

- Admin.
- Super Admin.
- Platform Owner.

Their permissions must be explicit, least-privilege and auditable.

Super Admin must not silently inherit every Platform Owner governance capability.

High-risk Platform Owner governance actions require separate permission codes, reason capture, immutable audit records and step-up verification where supported.

Do not invent or activate governance actions that are outside Phase 3.

---

8. CENTRALIZED AUTHORIZATION MODEL

Create or extend one coherent authorization architecture.

Reuse existing verified authorization services where they are sound.

Do not create multiple competing permission resolvers.

8.1 Authorization contract

Every protected operation must check, as applicable:

1. Authenticated user/session.
2. Active account status.
3. Required role.
4. Fine-grained permission.
5. Resource ownership.
6. Tenant/business/vendor scope.
7. Record lifecycle state.
8. Database grants.
9. PostgreSQL RLS.
10. Required approval or entitlement.

Authorization must be deny-by-default.

8.2 Centralized authorization responsibilities

Establish reusable server-side mechanisms for:

- Resolving the authenticated identity.
- Checking account status.
- Resolving active roles.
- Resolving effective permissions.
- Checking a required permission.
- Checking resource ownership.
- Checking tenant scope.
- Producing consistent unauthorized/forbidden outcomes.

Follow existing project conventions.

Names and file paths must be selected after repository inspection. Do not blindly create a second "authorization" directory or replace an existing implementation.

8.3 Permission codes

Use the actual verified permission catalogue.

Do not invent permission codes or insert new records into LIVE Supabase.

If an expected permission is missing:

1. Record the exact required capability.
2. Record the actual backend evidence.
3. Mark the dependent operation "BLOCKED".
4. Continue independent work.
5. Do not bypass the missing permission.

8.4 Error behavior

Distinguish accurately between:

- Unauthenticated.
- Forbidden.
- Account restricted.
- Resource not found.
- Ownership mismatch.
- Missing tenant membership.
- Missing permission.
- Backend failure.

Do not expose private resource details to unauthorized users.

Avoid returning sensitive internal authorization details to the browser.

---

9. AUTHORIZED WORKSPACE LAUNCHER

Follow Master Architecture Sections 3.2 and 3.3.

After authentication, show only workspaces for which the account has an active, authorized capability.

9.1 Workspace catalogue

The architecture recognizes these workspace experiences:

- Customer.
- Vendor.
- Freelancer.
- Affiliate.
- Student.
- Instructor.
- Business Owner.
- Developer.
- Support Agent.
- Moderator.
- Admin.

Super Admin and Platform Owner may use the Admin shell with separately permission-filtered workspace launchers.

Do not create duplicate accounts or invent a separate workspace solely because a role label exists.

9.2 Launcher behavior

Support:

- No authorized workspace.
- One authorized workspace.
- Multiple authorized workspaces.
- Loading and resolution failures.
- Restricted accounts.
- Stale or revoked role assignments.

The launcher must:

- Use server-resolved authorization.
- Show only authorized workspaces.
- Avoid fake workspace cards.
- Use localized labels.
- Preserve the canonical identity.
- Route to a verified existing workspace.
- Revalidate access when entering the destination.

A workspace card is not an authorization boundary.

Do not show unavailable workspace functionality as active.

9.3 Workspace availability

Do not build all later-phase workspace business features in Phase 3.

A workspace may be available for secure entry and navigation while some later business pages remain deferred.

Show actual feature lifecycle states accurately:

- ACTIVE.
- DEMO ACTIVE.
- COMING SOON.
- DISABLED.
- BLOCKED.
- DEFERRED.

Do not misrepresent a deferred business module as implemented.

---

10. SECURE WORKSPACE SWITCHING

Implement workspace switching without changing the canonical user identity.

Requirements:

1. Preserve the authenticated session.
2. Resolve the destination workspace.
3. Recheck its authorization on the server.
4. Reject unauthorized destination identifiers.
5. Reject malformed or manipulated workspace requests.
6. Preserve the selected language where supported.
7. Prevent open redirects.
8. Load the correct authorized workspace shell.
9. Avoid leaking data from the previous workspace.
10. Handle revoked access during or after switching.

The active workspace context must not grant permissions by itself.

Do not trust a workspace identifier from a cookie, query parameter or client state without server-side verification.

---

11. PERMISSION-AWARE NAVIGATION

Integrate authorization with the existing Phase 2 navigation and shells.

Requirements:

- Navigation must reflect effective permissions.
- Navigation labels must be localized in English and Amharic.
- Workspace navigation must be scoped to the active authorized workspace.
- Restricted navigation items must not expose sensitive data.
- Active routes and breadcrumbs must reflect the real destination.
- Navigation must work responsively.
- Keyboard access and visible focus must be preserved.
- Loading, empty and denied states must be consistent.

Critical rule: Hiding a menu item does not secure its destination.

Every protected route and operation must have independent server-side authorization.

Do not create fake navigation entries for unsupported pages.

---

12. SERVER-SIDE ROUTE AUTHORIZATION

Inspect every existing private route and its actual server-side protection.

Create a route-to-authorization inventory.

For each route, record:

- Route.
- Workspace/domain.
- Authentication requirement.
- Account-status requirement.
- Required role or permission.
- Ownership/tenant requirement.
- Existing enforcement mechanism.
- Test evidence.
- Final status.

Implement protection using the repository's actual Next.js routing and server conventions.

Do not rely only on:

- Client-side redirects.
- Hidden buttons.
- Navigation visibility.
- Middleware alone.
- User-supplied role values.
- Static route configuration.

Server components, layouts, route handlers and server actions must enforce their own required access.

Do not assume a protected parent layout automatically secures every API or mutation.

12.1 Public routes

Preserve genuinely public routes.

Do not accidentally require authentication for public browsing or public content.

12.2 Private routes

Prevent unauthenticated and unauthorized access to private workspace content.

Do not render sensitive content and then redirect afterward.

12.3 Unknown or unimplemented routes

Do not invent new business pages.

Use existing not-found, denied or deferred states according to the actual route and application conventions.

---

13. SERVER ACTION AND API AUTHORIZATION

Inspect existing server actions and API routes.

Every protected action/API must independently validate:

- Session.
- Account status.
- Required role.
- Required permission.
- Ownership.
- Tenant scope.
- Input schema.
- Business-state conditions where applicable.

Do not trust user IDs, role names, workspace IDs or ownership identifiers submitted by the client.

Use the authenticated server identity and verified database relationships.

Do not expose service-role credentials to the browser.

Do not bypass missing grants or RLS with elevated access.

Use the existing API error contract where available.

For each protected API, document:

- HTTP method.
- Route.
- Authentication.
- Permission and ownership requirements.
- Request validation.
- Response contract.
- Error behavior.
- Rate-limit status.
- Audit requirements.
- Test coverage.

Do not invent new APIs or business operations merely to demonstrate authorization.

---

14. OWNERSHIP AND TENANT ISOLATION

Follow Master Architecture Section 11.3.

Ownership and tenant isolation must be enforced server-side and remain compatible with PostgreSQL RLS.

Test these cases:

1. Vendor A cannot access Vendor B resources.
2. Business team members can access only assigned businesses.
3. Freelancer workrooms are limited to authorized participants.
4. Course content and exam attempts follow enrollment/entitlement.
5. Private support cases are restricted to assigned or authorized users.
6. Developer applications and credentials are owner/scoped.
7. Website Builder websites have independent tenant ownership.
8. Vendor Store Customizer stores have independent vendor ownership.

These are authorization requirements. Do not implement the later business workflows themselves.

Use actual existing records and verified relationships.

Do not invent backend columns or tenant identifiers.

If a required ownership relationship cannot be verified, mark the dependent route/action "BLOCKED".

Test direct-object-reference manipulation and cross-tenant access explicitly.

---

15. SESSION AND ACCOUNT-SECURITY PAGES

Implement or reconcile the existing session/security experience.

The experience should include, where supported by the actual provider:

- Account-security overview.
- Current authentication/session status.
- Password-management entry point.
- Password recovery entry point.
- Sign-out.
- Relevant account-security notices.
- Clear restricted-account or expired-session feedback.

Do not create fake active-device lists.

Do not claim that other sessions can be revoked unless the existing provider and verified integration support that operation.

Do not invent MFA management, device history or security events.

Sensitive account information must be protected by appropriate permissions.

---

16. DESIGN, LOCALIZATION AND ACCESSIBILITY

Preserve the completed Phase 2 foundation.

16.1 Brand

Use the approved Phase 2 brand palette:

Token| Value
Jet Black| "#000000"
Soft White| "#FFFFFF"
Flame Orange| "#FE5101"

Do not restore the superseded Violet/Cyan/Blue primary palette.

16.2 Typography

Use:

- Syne — headings and brand display.
- Inter — English UI and body.
- Noto Sans Ethiopic — Amharic UI and body.

16.3 Themes

Preserve:

- Light.
- Dark.
- System.

16.4 Localization

Support English and Amharic.

Localize:

- Authentication screens.
- Validation and error messages.
- Workspace launcher.
- Workspace switcher.
- Navigation.
- Account-security screens.
- Unauthorized and forbidden states.
- Session-expiry messages.

Preserve the current locale when switching workspaces where supported.

Avoid newly introduced hardcoded user-facing strings.

16.5 Accessibility

Target WCAG 2.2 AA.

Verify:

- Keyboard navigation.
- Visible focus.
- Semantic structure.
- Accessible labels.
- Focus management.
- Screen-reader-friendly error messages.
- Responsive forms and navigation.
- Reduced-motion support.

Do not claim full accessibility compliance without actual evidence.

---

17. SECURITY AND DATA PROTECTION

Follow Master Architecture Sections 11 and 21.

Security principles:

- Defense in Depth.
- Least Privilege.
- Secure by Default.
- Deny by Default.

Requirements:

1. Never expose secrets in client code.
2. Never expose service-role keys.
3. Validate all authorization-sensitive input server-side.
4. Preserve database RLS and grants.
5. Avoid unsafe role or permission caching.
6. Avoid stale authorization after role changes.
7. Prevent IDOR and cross-tenant access.
8. Prevent privilege escalation.
9. Avoid leaking private data through error responses.
10. Audit sensitive actions using existing verified mechanisms.
11. Preserve existing rate-limit and abuse protections.
12. Never weaken a security test to obtain a green result.

Inspect existing SECURITY DEFINER functions relevant to identity and authorization. Record their actual behavior and any risk found. Do not modify them in LIVE Supabase.

---

18. LIVE SUPABASE BACKEND ALIGNMENT — CRITICAL

The existing LIVE Supabase backend remains the source of truth.

Known project reference:

"cvjzxkfdeyseqatdsept"

18.1 No backend reconstruction

Do not recreate:

- Authentication tables.
- Profile tables.
- Role tables.
- Permission tables.
- Role-permission relationships.
- User-role relationships.
- Existing policies.
- Existing functions.
- Existing triggers.

First inspect the actual schema and existing application integration.

18.2 Read-only backend inspection

Inspect only the contracts relevant to Phase 3:

- Auth user relationship.
- Profiles.
- Roles.
- Permissions.
- Role-permission assignments.
- User-role assignments.
- Relevant account status fields.
- Relevant RLS policies.
- Grants.
- Authentication and authorization functions.
- Triggers affecting identity or role assignments.
- Existing session-related behavior.

Record exact evidence and distinguish verified facts from assumptions.

18.3 LIVE write prohibition

For this phase, LIVE Supabase is read-only.

Do not:

- Run migrations.
- Alter tables or columns.
- Insert/update/delete records.
- Change RLS policies.
- Change grants.
- Create or replace functions.
- Change triggers.
- Modify storage policies.
- Reset or restore the database.

Any backend change requires a separate explicit owner approval.

If a required permission or relationship is missing, document it as a blocker. Do not invent a workaround.

18.4 Local tests

Use isolated test infrastructure and safe disposable test data.

Never point destructive tests at LIVE or Production.

Do not use real user accounts or mutate real user role assignments for testing.

---

19. TESTING REQUIREMENTS

Define tests before implementation and add focused tests for every new authorization behavior.

Inspect existing scripts and test infrastructure first.

Do not install packages without explicit approval.

19.1 Authentication tests

Test:

- Valid login.
- Invalid login.
- Registration behavior.
- Logout.
- Expired session.
- Invalid session.
- Session refresh.
- Password recovery.
- Password reset.
- Restricted account.
- Missing profile or invalid identity relationship.
- Safe redirect behavior.

19.2 Role and permission tests

Test:

- One active role.
- Multiple active roles.
- No active roles.
- Revoked role.
- Inactive role.
- Missing permission.
- Invalid role assignment.
- Client-supplied role manipulation.
- Unauthorized privilege escalation.
- Admin versus Super Admin versus Platform Owner separation.
- Student and Instructor on the same account.

19.3 Workspace tests

Test:

- Zero authorized workspaces.
- One authorized workspace.
- Multiple authorized workspaces.
- Unauthorized workspace entry.
- Workspace switching.
- Revoked role after initial resolution.
- Direct URL access.
- Manipulated workspace identifiers.
- Session preservation.
- Locale preservation.

19.4 Server-side authorization tests

Test:

- Anonymous request.
- Authenticated user without permission.
- User with the correct permission.
- User with the wrong role.
- Cross-user access.
- Cross-vendor access.
- Cross-business access.
- Cross-freelancer-workroom access.
- Unauthorized support-case access.
- Unauthorized developer-resource access.
- Direct server-action invocation.
- Direct API invocation.
- Parameter tampering.
- Stale/revoked permission.
- Missing tenant membership.

19.5 Regression tests

Run applicable existing:

- TypeScript.
- ESLint.
- Unit tests.
- Integration tests.
- API tests.
- Database/RLS contract tests.
- Playwright tests.
- Existing Playwright security suite.
- Production build.
- Responsive browser tests.
- Accessibility checks.

Do not claim a check passed unless it actually ran and passed.

If a tool is unavailable, record "NOT RUN" and the exact reason.

Do not weaken tests or silently skip existing security coverage.

---

20. IMPLEMENTATION ORDER — STEP BY STEP

Execute in this order. Complete and record each step before proceeding to dependent work.

STEP 1 — Source and repository inspection

- Read the complete Master Architecture v1.3.1.
- Read the completed Phase 2 requirements and relevant reports.
- Inspect repository instructions.
- Inspect current Git state.
- Inspect existing routes and application architecture.
- Record protected files and existing modifications.

Deliverable: Baseline inspection report.

STEP 2 — Existing identity architecture audit

- Inspect Supabase Auth integration.
- Inspect profiles and account status.
- Inspect roles and permissions.
- Inspect user-role and role-permission relationships.
- Inspect relevant functions, triggers, grants and RLS.
- Inspect existing identity-related application services.

Deliverable: Identity and RBAC inventory with verified schema evidence.

STEP 3 — Existing route and workspace audit

- Inventory existing public and private routes.
- Identify workspace shells.
- Identify workspace navigation.
- Identify existing route guards.
- Identify unprotected private routes.
- Map routes to their existing authorization requirements.

Deliverable: Route/workspace authorization matrix.

STEP 4 — Authorization gap analysis

Compare actual implementation with the architecture.

Identify:

- Missing authentication checks.
- Missing account-status checks.
- Missing role checks.
- Missing permission checks.
- Missing ownership checks.
- Missing tenant isolation.
- Missing RLS/grant evidence.
- Missing tests.

Deliverable: Prioritized authorization gap register.

STEP 5 — Authentication reconciliation

Implement or repair only verified existing authentication flows.

Preserve existing working behavior.

Deliverable: Functional authentication foundation and focused tests.

STEP 6 — Canonical profile and account-status resolution

Reconcile the Auth user, canonical profile and actual account-status model.

Ensure restricted accounts cannot continue through protected routes.

Deliverable: Verified identity/account-status resolution.

STEP 7 — Multi-role resolution

Implement centralized resolution of active, authorized roles.

Ensure revoked and inactive roles cannot grant access.

Deliverable: Multi-role resolution service and tests.

STEP 8 — Fine-grained permission resolution

Use actual verified permission codes and existing role-permission relationships.

Do not fabricate permissions or write to LIVE Supabase.

Deliverable: Centralized effective-permission resolution.

STEP 9 — Server-side authorization foundation

Implement or extend reusable authorization checks for authentication, status, roles, permissions, ownership and tenant scope.

Ensure deny-by-default behavior.

Deliverable: Centralized authorization boundary and unit tests.

STEP 10 — Workspace access registry/resolution

Connect actual authorized roles and permissions to existing workspace destinations.

Do not expose unsupported or unauthorized workspaces.

Deliverable: Verified workspace-access resolver.

STEP 11 — Workspace launcher

Implement zero, one and multiple authorized-workspace states.

Preserve the canonical account identity.

Deliverable: Functional authorized workspace launcher.

STEP 12 — Workspace switching

Implement secure switching with server revalidation, session preservation and safe redirects.

Deliverable: Secure workspace switching and negative tests.

STEP 13 — Permission-aware navigation

Integrate effective permissions into existing Phase 2 navigation.

Preserve responsive and bilingual behavior.

Deliverable: Permission-aware navigation with route-level security kept separate.

STEP 14 — Protected route enforcement

Protect existing private routes using server-side checks.

Do not expose private data before authorization.

Deliverable: Updated route authorization matrix and direct-route tests.

STEP 15 — Server action and API enforcement

Audit and protect relevant existing actions and APIs.

Validate ownership and tenant scope using verified server-side identity.

Deliverable: Protected action/API inventory and negative tests.

STEP 16 — Session and account-security experience

Implement the provider-supported security pages and workflows.

Do not fake unavailable device/session controls.

Deliverable: Verified account-security experience.

STEP 17 — Security and cross-tenant verification

Run role-escalation, IDOR, cross-user, cross-vendor and permission-denial tests.

Inspect regressions in existing RLS and authorization integration.

Deliverable: Security test report with evidence.

STEP 18 — Localization and accessibility verification

Verify English and Amharic, both themes, responsive layouts and keyboard behavior.

Deliverable: Localization and accessibility results.

STEP 19 — Documentation and issue register

Document identity, roles, permissions, workspaces, route protection, known blockers and actual backend contracts.

Update existing records without overwriting history.

Deliverable: Phase 3 documentation package.

STEP 20 — Final verification and handoff

Run applicable automated checks.

Review the complete diff.

Confirm no protected backend, Git or deployment operation occurred.

Prepare the Phase 4 handoff.

Deliverable: Final implementation and verification report.

---

21. DOCUMENTATION DELIVERABLES

Update or create repository documentation using existing conventions.

At minimum, maintain:

1. Phase 3 implementation overview.
2. Identity architecture and canonical account model.
3. Authentication flow documentation.
4. Role catalogue and role-resolution rules.
5. Permission-resolution architecture.
6. Workspace access registry and switching behavior.
7. Route authorization matrix.
8. Server-action/API authorization inventory.
9. Ownership and tenant-isolation rules.
10. Session/security capability documentation.
11. Backend contract and RLS evidence.
12. Security test results.
13. Known blockers and unresolved decisions.
14. Phase 4 handoff requirements.

Update the existing:

- "docs/implementation/phase-status.md"
- "docs/implementation/issue-register.md"
- Relevant security and backend registers.

Do not overwrite existing historical records.

Do not create duplicate documentation systems if equivalent maintained documents already exist.

---

22. PHASE 3 EXPLICITLY OUT OF SCOPE

Do not implement unrelated later-phase functionality.

Out of scope:

- Public website expansion.
- Full customer business workspace.
- Product CRUD.
- Ecommerce checkout and order workflows.
- Vendor onboarding business workflows.
- Digital-product delivery.
- Freelancer service/order workflows.
- Course creation and learning workflows.
- Affiliate tracking and commission workflows.
- AI provider integrations.
- Business-directory workflows.
- Membership billing.
- Developer API-key issuance and billing.
- Financial ledger operations.
- Payouts.
- Admin business mutations.
- Real payment gateways.
- Production deployment.

Prepare secure identity and authorization foundations only.

Future phases must use the Phase 3 authorization contracts instead of creating their own independent security systems.

---

23. GIT, PACKAGE AND DEPLOYMENT APPROVAL GATES

You are not authorized to:

- Commit.
- Push.
- Merge.
- Rebase.
- Switch branches.
- Deploy Preview.
- Deploy Production.
- Modify LIVE Supabase.
- Perform destructive database operations.

Do not perform these actions.

Preserve existing Git changes.

Do not modify protected configuration without first showing the exact proposed diff and receiving explicit approval.

Protected configuration includes:

- ".env" and credential files.
- ".mcp.json", "mcp.json", ".vscode/**" and MCP configuration.
- Supabase project/CLI configuration.
- Vercel/deployment configuration.
- CI/CD workflows.
- Authentication/security provider configuration.
- OAuth settings and signing keys.
- Package manifests and lockfiles when dependency changes are involved.
- Git hooks and repository automation.

Do not install, remove or upgrade dependencies without approval.

If an essential protected change is discovered:

1. Pause only that change.
2. Explain why it is required.
3. Show the exact proposed diff.
4. Record the blocker.
5. Continue independent safe work.

After implementation, show the complete diff summary and wait for owner review.

---

24. FINAL ACCEPTANCE CRITERIA

Phase 3 is complete only when evidence demonstrates:

1. Existing working Phase 1 and Phase 2 architecture is preserved.
2. One canonical identity is maintained.
3. Existing Supabase Auth integration works correctly.
4. Registration/login/logout behavior is verified.
5. Session refresh and expiry are handled correctly.
6. Account restrictions are enforced server-side.
7. Active roles are resolved from verified backend records.
8. Multiple authorized roles work under one account.
9. Revoked/inactive roles do not grant access.
10. Administrative roles remain properly separated.
11. Effective permissions are centrally resolved.
12. Missing permissions fail closed.
13. Only authorized workspaces appear in the launcher.
14. Workspace switching revalidates access server-side.
15. Permission-aware navigation works without replacing route protection.
16. Private routes enforce server-side authorization.
17. Server actions enforce server-side authorization.
18. Protected APIs enforce server-side authorization.
19. Ownership checks prevent unauthorized resource access.
20. Tenant isolation is preserved.
21. IDOR and cross-user access tests pass.
22. Session/security pages accurately reflect supported capabilities.
23. English and Amharic behavior works.
24. Light/Dark/System themes remain compatible.
25. Responsive and keyboard behavior is verified.
26. Existing RLS and database grants remain intact.
27. No unverified backend fields, tables, RPCs or permission codes are invented.
28. No LIVE Supabase modifications occurred.
29. Relevant tests and build checks are executed and reported accurately.
30. Documentation and Phase 4 handoff are complete.

A visible workspace or successful page render does not prove authorization.

A route existing does not prove that it is protected.

A green build does not prove that cross-user or cross-tenant security works.

A missing backend contract must remain explicitly blocked until separately resolved.

---

25. FINAL REPORT FORMAT

Return a detailed but concise report with these headings.

A. Execution Summary

- What was implemented.
- What was preserved.
- What was deferred.
- Major blockers.

B. Source and Architecture Review

- Master Architecture v1.3.1 sections used.
- Phase 2 implementation reviewed.
- Notion sources accessible and reviewed.
- Sources unavailable or partially reviewed.
- Conflicts and decisions.

C. Repository Baseline

- Starting branch and commit.
- Initial working-tree state.
- Existing authentication architecture.
- Existing routes and workspaces.
- Existing tests and dependencies.

D. Changed Files

For every created or changed file:

- Path.
- Purpose.
- Main change.
- Reason for change.

E. Authentication and Identity

- Auth provider integration.
- Registration/login/logout.
- Session refresh/expiry.
- Canonical profile.
- Account-status behavior.
- Verification evidence.

F. Roles and Permissions

- Actual role catalogue.
- Multi-role behavior.
- Role resolution.
- Effective permission resolution.
- Administrative separation.
- Missing or blocked permissions.

G. Workspace Launcher and Switching

- Workspace access rules.
- Zero/one/multiple workspace behavior.
- Switching implementation.
- Session and locale preservation.
- Negative-test evidence.

H. Route, API and Action Authorization

Include a table:

Route/API/Action| Authentication| Role/Permission| Ownership/Tenant| Enforcement| Test Result

Identify any unprotected or blocked operations.

I. Ownership and Tenant Isolation

- Verified ownership contracts.
- Vendor isolation.
- Business isolation.
- Freelancer workroom isolation.
- Course entitlement boundaries.
- Support-case isolation.
- Developer-resource isolation.
- IDOR test evidence.

J. Session and Account Security

- Implemented capabilities.
- Provider-supported limitations.
- Deferred capabilities.
- Verification evidence.

K. Localization, Design and Accessibility

- English and Amharic.
- Light/Dark/System.
- Typography.
- Responsive behavior.
- Keyboard/accessibility checks.

L. LIVE Supabase Alignment

- Actual schema contracts inspected.
- Relevant roles and permission records.
- Relevant RLS and grants.
- Relevant functions and triggers.
- Unverified or missing contracts.
- Explicit confirmation of no LIVE writes.

M. Testing and Verification

Use this table:

Check| Actual Command/Method| Result| Evidence
TypeScript| Actual command| PASS/FAIL/NOT RUN| Output
ESLint| Actual command| PASS/FAIL/NOT RUN| Output
Unit tests| Actual command| PASS/FAIL/NOT RUN| Output
Integration tests| Actual command| PASS/FAIL/NOT RUN| Output
Authentication tests| Actual method| PASS/FAIL/NOT RUN| Output
RBAC tests| Actual method| PASS/FAIL/NOT RUN| Output
Ownership tests| Actual method| PASS/FAIL/NOT RUN| Output
API/action tests| Actual method| PASS/FAIL/NOT RUN| Output
Playwright| Actual command| PASS/FAIL/NOT RUN| Output
Security suite| Actual command| PASS/FAIL/NOT RUN| Output
Build| Actual command| PASS/FAIL/NOT RUN| Output
Accessibility| Actual method| PASS/FAIL/NOT RUN| Output

N. Risks and Blockers

List unresolved issues, missing backend contracts, unverified authorization boundaries and their impact.

O. Acceptance Checklist

For every acceptance criterion, mark one:

- IMPLEMENTED.
- TESTED.
- VERIFIED.
- BLOCKED.
- NOT IMPLEMENTED.
- NOT APPLICABLE.

Provide evidence.

P. Git, Backend and Deployment Status

Explicitly confirm:

- No commit.
- No push.
- No merge.
- No rebase.
- No branch switch.
- No deployment.
- No unapproved LIVE Supabase modification.
- No destructive database operation.
- Existing user changes preserved.

Q. Phase 4 Handoff

Document:

- Verified identity/authorization contracts.
- Available workspace access.
- Protected route patterns.
- Reusable authorization interfaces.
- Remaining blockers.
- Required dependencies for Public Website Phase 4.

R. Final Phase Status

Choose exactly one:

- "PHASE 3 COMPLETE — VERIFIED LOCALLY"
- "PHASE 3 PARTIALLY COMPLETE — BLOCKERS REMAIN"
- "PHASE 3 BLOCKED — CRITICAL REQUIREMENTS UNMET"

Do not claim Preview-verified or Production-verified unless those environments were actually tested with separate authorization.

---

FINAL EXECUTION RULE

Inspect first. Preserve existing work. Follow the Master Architecture v1.3.1.

Implement Phase 3 step by step, in dependency order. Reuse the existing authentication and backend architecture wherever it is verified and sound.

Keep LIVE Supabase read-only. Do not invent database contracts or permission codes. Do not cross Git, deployment, dependency-installation or destructive-operation approval boundaries.

Do not stop after producing another plan. Execute safe, authorized local implementation work, test it, fix introduced regressions and report actual evidence.

If blocked by a missing permission, backend contract or approval, record the exact blocker and continue independent safe tasks.

The final objective is a secure canonical identity, reliable multi-role authorization and server-enforced workspace access foundation for every subsequent ZIKA phase.

ZIKA — DREAM • TRADE • GROW