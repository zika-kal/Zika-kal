ZIKA — PHASE 2 COMPLETE EXECUTION & VERIFICATION

Application Foundation and Design System

Architecture Authority: ZIKA-MASTER-ARCH-003, Master Architecture v1.3.1
Project: ZIKA — DREAM • TRADE • GROW
Execution Agent: GitHub Copilot
Repository: "/root/zika"
Branch: "preview"
Backend: Existing LIVE Supabase project — "cvjzxkfdeyseqatdsept"
Scope: Phase 2 only

---

1. MISSION

Implement Phase 2 of ZIKA as a complete, maintainable, responsive, bilingual application foundation and design system.

This must be a real implementation in the existing repository, not merely a visual mockup, placeholder architecture, or documentation-only exercise.

Follow the approved ZIKA Master Architecture v1.3.1 and preserve all existing working functionality.

The implementation must align with the existing LIVE Supabase backend and prepare the application for Phase 3 identity/RBAC and subsequent product phases without rebuilding or changing the backend.

Do not implement the entire ZIKA platform in Phase 2. Build the shared foundation and representative public, dashboard and admin shells needed by later phases.

2. AUTHORITY AND SOURCE OF TRUTH

Before implementation:

1. Read the complete available "ZIKA-MASTER-ARCHITECTURE-AND-IMPLEMENTATION-v1.3.1.md".
2. Inspect repository-level instructions, including Copilot instructions and relevant project documentation.
3. Inspect the actual repository, dependencies, routes, components, styles, localization and current Git state.
4. Inspect the existing Supabase integration and generated database types.
5. Read the locally available Next.js documentation relevant to the installed version before using framework APIs.
6. Check whether authorized Notion integration and canonical Phase 2 detailed specifications are accessible.

Use this authority order:

1. Later explicit owner decisions.
2. Canonical approved Notion requirements and Main Decision Log.
3. Specific approved page/module specifications.
4. Master Architecture v1.3.1.
5. Existing repository code as implementation evidence.

If an important Notion specification is inaccessible, record it accurately. Do not invent its contents or claim that it was reviewed.

Preserve source IDs, titles and original decision references when documenting requirements.

3. PHASE 2 SCOPE

Implement the following areas:

A. Existing application architecture stabilization.
B. Public, Dashboard and Admin shells.
C. Centralized design tokens and themes.
D. Official ZIKA typography and font loading.
E. Shared accessible UI primitives.
F. Responsive layout foundation.
G. English and Amharic localization foundation.
H. Typed independent page configuration.
I. Global-to-component configuration inheritance.
J. Page and tenant isolation.
K. Standardized UI states.
L. Backend-compatible integration boundaries.
M. Route and authorization integration preparation.
N. Testing, documentation and verification.

Do not expand into later-phase business functionality.

4. REPOSITORY SAFETY — MANDATORY

Before changing anything, record:

- Current working directory.
- Current branch.
- Current commit SHA.
- Full "git status --short".
- Existing uncommitted and untracked files.
- Existing routes and application architecture.
- Existing package versions.
- Existing relevant tests and scripts.

Preserve all existing work.

Known repository protections:

- Preserve the untracked Master Architecture v1.3.1 file unchanged.
- Do not modify "/root/zika/zika-download".
- Do not overwrite or delete user-created files.
- Do not use "git reset", "git restore", "git clean", "git stash", or branch switching.
- Do not remove working components simply because a different implementation is preferred.
- Do not introduce duplicate architecture or unnecessary dependencies.

If a requested change conflicts with existing working architecture, inspect and document the conflict before changing it.

5. OFFICIAL BRAND AND DESIGN SYSTEM

5.1 Official brand palette

Use only the approved core brand colors:

Token| Value| Purpose
Jet Black| #000000| Main dark surfaces and text
Soft White| #FFFFFF| Main light surfaces and text
Flame Orange| #FE5101| Primary brand accent and actions

The older Violet/Cyan/Blue palette is superseded.

Do not introduce another primary brand palette.

Supporting neutral colors and semantic status colors are allowed when centrally defined and contrast-checked.

Define semantic tokens for:

- Background
- Surface
- Elevated surface
- Primary text
- Secondary text
- Muted text
- Border
- Focus
- Success
- Warning
- Danger
- Informational status
- Disabled states

Do not use color alone to communicate status.

For normal-size text on Flame Orange, prefer Jet Black text unless measured contrast confirms another combination meets the accessibility requirement.

5.2 Typography

Use:

- Syne — headings and brand display.
- Inter — English UI and body text.
- Noto Sans Ethiopic — Amharic UI and body text.

Implement appropriate font loading and locale-aware font stacks.

Verify:

- Amharic glyph rendering.
- Font weights.
- Line height.
- Text wrapping.
- Responsive typography.
- Fallback fonts.

Avoid unnecessary external font requests if compatible local or existing font-loading infrastructure is already available.

5.3 Design quality

Design direction:

Premium Professional + Clean Minimal + restrained futuristic ZIKA identity.

Avoid:

- Generic AI-template appearance.
- Excessive gradients.
- Excessive glow and glass effects.
- Unnecessary animations.
- Crowded dashboards.
- Repeated identical sections across unrelated pages.
- Decorative nonfunctional controls.
- Fake metrics, reviews, testimonials or product listings.

Use strong typography, whitespace, clear hierarchy, purposeful layouts and restrained Flame Orange accents.

6. THEME FOUNDATION

Implement:

- Light mode.
- Dark mode.
- System mode.

Requirements:

1. Define semantic theme mappings centrally.
2. Do not mechanically invert Light mode to create Dark mode.
3. Keep the core brand palette stable.
4. Adapt background, surface, text, border and semantic colors by theme.
5. Persist the user's preference using the existing approved application mechanism.
6. Prevent incorrect-theme flashes during initial rendering.
7. Support public and workspace shells.
8. Ensure theme controls are functional and accessible.
9. Respect system preference when System mode is selected.

Do not create a second theme provider or competing CSS-variable system.

7. DESIGN TOKEN ARCHITECTURE

Centralize and type the following token groups:

- Brand colors.
- Neutral colors.
- Semantic colors.
- Typography families and weights.
- Font sizes and line heights.
- Letter spacing.
- Spacing scale.
- Content widths.
- Container sizes.
- Grid gaps.
- Border widths.
- Border radii.
- Focus-ring geometry.
- Shadow/elevation levels.
- Layering rules.
- Motion durations and easing.
- Reduced-motion behavior.
- Responsive breakpoints.

Requirements:

- One authoritative definition for each token.
- Semantic purpose documented.
- Avoid scattered raw hex values and arbitrary styling values.
- Preserve existing Tailwind and CSS architecture.
- Do not create duplicate token systems.
- Do not replace the existing styling framework without a demonstrated technical necessity and owner approval.

8. APPLICATION SHELLS

Establish three independent application shells.

8.1 Public Shell

Prepare the public experience with:

- Responsive header.
- Brand/logo area.
- Public navigation.
- Language selector.
- Theme selector.
- Mobile navigation.
- Main content region.
- Footer.

Prepare route structure for the approved public pages without inventing business content.

8.2 Dashboard / Workspace Shell

Prepare a shared workspace shell with:

- Workspace navigation structure.
- Sidebar or responsive navigation.
- Header.
- Main content area.
- Breadcrumb support.
- Account/profile area using verified existing data contracts only.
- Responsive mobile navigation.

Prepare future workspace boundaries for:

- Customer.
- Vendor.
- Freelancer.
- Affiliate.
- Instructor.
- Business owner.
- Developer.
- Support agent.
- Moderator.

Do not implement role assignment or permission resolution in Phase 2.

Do not expose a private workspace as authorized merely because its route or navigation item exists.

8.3 Admin Shell

Prepare a separate admin shell with:

- Admin navigation structure.
- Domain-based navigation groups.
- Header.
- Breadcrumbs.
- Main content region.
- Responsive behavior.

Do not grant administrator access or implement admin authorization in Phase 2.

8.4 Shell boundaries

Public, Dashboard and Admin shells must share the design foundation while keeping independent navigation and layout behavior.

Do not combine all workspaces into one crowded dashboard.

Do not create fake role-specific data.

9. SHARED UI COMPONENT FOUNDATION

Inspect and extend existing components.

Standardize reusable contracts and states for:

- Buttons.
- Links.
- Inputs.
- Selects.
- Checkboxes.
- Radio groups.
- Switches.
- Cards.
- Badges.
- Alerts.
- Dialogs.
- Popovers.
- Menus.
- Tabs.
- Tables.
- Pagination.
- Navigation.
- Breadcrumbs.
- Tooltips.
- Toasts.
- Loading indicators.
- Skeletons.
- Empty states.
- Error states.
- Permission-denied states.

Each interactive component must support applicable states:

- Default.
- Hover.
- Focus-visible.
- Active.
- Disabled.
- Loading.
- Error.

Requirements:

- Semantic HTML.
- Keyboard support.
- Accessible labels and names.
- Visible focus.
- Responsive behavior.
- Consistent interaction contracts.
- No dead buttons or decorative fake interactions.

Do not fork the accessibility behavior of existing primitives.

Do not install another component library or create duplicate primitives without owner approval.

10. PAGE CONFIGURATION ARCHITECTURE

Establish typed, independent page configuration modules using the repository-compatible structure.

Each representative routable page must have an independent "page.config.ts" or documented equivalent.

Create or extend shared:

- Page configuration types.
- Runtime validation schema.
- Page registry.
- Configuration resolver.
- Default configuration.
- Configuration validation and error handling.

Configuration must support applicable properties such as:

- Page identity.
- Locale.
- Visibility.
- Layout.
- Navigation metadata.
- Sections.
- Component variants.
- Theme-related overrides.
- Responsive presentation.
- SEO metadata for public pages.
- Lifecycle state.

Do not invent unsupported backend persistence fields.

Do not treat a frontend configuration file as an authorization mechanism.

10.1 Required inheritance order

Implement the exact documented hierarchy:

Global tokens → Shell defaults → Page config → Section config → Component variant/override.

The resolver must:

- Be deterministic.
- Be typed.
- Validate input.
- Preserve explicit overrides.
- Apply documented defaults.
- Prevent cross-page leakage.
- Prevent cross-vendor leakage.
- Make inherited and overridden values inspectable.

A change to one page must not silently alter another page.

A vendor-specific override must never modify global tokens or another vendor's configuration.

10.2 Validation

Use an already installed and compatible validation solution if available.

Inspect the existing dependency graph before deciding.

Do not install packages without explicit owner approval.

Reject invalid configuration safely and return understandable errors.

Never allow arbitrary HTML, JavaScript or unrestricted CSS injection through page configuration.

11. LOCALIZATION — ENGLISH AND AMHARIC

Implement centralized localization for:

- "en" — English.
- "am" — Amharic.

Requirements:

1. Preserve the existing "next-intl" implementation if it is compatible.
2. Preserve existing locale routing and default locale unless a verified conflict requires a documented decision.
3. Centralize translations.
4. Remove hardcoded user-facing strings from newly implemented shared components.
5. Provide localized navigation, shell labels, common UI states, forms and errors.
6. Implement a functional language selector.
7. Preserve the current route when switching languages where supported.
8. Avoid losing form state during locale switching where practical.
9. Use locale-aware date, number, currency and time formatting APIs.
10. Keep user-generated content unchanged unless an explicitly approved translation feature exists.
11. Make adding future languages possible without redesigning the architecture.

Do not invent translations for inaccessible or unapproved business-specific content.

12. RESPONSIVE AND ACCESSIBILITY FOUNDATION

Support:

- Small phones.
- Large phones.
- Tablets.
- Laptops.
- Desktop.
- Large monitors.

Target WCAG 2.2 AA.

Verify:

- Keyboard navigation.
- Visible focus.
- Semantic landmarks.
- Accessible names and labels.
- Color contrast.
- Touch target usability.
- Reduced motion.
- Responsive navigation.
- Responsive forms and tables.
- Amharic and English text layout.

Do not claim full WCAG compliance without appropriate testing evidence.

13. BACKEND ALIGNMENT — CRITICAL

The existing LIVE Supabase backend is the authoritative source for business data and security.

Known project:

- Project name: "zika".
- Project ref: "cvjzxkfdeyseqatdsept".
- Region: "eu-west-3".

Previously verified baseline includes 110 migration records and 109 application tables (103 public and 6 private). These are historical observations; re-verify any information needed for implementation.

13.1 No backend reconstruction

Do not:

- Recreate existing tables.
- Generate replacement schemas from frontend assumptions.
- Create duplicate database models.
- Assume frontend field names are valid.
- Invent RPCs.
- Invent columns.
- Invent relationships.
- Assume a table grant exists because an RLS policy exists.
- Assume frontend route visibility provides security.

Inspect actual generated database types and current integration code.

13.2 Known mismatches to guard against

Previously identified examples include:

- "addresses" versus "customer_addresses".
- "cart_items" versus "customer_carts" and "customer_cart_items".
- "wishlists" versus "customer_wishlist_items".
- "downloads" versus "digital_product_entitlements" and "digital_download_events".
- "support_messages" versus "support_ticket_messages".
- Order ownership uses "customer_id", not an assumed "user_id".
- Order amounts include "grand_total" and "subtotal", not an assumed "total_amount".
- Cart items reference "variant_id".
- "create_order_atomic" was not found in the previous inspection.
- "complete_demo_order_payment(p_order_id uuid)" completes an eligible existing DEMO order; it does not create an order.

These are warnings, not permission to blindly modify the code. Re-verify current definitions before implementing a data operation.

13.3 Backend integration boundaries

For Phase 2:

- Preserve existing Supabase client configuration.
- Preserve server/client separation.
- Preserve generated database types.
- Preserve existing environment variable names and secret handling.
- Avoid duplicating data access layers.
- Avoid direct database calls inside presentation components.
- Keep backend integration behind existing or repository-compatible typed services/repositories.
- Use only verified contracts.
- Use explicit loading, empty and error states.
- Do not fabricate successful responses.
- Do not introduce browser-side privileged operations.
- Do not expose secrets to client bundles.

If a contract is not verified, mark the dependent functionality "BLOCKED — BACKEND CONTRACT REQUIRED".

Phase 2 may establish typed integration interfaces and UI states, but must not create unverified business workflows.

13.4 LIVE backend is read-only for this task

Absolutely prohibited without separate explicit approval:

- Schema changes.
- Migrations.
- SQL writes.
- Table creation or deletion.
- Data modifications.
- Grants changes.
- RLS or policy changes.
- Function or RPC changes.
- Trigger changes.
- Storage bucket or policy changes.
- Secret changes.
- Project configuration changes.

Use read-only inspection only when needed.

Do not run destructive tests against LIVE.

14. AUTHENTICATION AND AUTHORIZATION BOUNDARY

Phase 3 owns:

- Authentication implementation/reconciliation.
- Multi-role account behavior.
- Role and permission resolution.
- Authorized workspace switching.
- Server-side route authorization.
- Server-side action authorization.
- Session/security management.

Phase 2 must:

- Preserve existing authentication functionality.
- Inspect current auth integration.
- Avoid breaking existing routes.
- Prepare shell and route boundaries.
- Define the interfaces needed by Phase 3.
- Make access state explicit where existing verified authorization already exists.
- Avoid exposing protected data or actions.

Do not invent an authorization service or claim that a route is protected if it is not.

If existing private routes lack verified server-side authorization, do not expose private content. Record the route as blocked pending Phase 3.

Navigation visibility is never a substitute for authorization.

15. UI STATE STANDARDIZATION

Create reusable, localized patterns for:

- Loading.
- Empty.
- Error.
- Permission denied.
- Success.
- Disabled.
- Coming soon.
- Blocked.

Follow the lifecycle vocabulary:

- ACTIVE.
- DEMO ACTIVE.
- COMING SOON.
- DISABLED.
- BLOCKED.
- DEFERRED.

Do not show unavailable capabilities as active.

Do not add fake products, reviews, orders, analytics, revenue or earnings.

16. SECURITY AND TENANT ISOLATION

Implement safe frontend architecture, but do not pretend frontend controls replace backend security.

Requirements:

- No secrets in client code.
- No unsafe HTML injection.
- Validate configuration.
- Avoid untrusted CSS or script execution.
- Preserve server/client boundaries.
- Prevent page configuration leakage.
- Prevent vendor configuration leakage.
- Avoid exposing private data through shell components.
- Use server-side checks wherever existing verified authorization is available.

Do not weaken existing security controls to make the UI work.

17. DOCUMENTATION DELIVERABLES

Create or update only necessary documentation, following existing repository conventions.

Document:

1. Phase 2 implementation overview.
2. Existing architecture preserved.
3. Design token reference.
4. Theme architecture.
5. Typography and locale behavior.
6. Component organization and contracts.
7. Shell architecture.
8. Page configuration schema.
9. Page registry and inheritance rules.
10. Isolation and validation rules.
11. Backend compatibility boundaries.
12. Phase 3 integration requirements.
13. Known blockers and unresolved decisions.
14. Testing commands and actual results.

Where canonical Notion sources are unavailable, update or create "docs/product/notion-source-register.md" with:

- Source title.
- Source ID if known.
- Access status.
- Requirement area.
- Coverage and missing material.

Do not fabricate Notion source details.

Maintain or update the project phase tracker and issue register if those files already exist.

18. TESTING REQUIREMENTS

Inspect existing scripts and test infrastructure before choosing commands.

Run only relevant checks that are safe for the local environment.

At minimum, assess:

- TypeScript.
- ESLint.
- Production build.
- Existing unit tests.
- Existing integration tests.
- Existing Playwright tests.
- Existing security tests.
- Responsive browser checks.
- Keyboard and accessibility checks.

Add focused tests for new logic where the existing test framework supports them.

Test page configuration:

- Valid configuration.
- Invalid configuration.
- Defaults.
- Override precedence.
- Page isolation.
- Tenant isolation.
- Missing configuration.
- Invalid registry references.

Test localization:

- English.
- Amharic.
- Locale switching.
- Route preservation.
- Missing translation handling.
- Typography and wrapping.

Test themes:

- Light.
- Dark.
- System.
- Persistence.
- Initial rendering.
- Reduced motion.

Test shells and UI primitives:

- Mobile navigation.
- Keyboard operation.
- Focus visibility.
- Disabled/loading/error states.
- Responsive layout.

Do not claim a test passed unless it actually ran and passed.

If a test cannot run because a tool or dependency is missing, record "NOT RUN" with the reason.

Do not install packages without approval.

19. IMPLEMENTATION ORDER

Work in this sequence:

1. Repository and architecture inspection.
2. Baseline report.
3. Dependency and existing component assessment.
4. Design token foundation.
5. Typography and font loading.
6. Theme mappings and persistence.
7. Shared UI primitive refinement.
8. Public shell.
9. Dashboard shell.
10. Admin shell.
11. Responsive foundation.
12. Localization foundation.
13. Page configuration types and validation.
14. Page registry.
15. Inheritance resolver.
16. Isolation tests.
17. Backend-compatible integration boundaries.
18. Standardized UI states.
19. Documentation.
20. Automated verification.
21. Final diff and implementation report.

If an earlier step reveals a critical architecture conflict, stop the dependent work and report it rather than guessing.

20. EXPLICITLY OUT OF SCOPE

Do not implement:

- New authentication system.
- New RBAC system.
- Role assignment.
- Workspace permission engine.
- New database schema.
- LIVE migrations.
- Product CRUD.
- Cart or checkout business workflows.
- Order creation.
- Real payment gateway.
- Vendor onboarding workflows.
- Digital product delivery.
- Freelancer order workflows.
- Course enrollment workflows.
- Affiliate tracking or commission workflows.
- AI provider integrations.
- Membership billing.
- Developer API key issuance.
- Financial ledger operations.
- Admin business mutations.
- Production deployment.

Prepare reusable foundations only.

All future payment UI must respect the DEMO/SAMPLE-only pre-launch restriction.

21. GIT AND DEPLOYMENT APPROVAL GATES

You are not authorized to:

- Commit.
- Push.
- Merge.
- Switch branches.
- Deploy Preview.
- Deploy Production.

Do not perform any of these actions.

After implementation, show the complete diff summary and wait for owner review.

Do not modify Git history.

22. FINAL ACCEPTANCE CRITERIA

Phase 2 is complete only when evidence demonstrates:

1. Existing working architecture is preserved.
2. No duplicate design system exists.
3. Official Black/White/Flame Orange tokens are centralized.
4. Semantic Light/Dark/System themes work.
5. Theme preference persists without an incorrect initial flash.
6. Syne, Inter and Noto Sans Ethiopic render correctly.
7. Public, Dashboard and Admin shells exist and are responsive.
8. Shared UI primitives have consistent accessible contracts.
9. EN/AM localization is centralized and functional.
10. Page configuration is typed and validated.
11. Page registry is functional.
12. Global → Shell → Page → Section → Component inheritance works.
13. Page and tenant overrides remain isolated.
14. Standard UI states are reusable and localized.
15. Existing Supabase integration remains compatible.
16. No unverified backend fields, tables or RPCs are invented.
17. No LIVE backend modifications occurred.
18. No authentication/RBAC work was improperly pulled forward.
19. Applicable tests and build checks are executed and reported accurately.
20. Documentation and Phase 3 handoff are complete.

A visually complete interface does not override failed security, data integrity or authorization requirements.

23. FINAL REPORT FORMAT

Return a detailed but concise report with these headings:

A. Execution Summary

- What was implemented.
- What was intentionally deferred.

B. Repository Baseline

- Starting branch and commit.
- Initial working tree state.
- Relevant existing architecture.

C. Changed Files

For every changed or created file:

- Path.
- Purpose.
- Main change.

D. Design System

- Tokens.
- Themes.
- Fonts.
- UI primitives.
- Responsive behavior.

E. Shells and Localization

- Public shell.
- Dashboard shell.
- Admin shell.
- EN/AM behavior.

F. Page Configuration

- Types.
- Schema.
- Registry.
- Resolver.
- Isolation evidence.

G. Backend Compatibility

- Existing contracts inspected.
- Verified integration behavior.
- Unverified contracts.
- Confirmation that no LIVE backend writes occurred.

H. Security and Phase 3 Handoff

- Existing authorization preserved.
- Missing authorization.
- Blocked routes.
- Required Phase 3 work.

I. Tests and Verification

Use a table:

Check| Command| Result| Evidence
TypeScript| actual command| PASS/FAIL/NOT RUN| output
ESLint| actual command| PASS/FAIL/NOT RUN| output
Build| actual command| PASS/FAIL/NOT RUN| output
Unit tests| actual command| PASS/FAIL/NOT RUN| output
E2E| actual command| PASS/FAIL/NOT RUN| output
Accessibility| actual method| PASS/FAIL/NOT RUN| output

J. Risks and Blockers

List unresolved issues and their impact.

K. Acceptance Checklist

Mark each criterion:

- IMPLEMENTED.
- TESTED.
- BLOCKED.
- NOT IMPLEMENTED.
- NOT APPLICABLE.

L. Git and Deployment Status

Explicitly confirm:

- No commit.
- No push.
- No merge.
- No branch switch.
- No deployment.

M. Final Phase Status

Choose exactly one:

- "PHASE 2 COMPLETE — VERIFIED LOCALLY"
- "PHASE 2 PARTIALLY COMPLETE — BLOCKERS REMAIN"
- "PHASE 2 NOT COMPLETE"

Do not claim Preview-verified or Production-verified unless those environments were actually tested with separate authorization.

---

FINAL EXECUTION RULE

Inspect first. Preserve existing work. Implement only Phase 2. Verify every claim. Keep the existing LIVE Supabase backend untouched. Do not cross Git, deployment, package-installation or destructive-operation approval boundaries.

The goal is a stable, reusable foundation for the next ZIKA phases—not a rushed collection of pages.

ZIKA — DREAM • TRADE • GROW