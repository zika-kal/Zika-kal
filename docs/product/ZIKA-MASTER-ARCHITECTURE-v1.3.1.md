# ZIKA --- MASTER PRODUCT, EXPERIENCE & SYSTEM ARCHITECTURE

## DREAM • TRADE • GROW

**Document ID:** ZIKA-MASTER-ARCH-003\
**Version:** 1.3.1\
**Prepared:** 2026-12-18\
**Revision:** 1.3.1 --- targeted brand and design-system correction: restore the
owner-selected Black / White / Orange palette; remove the conflicting
Violet / Cyan / Blue palette; clarify design tokens, theme semantics,
component organization, page-level overrides and implementation
acceptance criteria. This is a narrow revision of v1.3, not a wholesale
architecture rewrite.\
**Purpose:** The single implementation-facing product, experience,
system and execution specification for ZIKA. It consolidates the
owner-approved product direction, reviewed requirements and the known
existing LIVE Supabase backend. It is a specification, not evidence
that any feature is implemented or that execution/deployment is
authorized.\
**Audience:** Project owner, one selected coding agent (GitHub Copilot
OR Claude Code OR another explicitly selected agent), engineers, QA,
security reviewers and future maintainers.

------------------------------------------------------------------------

**Supersedes:** v1.3 as the active master specification. v1.3 remains an
immutable historical baseline; v1.1 and v1.2 remain historical records
and must not be silently overwritten. Use this v1.3.1 file as the single
active architecture and execution reference. Do not combine it with
older prompts that contradict it.

# 0. DOCUMENT AUTHORITY, APPROVAL AND USE

## 0.1 Owner approval statement

On 2026-12-08, the project owner explicitly confirmed in the current
project conversation:

> All ZIKA requirements and specifications recorded in Notion are
> approved.

For this architecture, that statement is treated as owner confirmation
of the product direction, page specifications, role workspaces, design
requirements, module scope and documented workflows. Older Notion labels
such as "proposed", "pending owner review" or "review required" are
superseded **for product-requirement approval** by this explicit owner
confirmation.

This does not change historical Notion pages, falsify their original
status, or mean that every feature is already implemented.

## 0.2 Approval is not execution authorization

The following distinctions remain mandatory:

-   Product/design requirement approved: the intended behavior and
    experience are approved.
-   Local implementation: code changes made in the local repository.
-   Backend change: any change to LIVE Supabase schema, data, RLS,
    grants, RPCs, triggers, functions, buckets or policies.
-   Git operation: commit, push, merge, branch changes.
-   Preview verification: a change actually tested in the Preview
    environment.
-   Production verification: a change actually verified in Production.

Approval of product requirements does not automatically authorize
destructive database operations, LIVE backend changes, Git push/merge or
deployment. Those actions retain their separate approval gates.

## 0.3 Canonical documentation authority and conflict resolution

The active ZIKA Main Project documentation tree and its Main Decision
Log remain the product-requirement source of truth. Backup roots,
backup registries and older duplicate pages are historical/reference
material, not parallel authorities. Do not add Notion URLs to this
implementation document.

The owner has approved the documented ZIKA product requirements. That
approval confirms intended product behavior; it does not prove that a
page is implemented, that a backend contract exists, or that an
execution/release action is authorized.

Use this conflict-resolution order:

1. A later explicit owner decision that clearly supersedes an earlier
   decision.
2. The active Main Decision Log and canonical Main Project source for
   the affected requirement.
3. The most specific applicable approved module/page specification.
4. This consolidated architecture for cross-domain rules and defaults.
5. Repository implementation and tests as evidence of what currently
   exists, not as authority to redefine product requirements.
6. Backup copies, duplicate pages and stale implementation notes are
   historical evidence only.

If two sources at the same authority level conflict, do not guess. Add
an issue with both source titles, the exact conflicting statements,
the affected feature, impact and the one owner decision needed. Continue
independent work that does not depend on the conflict.

Notion review coverage was broad but not proof that every workspace
page, comment, attachment or history entry was inspected. The coding
agent must record exact source access and coverage honestly. Never claim
all Notion content was read unless it was actually read.

## 0.4 Revision 1.3.1 change record

This revision is intentionally limited to the ZIKA brand palette and
Design System implementation requirements. It does not change product
scope, module boundaries, role/permission rules, LIVE Supabase facts,
financial controls, payment restrictions, roadmap dependencies or
release-approval gates. The v1.3 source remains preserved as a historical
baseline. The active palette is Black / White / Flame Orange; the
previous Violet / Cyan / Blue palette is superseded.

## 0.5 How to use this architecture

This document is the implementation-facing synthesis. It does not
replace the detailed Notion specifications. When implementing a page or
module, the implementation agent must read the corresponding canonical
Notion source in full, including tables, page-specific acceptance
criteria and linked requirements **when it has authorized access**.

A local coding agent may not have access to the owner\'s Notion
workspace. Therefore:

-   First check whether an authorized Notion connector/MCP integration
    is available in the current coding environment.
-   If available, read the relevant canonical pages and record their
    titles, IDs, access date and coverage.
-   If unavailable, do not claim to have read them and do not guess
    their contents. Inspect repository documentation exports and this
    architecture, then create/update
    `docs/product/notion-source-register.md` with each source ID, access
    state (`READ`, `EXPORT_AVAILABLE`, `ACCESS_REQUIRED`,
    `NOT_YET_REVIEWED`) and the exact requirement area it governs.
-   Critical Notion requirements should be copied into
    version-controlled `docs/` from owner-approved exports or source
    text. Preserve source title, page ID, original decision IDs, source
    date and any status labels. Do not silently rewrite historical
    decisions.
-   If a critical detailed spec is unavailable, continue only with work
    supported by this architecture and available evidence; mark the
    dependent item `BLOCKED — NOTION SOURCE REQUIRED`. Do not fabricate
    a replacement spec.

If a detailed Notion source contains a more specific approved rule than
this summary, the detailed source governs unless a later explicit owner
decision supersedes it.

Do not silently invent missing behavior. Record genuine contradictions,
unavailable sources and missing technical contracts in the
implementation issue register.

------------------------------------------------------------------------

# 1. PRODUCT VISION AND EXPERIENCE PROMISE

ZIKA is one unified international digital business ecosystem --- not
simply an online shop and not a collection of unrelated dashboards.

ZIKA connects:

-   Customers and learners.
-   Vendors and store operators.
-   Freelancers and creative professionals.
-   Instructors and course creators.
-   Affiliates and referral partners.
-   Business owners.
-   Developers and application owners.
-   Support agents and moderators.
-   Platform administrators.

The platform brings together commerce, digital products, professional
services, education, AI capabilities, business discovery,
growth/affiliate systems, memberships, developer integrations, customer
support and administration.

## 1.1 Core experience promise

A user has **one ZIKA identity** and can gain multiple separately
authorized capabilities. The same canonical profile, username and avatar
follow the user across the platform. The active workspace changes the
navigation and available tasks --- it does not create another account.

The public website should make the ecosystem easy to understand and
discover. Each private workspace should feel like a focused professional
product for its role. Admin operations should be organized by domain
rather than hidden inside one enormous dashboard.

## 1.2 Product principles

1.  Unified identity; independently authorized roles.
2.  Modular product domains with clear ownership.
3.  Public discovery separated from private operations.
4.  Backend and database are authoritative for business state.
5.  Real records only; never fabricate products, reviews, ratings,
    analytics or earnings.
6.  Security and privacy are architectural requirements, not UI
    decorations.
7.  Financial traceability; sales are not profit.
8.  DEMO/SAMPLE payments only until launch preparation and separate
    approval.
9.  English and Amharic are first-class languages.
10. Responsive, accessible and page-specific design.
11. Preserve working code, existing data and the completed LIVE backend.
12. Deliver in dependency-aware phases with verifiable acceptance
    criteria.

------------------------------------------------------------------------

# 2. CANONICAL PRODUCT DOMAINS

The system is a modular monolith with explicit business-domain
boundaries.

\| Domain \| Responsibility \| Primary user-facing surfaces \|
\|\-\--\|\-\--\|\-\--\| \| Core Platform & Identity \| Canonical
profile, authentication, roles, permissions, preferences, sessions,
audit \| Registration, login, account, workspace switching \| \| Public
Website \| Brand, discovery, public information, SEO, marketing \| Home,
About, Contact, FAQ, legal \| \| Marketplace & Commerce \| Product
catalogue, categories, variants, search, cart, checkout, orders,
reviews, wishlist \| Marketplace, shop, product details, customer
shopping \| \| Vendor Ecosystem \| Vendor applications/verification,
stores, vendor catalog and operations \| Vendor workspace, vendor
storefront \| \| Digital Commerce \| Digital product metadata, protected
files, entitlements, download events, licenses \| Digital product pages,
vendor digital products, customer downloads \| \| Services & Freelancing
\| Service listings, freelancer profiles, portfolios, orders, workrooms,
delivery, revisions, reviews \| Services, freelancer directory,
freelancer workspace \| \| Education \| Courses, instructors, lessons,
enrollments, progress, assessments, examinations, results, certificates
\| Courses, student workspace, instructor workspace, admin education \|
\| Growth & Affiliate \| Applications, offers, campaigns, tracking,
attribution, conversions, commissions, rewards \| Affiliate workspace
and public referral discovery \| \| Business Directory \| Business
profiles, listings, verification, inquiries, reviews, discovery \|
Directory, business owner workspace, admin directory \| \| Memberships &
Subscriptions \| Plans, entitlements, membership state, renewal history
\| Membership pages and role-specific plan management \| \| AI Platform
\| AI tool catalogue, provider adapters, requests, jobs, usage, quotas,
cost controls, saved outputs \| AI tools, AI workspace, admin AI
controls \| \| Website Builder \| General-purpose website/page
construction and publishing \| Builder workspace \| \| Vendor Store
Customizer \| Vendor-owned marketplace storefront appearance and content
\| Vendor store customization \| \| Developer Platform \| Developer
profile, applications, access scopes, API docs, keys, quotas, webhooks
and usage \| Developer portal and developer workspace \| \| Finance \|
Ledger, journal, revenue, expenses, costs, commissions, liabilities,
refunds, chargebacks, payouts, reconciliation \| Restricted finance
workspace and role-specific read views \| \| Operations \| Support,
notifications, moderation, knowledge base, escalations \| Customer
support, support agent and moderator workspaces \| \| Administration &
Security \| Domain administration, audit, security events, configuration
and governance \| Admin workspace launcher and domain-specific
workspaces \|

## 2.1 Domain ownership rule

Each domain owns its business rules and exposes typed application
interfaces. Other domains must not casually reach into its private
implementation or mutate its records.

Examples:

-   Commerce owns order lifecycle and checkout orchestration.
-   Finance owns authoritative ledger posting and financial balances.
-   Vendor operations own vendor-specific catalog and fulfillment
    workflows.
-   Education owns course and examination lifecycle.
-   Identity owns canonical account identity and global role/permission
    facts.
-   Business Directory owns business listings; a Business Owner is not
    automatically a Vendor.
-   Website Builder owns general websites; Vendor Store Customizer owns
    marketplace storefront presentation.

Cross-domain workflows must use explicit application services, approved
RPCs or stable contracts. Avoid circular imports and duplicated sources
of truth.

------------------------------------------------------------------------

# 3. USER IDENTITY, ROLES AND WORKSPACE MODEL

## 3.1 One identity

One person has:

-   One canonical ZIKA user account.
-   One canonical profile.
-   One globally unique username.
-   One shared avatar/profile image.
-   One account email and account security context.
-   One language preference and theme preference unless a documented
    per-device override is needed.

Role-specific information belongs to the relevant domain
profile/application, not in duplicate global accounts.

Education explicitly follows this model: Student and Instructor
capabilities use the same existing ZIKA account. A user can hold both
roles when authorized.

## 3.2 Role catalogue

-   Customer
-   Vendor
-   Freelancer
-   Affiliate
-   Student
-   Instructor
-   Business Owner
-   Developer
-   Support Agent
-   Moderator
-   Admin
-   Super Admin
-   Platform Owner

Creator is a capability/profile attribute where appropriate, not an
automatic separate global role. Product Partner/Promoter is a scoped
relationship/capability, not a universal role. Supplier is a business
entity/relationship. Business Owner is distinct from Vendor.

Administrative responsibilities are divided into domain permissions
and dedicated workspaces. `admin`, `super_admin` and `platform_owner`
are not interchangeable universal bypasses. Their permissions must be
explicit, least-privilege, auditable and enforced server-side. Platform
Owner governance actions (such as high-risk platform configuration or
role delegation) require separate permission codes, step-up
verification where supported, reason capture and immutable audit
records. Super Admin has broad operational scope but must not silently
inherit every Platform Owner governance capability.

## 3.3 Workspace switching

After authentication, the user sees only workspaces for which they have
an active, authorized capability.

Workspace switching:

1.  Preserves the same canonical identity.
2.  Changes the active workspace context.
3.  Loads that workspace's navigation and data.
4.  Re-checks access on the server for every protected request.
5.  Does not grant access merely because a workspace card or menu item
    is visible.

Users with multiple roles can switch between Customer, Vendor,
Freelancer, Affiliate, Student, Instructor, Business Owner and Developer
workspaces where authorized. Support Agent, Moderator, Admin, Super
Admin and Platform Owner workspaces are exposed only to specifically
authorized accounts. Super Admin and Platform Owner may use the Admin
shell with separately permission-filtered workspace launchers; do not
invent a duplicate account or expose a workspace solely from a role
label.

## 3.4 Authorization contract

Every protected operation must check, as applicable:

-   Authenticated user/session.
-   Active account status.
-   Required role.
-   Fine-grained permission.
-   Resource ownership.
-   Tenant/business/vendor scope.
-   Record lifecycle state.
-   Database grants.
-   RLS policy.
-   Any required approval/entitlement.

Frontend navigation visibility is not authorization. Server actions and
APIs must validate on the server. PostgreSQL RLS remains an additional
enforcement layer. Do not use service-role access to bypass a missing
grant or policy.

------------------------------------------------------------------------

# 4. GLOBAL EXPERIENCE ARCHITECTURE

ZIKA has separate experience shells. Do not force the public site and
private dashboards into one layout.

## 4.1 Public Website Shell

-   Public header and primary navigation.
-   Brand/logo and marketplace discovery.
-   Search where relevant.
-   Language selector.
-   Theme selector.
-   Account/sign-in actions.
-   Mobile navigation.
-   Page-specific content layout.
-   Consistent footer with support and policy links.

Public pages are SEO-friendly and can render public content without
exposing private dashboard data.

## 4.2 Private Dashboard Shell

-   Workspace-specific sidebar.
-   Shared topbar.
-   Main page content region.
-   Breadcrumbs/page title where useful.
-   Notifications and account menu.
-   Language and theme controls.
-   Responsive sidebar drawer or compact navigation.
-   Dedicated routes for distinct workflows.

A dashboard must not become one long page containing every feature.
Overview pages summarize and link to dedicated pages.

## 4.3 Admin Shell

The Admin experience uses a hybrid workspace switcher:

-   Persistent Global Topbar.
-   Topbar workspace dropdown for quick switching and recent workspaces.
-   Full Workspace Launcher with categories, icons, search and
    favorites.
-   Workspace-specific sidebar.
-   Sidebar is fully replaced when the active workspace changes.
-   Global Topbar remains consistent.
-   Only authorized workspaces are displayed.

Admin domains include:

1.  Overview.
2.  People.
3.  Marketplace.
4.  Services & Freelancing.
5.  Education.
6.  Growth.
7.  AI Platform.
8.  Business Directory.
9.  Finance.
10. Website & Design.
11. Developers.
12. Operations.
13. Security & System.

Each workspace has its own task-oriented pages. Canonical records are
linked, not duplicated between workspaces.

## 4.4 Page-level design independence and standard configuration

Every routable page has a stable page identity and an independently
maintainable design configuration. A page-only change must never
unintentionally change another page.

**Standard implementation convention:** use one colocated
`page.config.ts` (or the repository\'s existing equivalent) for each
routable page. Do not require a `design.tsx` file. The route component
remains the route component; configuration is typed data, not a second
page component.

Example (illustrative; adapt paths and types to the actual repository):

``` ts
// app/[lang]/(public)/marketplace/page.config.ts
import type { PageConfig } from '@/modules/page-management/page-config.types';

export const pageConfig = {
  id: 'public.marketplace',
  route: '/[lang]/marketplace',
  pageType: 'public-directory',
  access: {
    visibility: 'public',
    requiresAuthentication: false,
    allowedRoles: [],
    permissionCodes: [],
  },
  lifecycle: {
    enabled: true,
    publication: 'published',
  },
  design: {
    shell: 'public',
    inherit: {
      brandTokens: true,
      typography: true,
      header: true,
      footer: true,
    },
    layout: 'marketplace',
    sections: ['hero', 'category-navigation', 'featured-items', 'results'],
    overrides: {},
  },
} satisfies PageConfig;
```

The exact schema must be defined once in a shared page-management module
and reused by the page registry, admin editor, preview renderer and
validation. Use the validation library already installed in the
repository; do not add a dependency solely for this example. The example
is not permission to create a database table or assume these fields
exist in LIVE Supabase.

Requirements:

-   Each page has one stable page ID and one independent configuration
    object, registered explicitly.
-   Each page config defines its shell, layout, section composition,
    component variants, responsive overrides and permitted design
    overrides.
-   Each page has independent settings. Editing one page cannot mutate
    another page\'s configuration object or CSS.
-   Explicit inheritance order: **Global design tokens → Shell defaults
    → Page config → Section config → Component variant/override.**
    Inheritance is opt-in and visible in the editor.
-   Global changes update inherited values only. Explicit page overrides
    remain stable unless an administrator intentionally clears or
    changes them.
-   Shared tokens and reusable components are encouraged; shared mutable
    page configuration is prohibited.
-   Use scoped CSS modules, Tailwind variants or equivalent existing
    conventions. Avoid broad global selectors for page-specific styles.
-   Use immutable defaults and validated overrides; no arbitrary
    script/HTML injection.
-   Separate public, vendor-store and role-dashboard shell styling.
-   Support responsive breakpoints and Light/Dark/System themes with
    contrast checks.
-   A page without a custom override inherits the documented default; it
    still has its own page identity and config entry.
-   If the repository already has a sound page registry/config
    convention, extend it rather than creating duplicate configuration
    systems.

## **Page configuration is not an authorization system.** Route handlers, server components/actions, APIs and database RLS must independently enforce access.

# 5. BRAND, DESIGN SYSTEM AND VISUAL LANGUAGE

## 5.1 Brand direction

Premium Professional + Clean Minimal + Functional, with a restrained
futuristic ZIKA identity. The quality bar may be informed by Shopify,
Fiverr, Udemy and Stripe, but ZIKA must have its own visual identity and
must not copy their interfaces.

## 5.2 Official core brand palette

The active ZIKA brand/UI direction is **Black + White + Flame Orange**.
This supersedes the conflicting Violet/Cyan/Blue palette previously
written in v1.3. Do not use Violet, Cyan or Blue as ZIKA primary brand
accents unless the owner makes a later explicit decision.

| Token | Value | Intended use |
|---|---|---|
| Jet Black | `#000000` | Primary dark surfaces, text on light surfaces, high-contrast structure |
| Soft White | `#FFFFFF` | Primary light surfaces, text on dark surfaces and contrast |
| Flame Orange | `#FE5101` | Primary brand accent, primary actions, active states and selective highlights |

`#FE5101` is the current selected Flame Orange value used in this
revision. If an owner-approved source logo/brand asset later establishes
a different exact orange, record that as a new owner decision and revise
the token deliberately; do not silently sample or substitute colors.

The core palette is intentionally limited. Neutral grays may be used
for borders, muted surfaces, disabled states and secondary text, but
must remain supporting UI neutrals rather than additional brand accent
colors. Define neutral values centrally as tokens and verify their
contrast before use.

Accessibility rule: do not assume white text on Flame Orange meets
normal-text contrast requirements. Prefer Jet Black text on Flame Orange
for normal-size button labels unless a measured contrast check proves
another pairing compliant. Never use color alone to communicate status.

## 5.3 Typography

-   Syne: headings and brand display.
-   Inter: English interface/body text.
-   Noto Sans Ethiopic: Amharic interface/body text.
-   Define robust fallbacks and verify Ethiopic glyph rendering, line
    height and wrapping.

## 5.4 Themes

-   Light.
-   Dark.
-   System.

Dark mode must be intentionally designed, not created by mechanically
inverting Light mode. Theme choice should persist according to the
approved preference model.

## 5.5 Visual quality rules

Avoid:

-   Generic AI-template appearance.
-   Excessive gradients or glowing borders.
-   Excessive glassmorphism.
-   Excessive animation or motion.
-   Repeated identical hero/feature sections on unrelated pages.
-   Overcrowded dashboards.
-   Decorative controls that do nothing.
-   Fake metrics, testimonials, product listings or ratings.

Use whitespace, strong typography, clear hierarchy, meaningful imagery,
restrained accent color, accessible contrast and purposeful motion.

## 5.6 Responsive and accessibility requirements

Design for:

-   Small phones.
-   Large phones.
-   Tablets.
-   Laptops.
-   Desktop and large monitors.

Target WCAG 2.2 AA. Include keyboard navigation, visible focus, semantic
landmarks, accessible labels, sufficient contrast, reduced-motion
support, touch-sized controls and responsive tables/forms.

## 5.7 Design-system code organization

The design system is a shared code foundation, not a single oversized
`design.tsx` file and not a second application-wide styling framework.
Use the repository's existing conventions and extend existing UI
primitives. The following is the intended logical organization; it is
not permission to move files or create duplicate systems before the
repository has been inspected.

```text
src/
  styles/
    tokens/                 # centrally defined raw and semantic tokens
    themes/                 # light, dark and system theme mappings
    fonts/                  # font loading and locale-aware font stacks
    globals.css             # reset/base styles and CSS variable bridge
    design-system.css       # shared component primitives only, if needed
  components/
    ui/                     # accessible reusable primitives
    public/                 # public-site composition components
    dashboard/              # workspace composition components
    navigation/
    forms/
    data-display/
  modules/
    page-management/        # page config types, schema, registry, inheritance
    website-builder/        # global public-site page composition/editor
    store-customizer/       # tenant-scoped vendor storefront customization
```

The exact physical paths may differ if the repository already has a
sound equivalent. Do not create duplicate token files, theme providers,
component libraries, page registries or CSS systems. Inspect the current
repository, package dependencies and existing design primitives first.

### 5.7.1 Token responsibilities

Centralize and type the following token groups:

- Core brand colors: Jet Black, Soft White and Flame Orange.
- Neutral color scale and semantic colors: background, surface,
  elevated surface, text, muted text, border, focus, success, warning,
  danger and informational status. Status colors must not become new
  brand accents.
- Typography: font families, weights, sizes, line heights and letter
  spacing.
- Layout: spacing scale, content widths, container sizes and grid gaps.
- Shape: border widths, radii and focus-ring geometry.
- Elevation: shadow levels and layering rules.
- Motion: duration, easing and reduced-motion behavior.
- Breakpoints: the responsive breakpoints actually used by the app.

Do not scatter raw hex values, arbitrary spacing values or one-off
shadows across page components. A token should have one authoritative
definition and a documented semantic purpose.

### 5.7.2 Theme mapping

Support Light, Dark and System modes. Define semantic tokens separately
for each theme; do not mechanically invert the Light theme. The brand
palette remains stable while semantic surface/text/border mappings adapt
to the selected theme. Persist the user's theme preference using the
existing approved application mechanism. Avoid hydration flashes and
ensure theme selection works across public pages and authorized
workspaces.

### 5.7.3 Component library boundaries

Build on the existing accessible UI primitives. Standardize component
contracts and states for buttons, links, inputs, selects, checkboxes,
radiogroups, switches, cards, badges, alerts, dialogs, popovers, menus,
tabs, tables, pagination, navigation, breadcrumbs, tooltips, toasts,
loading/skeleton, empty, error and denied states. Domain-specific
components (for example product cards, course cards, vendor cards and
financial tables) may compose these primitives but must not fork their
basic interaction or accessibility behavior.

Every interactive component must define default, hover, focus-visible,
active, disabled, loading and error states where applicable. Components
must support keyboard interaction, accessible names, visible focus and
responsive behavior. Avoid decorative controls with no working action.

### 5.7.4 Shell and page isolation

Keep Public, Admin, Role Dashboard and Vendor Storefront shells visually
consistent with the same token/component foundation, while allowing
separate navigation, layout and density appropriate to each user
journey. A page-specific design override must remain scoped to that page
and must not leak into another page or tenant. Vendor Store Customizer
must not modify global public-site design tokens or another vendor's
store.

Retain the inheritance order already defined in Section 4.4:
**Global tokens → Shell defaults → Page config → Section config →
Component variant/override.** Inheritance must be explicit and
inspectable; page overrides remain stable when global defaults change.

### 5.7.5 Design governance and safe customization

Global design changes require draft, preview, impact summary, approval,
publish and version/rollback support. Preview representative pages in
Light and Dark themes and at supported responsive sizes. Show which
values are inherited and which are overridden. Do not silently overwrite
page-specific or vendor-specific settings. Store structured,
validated configuration; do not permit arbitrary HTML, JavaScript or
unrestricted CSS injection through the editor.

## 5.8 Design-system acceptance criteria

The foundation is not complete until all of the following are evidenced:

1. One authoritative token source exists; duplicate/obsolete brand
   palettes are removed from active implementation paths.
2. Jet Black, Soft White and Flame Orange are used consistently in
   Light and Dark themes, with semantic neutrals and status colors
   separately defined.
3. Normal text, controls, focus indicators and status messages pass
   applicable WCAG 2.2 AA contrast and keyboard checks.
4. English and Amharic text render correctly with the approved fonts,
   line heights, wrapping and responsive layouts.
5. Shared UI primitives expose consistent interaction states and are
   reused by public and workspace experiences.
6. Global, shell, page, section and component overrides follow the
   documented inheritance order and do not leak across pages or vendors.
7. Theme preference persists and does not cause a visible incorrect
   theme flash during initial render.
8. Representative small-phone, tablet and desktop views are tested.
9. Design customization supports preview, impact review, versioning and
   rollback before global publication.
10. Repository inspection confirms the implementation extends existing
    architecture without unnecessary UI-library replacement or
    duplicate styling/configuration systems.

A design token or component described here is a requirement, not proof
that it already exists. The implementation report must distinguish
specified, implemented, tested and Preview-verified status.

------------------------------------------------------------------------

# 6. PUBLIC WEBSITE --- COMPLETE PAGE ARCHITECTURE

Every public route must have a distinct purpose, information
architecture and layout. Do not simply duplicate the homepage template.

## 6.1 Global public navigation

Primary discovery categories:

-   Marketplace
-   Products
-   Services
-   Freelancers
-   Courses
-   AI Tools
-   Business Directory
-   Memberships
-   Developer Portal

Secondary/footer:

-   About
-   Contact
-   FAQ
-   Help/Support
-   Terms
-   Privacy
-   Refund/Return policy
-   Other launch-required legal policies

Navigation labels and visibility must reflect actual module
availability. Planned or unavailable modules must not appear as if fully
operational.

## 6.2 Home `/[lang]`

Purpose: explain ZIKA and help visitors discover the right ecosystem
area.

Recommended sequence:

1.  Header and primary navigation.
2.  Focused hero with concise value proposition and primary discovery
    action.
3.  Marketplace/product discovery entry.
4.  Curated "Explore ZIKA" module entry cards.
5.  Featured content only when genuine, eligible records exist.
6.  How ZIKA Works / trust and process explanation.
7.  Relevant calls to action.
8.  Footer with navigation, support and policy links.

Homepage must not become a long directory of every feature. Product
cards should include, when supported:

-   Product image.
-   Product name.
-   Current price.
-   Previous price/discount only when a valid discount exists.
-   Rating/review count only when authentic published reviews exist.
-   Vendor/store identity where relevant.
-   Availability/status.
-   View Details.
-   Add to Cart.
-   Buy Now.
-   Wishlist.

Actions must use real backend operations. If a product requires variant
selection, prompt for a valid variant rather than silently choosing an
invalid one.

## 6.3 Marketplace `/[lang]/marketplace`

Purpose: unified discovery entry for marketplace offerings.

-   Category navigation.
-   Search.
-   Filters and sorting.
-   Product/service/digital content types clearly distinguished.
-   Genuine featured/curated records only.
-   Clear empty and no-results states.

## 6.4 Products / Shop `/[lang]/products`

Purpose: physical and eligible commerce catalogue.

-   Category and subcategory browsing.
-   Search and filters.
-   Product cards.
-   Price/currency display.
-   Availability and variant context.
-   Pagination or progressive loading.
-   Product detail navigation.

## 6.5 Product details `/[lang]/products/[slug]`

-   Product media gallery.
-   Name and accurate description.
-   Vendor/store identity where applicable.
-   Price, currency and real discount.
-   Variant selection.
-   Availability.
-   Shipping/fulfillment information where supported.
-   Authentic published reviews.
-   Add to Cart / Buy Now / Wishlist when supported.
-   Related products only from real eligible data.
-   Clear unavailable/suspended state.

## 6.6 Services `/[lang]/services`

-   Service categories.
-   Search/filter.
-   Provider/freelancer profile.
-   Service cards with genuine pricing and scope.
-   Clear delivery expectations.
-   MVP capability boundaries.

## 6.7 Freelancers `/[lang]/freelancers`

-   Public freelancer discovery.
-   Approved profiles only.
-   Portfolio and service summary.
-   Skills/categories.
-   Genuine ratings/reviews only.
-   Profile detail route.

## 6.8 Courses `/[lang]/courses`

-   Course catalogue.
-   Subject/category filters.
-   Instructor identity.
-   Course level/language/duration where available.
-   Price/access type and enrollment eligibility.
-   Published courses only.

Course detail `/[lang]/courses/[slug]`:

-   Overview and learning outcomes.
-   Instructor information.
-   Curriculum/sections/lessons.
-   Preview content only when authorized for public preview.
-   Access/enrollment state.
-   Genuine reviews where supported.

## 6.9 AI Tools `/[lang]/ai-tools`

-   Tool catalogue and categories.
-   Tool capabilities and limitations.
-   Data/privacy notice.
-   Access and entitlement status.
-   Usage/cost disclosure when applicable.
-   No fake tool availability or provider claims.

## 6.10 Business Directory `/[lang]/businesses`

-   Searchable business listings.
-   Category, location/service area and filters.
-   Verification state represented accurately.
-   Listing details with approved contact methods.
-   Genuine reviews subject to eligibility and moderation.
-   Directory is not automatically a checkout marketplace.

## 6.11 Memberships `/[lang]/memberships`

-   Plan comparison.
-   Entitlements and limits.
-   Eligibility and status.
-   Clear DEMO/SAMPLE status where payment-like behavior is shown.
-   No real recurring billing until launch approval.

## 6.12 Developer Portal `/[lang]/developers`

-   Overview of developer platform.
-   Documentation and integration concepts.
-   Eligibility/application path.
-   Security and API policy.
-   Clearly label unavailable endpoints and future capabilities.
-   Do not expose usable secrets or nonfunctional API metrics.

## 6.13 About, Contact, FAQ and Legal

-   About: authentic mission, platform model and ecosystem.
-   Contact: valid contact workflow only.
-   FAQ: truthful operational guidance.
-   Legal: launch-required terms, privacy, acceptable-use, refund/return
    and relevant policies. Do not publish fabricated legal claims;
    require appropriate owner/legal review before Production.

------------------------------------------------------------------------

# 7. PRIVATE WORKSPACES --- PAGE-BY-PAGE INFORMATION ARCHITECTURE

The following pages define the target navigation and functional
responsibility. A page may show a real empty state when no records
exist. Do not create fake records to fill the design.

## 7.1 Customer Workspace

Dedicated routes under `/[lang]/dashboard`:

1.  **Overview** --- account summary, recent activity, useful shortcuts
    and real alerts.
2.  **Orders** --- order history, details, status and eligible customer
    actions.
3.  **Wishlist** --- saved products/services and current availability.
4.  **Addresses** --- shipping/billing addresses and default selection.
5.  **Downloads** --- entitled digital products, license/access state
    and authorized download history.
6.  **My Learning** --- enrollments, lessons, progress and certificates.
7.  **My Services & Projects** --- purchased services, project state,
    milestones, delivery and revisions.
8.  **Memberships** --- plan, entitlement, subscription status and
    billing history.
9.  **Profile** --- canonical personal profile and permitted contact
    information.
10. **Requests** --- customer-submitted requests and their statuses.
11. **Support** --- support tickets, conversations and help access.
12. **Notifications** --- in-app notifications and read/unread state.
13. **Settings** --- general account preferences.
14. **Language** --- English/Amharic selection and preference.
15. **Security** --- password/session/security controls.

Keep each page focused. Do not combine orders, downloads, learning and
support into one large activity page.

## 7.2 Vendor Workspace

Dedicated vendor business-management workspace:

-   Overview --- sales/order/product/store status, operational alerts
    and genuine financial summaries.
-   Store Profile --- public vendor identity and store details.
-   Store Customizer --- entry to the separate vendor storefront editor.
-   Customization Plan --- only where an approved plan/entitlement model
    exists.
-   Store Settings --- vendor-owned store configuration.
-   Store Preview --- responsive preview of the vendor's store.
-   Publishing / Store History --- draft, preview, publish and version
    history where backend workflow exists.
-   Products --- vendor-owned catalogue.
-   Add/Edit Product --- validated product creation and update.
-   Categories --- permitted category assignment/management.
-   Digital Products --- digital product metadata and protected file
    lifecycle.
-   Inventory --- actual inventory/variant status.
-   Product Media --- approved media management.
-   Orders --- vendor-owned orders and details.
-   Fulfillment / Shipping --- supported fulfillment operations.
-   Customer Messages / Customer Records --- only permitted fields and
    purposes.
-   Refund Requests --- request/review workflow; no unauthorized refund
    execution.
-   Service Orders / Project Delivery --- only when vendor is enabled
    for services.
-   Promotions / Discounts --- only approved promotion capabilities.
-   Reviews & Ratings --- eligible reviews and responses.
-   Featured Products / Collections --- where supported.
-   Store Analytics --- genuine, authorized metrics.
-   Earnings --- clearly defined vendor earnings.
-   Commissions --- platform fees/commission details.
-   Expenses --- vendor-entered/imported costs, clearly identified as
    such.
-   Available Balance --- authoritative eligible balance only.
-   Pending Payouts and Payout History --- actual payout states only.
-   Financial Reports --- scoped vendor financial views.
-   Vendor Verification --- application/evidence/status.
-   Team / Collaborators --- only if enabled with scoped permissions.
-   Notifications.
-   Support.
-   Settings.
-   Language.
-   Security.

### 7.2.1 Owner-approved navigation consolidation — 2027-01-01

The Vendor Workspace keeps the capabilities listed above, but its
navigation should group related workflows to reduce repetition. This
is a navigation and information-architecture change, not deletion of
product scope or authorization boundaries.

- **Overview:** operational summary and links to the next useful tasks.
- **My Store:** Store Profile, Store Customizer, Store Management,
  Store Preview, and Publishing & History. Store Management contains
  tabs for Store Pages, Navigation, Store Media, Store SEO, Domain/URL
  and Store Settings. Publishing & History contains separate tabs for
  publishing readiness and immutable version history.
- **Catalog:** Products is the primary page. Add/Edit Product is an
  in-context action/editor, not a separate top-level navigation item.
  Digital Products and Inventory remain distinct views. Categories and
  Product Media are managed in the relevant catalog/editor context
  unless a later verified workflow requires a dedicated page.
- **Sales & Operations:** Orders, Fulfillment/Shipping, Customer
  Messages/Records and Refund Requests. Service Orders/Project Delivery
  appears only for vendors enabled for services.
- **Growth:** Promotions/Discounts, Reviews & Ratings and Store
  Analytics. Featured Products/Collections are grouped into the growth
  experience where supported.
- **Finance:** Earnings, Commissions, Expenses, Available Balance,
  Pending Payouts/Payout History and Financial Reports are tabs within
  one finance workspace. These remain distinct financial concepts and
  must not be collapsed into one ambiguous total.
- **Account:** Vendor Verification, Team/Collaborators, Notifications,
  Support and Settings. Language and Security are Settings sub-tabs;
  canonical global identity and account security remain owned by the
  Core Identity domain.

The responsive desktop sidebar and mobile navigation must expose the
same authorized destinations. Mobile quick links may include Overview,
Products, Orders and Finance, with the remaining pages available from
More. Old deep links may resolve to their corresponding consolidated
page and selected tab; they must not create duplicate navigation
entries.

This consolidation does not activate unsupported backend workflows.
Every action remains subject to verified server-side authorization,
vendor ownership, RLS, approved lifecycle rules and the relevant
backend contract. UI-only preview content must remain clearly labelled
DEMO/SAMPLE and must not be presented as live vendor records.

Vendor isolation is mandatory. Vendor A must not read or mutate Vendor
B's products, orders, customers, private files, earnings or store
configuration.

## 7.3 Freelancer Workspace --- 13 dedicated pages

1.  Overview.
2.  Application.
3.  Profile & Portfolio.
4.  My Services.
5.  Orders.
6.  Workroom & Messages.
7.  Deliveries & Revisions.
8.  Reviews & Ratings.
9.  Earnings & Financial History.
10. Notifications.
11. Settings.
12. Language.
13. Security.

MVP boundary: Service Marketplace first. Project Marketplace, proposals
and broader milestone/project workflows remain future capabilities
unless the canonical module plan explicitly marks a specific item
active. Clearly label deferred functionality; do not present inactive
buttons as operational.

### Owner-approved Service Workspace UI direction — 2027-01-01

The Service Workspace uses one unified freelancer/service-provider workspace; a
freelancer may publish multiple service listings. The responsive navigation
has four primary destinations: Overview, My Services, Orders and More.
The More area exposes Application, Workroom & Messages, Deliveries &
Revisions, Reviews & Ratings, Earnings & Financial History, Profile &
Portfolio, Notifications, Settings, Language and Security. Desktop uses
the workspace sidebar and content shell; mobile uses a four-item bottom
navigation. Service listing details include scope, package tiers, pricing
and delivery expectations. Order lifecycle is represented as new order,
requirements, in progress, delivery, revision and completion.

### Owner-approved Service page placement — 2027-01-01

The public Services page is the entry point to the Service Workspace. Its
service-provider call to action opens the dedicated Service Workspace route,
rather than routing users into the Freelancer discovery/profile experience.
Freelancer identity, profile and portfolio remain distinct from service
catalogue and order operations. The Service Workspace continues to own service
listings, packages, client orders, workroom, delivery/revisions and service
earnings. The legacy freelancer-workspace route remains compatible during
preview transition.

This UI preview is presentation-only. It must not fabricate service listings,
orders, reviews, earnings or payout balances. Each operational area remains
empty or explicitly unavailable until an approved backend contract and
ownership/authorization checks are verified. Project proposal matching and
advanced milestone automation remain deferred.

## 7.4 Affiliate Workspace --- 13 owner-approved pages

1.  Overview.
2.  Application & Profile.
3.  Offers Catalogue.
4.  Campaigns & Tracking Links.
5.  Clicks & Traffic.
6.  Conversions.
7.  Commission & Earnings.
8.  Payouts.
9.  Performance & Levels.
10. Rewards & Exclusive Offers.
11. Notifications.
12. Support.
13. Settings & Security.

MVP: Traditional Affiliate Program. Affiliate Storefront Manager and
external affiliate network integrations are future capabilities.

Journey: Application → Admin review → approval → eligible offers →
permitted campaigns/tracking links → clicks → validated conversion →
Pending commission → return/cancellation period → Confirmed commission →
available balance → payout request/scheduled payout.

Clicks alone never create orders or payable commission. Affiliate
approval does not grant eligibility for every offer or marketing
channel.

## 7.5 Education identity and Student/Instructor workspaces

Education is one integrated module with two workspace capabilities, not
a second identity system.

### Student Workspace

Dedicated pages should cover:

-   Overview.
-   Course Catalogue / Discover.
-   My Courses / Enrollments.
-   Course Learning / Lesson Player.
-   Learning Progress.
-   Assignments / Submissions.
-   Course Quizzes and Exams.
-   Independent Examination Center.
-   Exam Instructions / Eligibility.
-   Exam Attempt.
-   Results / Review.
-   Certificates.
-   Notifications.
-   Support.
-   Profile / Settings / Language / Security, using canonical account
    identity.

The detailed page arrangement must follow the full Education
specification. Course-based assessments and independent exams use shared
examination infrastructure.

### Instructor Workspace

Dedicated pages should cover:

-   Overview.
-   Instructor Application / Status.
-   Instructor Profile.
-   Courses.
-   Course Builder / Curriculum.
-   Sections and Lessons.
-   Learning Resources.
-   Assessments / Question Bank.
-   Course Exams.
-   Independent Exams (permission-gated).
-   Learners / Enrollments.
-   Progress / Submissions / Grading.
-   Certificates / Completion rules.
-   Reviews / Feedback.
-   Earnings / Reports where supported.
-   Notifications.
-   Support.
-   Settings / Language / Security.

New instructors require Admin approval before publishing courses or
independent exams. Trusted instructors may receive granular, scoped
self-publishing permissions. Trusted status is not a universal
permission.

### Education platform behavior

-   Course-based chapter/unit tests, quizzes, assignments, course exams
    and final exams.
-   Independent practice, mock, entrance, grade/subject and professional
    assessments where configured.
-   Shared question bank, exam engine, attempt service, grading, result
    publication, certificates, access checks, notifications and audit.
-   Auto-graded results may be immediate; manual items are released
    after review.
-   Certificates follow configurable completion/final-exam rules.
-   Exam access may be Free, one-time access or Subscription
    entitlement, but any paid access remains DEMO/SAMPLE until
    separately approved.
-   Preserve attempt integrity, time limits, eligibility and result
    privacy.

## 7.6 Business Owner Workspace

Business Owner is separate from Vendor. One account may have both roles,
but records and permissions are distinct.

1.  Overview.
2.  Business Profile.
3.  Business Verification.
4.  My Businesses.
5.  Business Listings.
6.  Products & Services (directory descriptions, not marketplace
    inventory).
7.  Leads & Inquiries.
8.  Customers & Contacts.
9.  Reviews & Ratings.
10. Promotions & Offers.
11. Analytics & Performance.
12. Team & Access Management.
13. Notifications.
14. Support.
15. Settings & Security.

A user may manage multiple businesses only through explicit
membership/ownership grants. Active business context must be explicit.
Business verification evidence remains private.

## 7.7 Developer Workspace --- initial five pages

1.  Overview --- account/application status, required actions, notices
    and support updates. No fabricated API usage or uptime.
2.  Developer Profile --- developer-specific metadata linked to
    canonical identity.
3.  Developer Applications --- register/manage applications and submit
    access requests.
4.  Access & Permissions --- approved scopes, restrictions and review
    state. Do not expose usable secrets or unsupported endpoints.
5.  Security, Notifications & Support --- account protection, notices
    and support.

The full developer API platform (keys, scopes, quotas, webhooks, usage,
versioned endpoints) is staged according to backend readiness and
approved contracts.

## 7.8 Support Agent Workspace

Mandatory capabilities:

1.  Overview & Queue.
2.  My Cases.
3.  Case Workspace.
4.  Knowledge Base.
5.  Escalations & Handoffs.
6.  Notifications.
7.  Profile, Preferences & Security.

Support agents see only assigned/authorized cases and minimum necessary
data. They cannot perform unrestricted Finance, Security, identity
administration, payout or ledger actions. Customer-visible replies and
internal notes must be clearly distinguished.

## 7.9 Moderator Workspace

Mandatory capabilities:

1.  Overview & Moderation Queue.
2.  Reports & Triage.
3.  Content Review.
4.  Decisions & Actions.
5.  Appeals & Re-review.
6.  Policy & Guidance.
7.  Notifications.
8.  Profile, Preferences & Security.

Moderators are not unrestricted admins. Scope by assigned queue, content
domain and jurisdiction. High-impact decisions may require a second
reviewer. AI moderation, if introduced, remains advisory unless
separately approved. No autonomous high-impact enforcement.

## 7.10 Admin Workspaces

Use the Admin global shell described in Section 4.3. Domain-specific
workspaces include:

### Overview

-   Platform operational summary.
-   Genuine cross-domain alerts.
-   Pending queues and recent activity.
-   No fabricated KPIs.

### People

-   User directory and profile context.
-   Role and permission administration.
-   Vendor/freelancer/instructor/developer/business-owner applications
    as domain links.
-   Account status and access review.
-   Sensitive identity evidence access requires explicit permission and
    audit.

### Marketplace

-   Categories and catalogue governance.
-   Product moderation and publication.
-   Vendor/store oversight.
-   Order operational visibility.
-   Review/report queues.
-   Inventory/fulfillment visibility within approved scope.

### Services & Freelancing

-   Service catalogue moderation.
-   Freelancer application/review.
-   Service orders and delivery disputes.
-   Project Marketplace remains gated by its approved phase/MVP status.

### Education

-   Education overview and policy.
-   Instructor applications and permissions.
-   Learner directory in education context.
-   Enrollments and entitlement oversight.
-   Course management and moderation.
-   Assessments/examinations and result governance.
-   Certificates and complaints.
-   Education analytics based on genuine data.

### Growth

-   Affiliate applications and status.
-   Offers/campaign governance.
-   Attribution and conversion monitoring.
-   Commission oversight through Finance-owned records.
-   Rewards and levels where supported.

### AI Platform

-   Tool catalogue.
-   Provider/model configuration.
-   Tool availability and region controls.
-   Quotas and usage/cost monitoring.
-   Abuse alerts and audit.
-   Pause/disable controls with elevated permission.

### Business Directory

-   Business verification.
-   Listing review/moderation.
-   Categories and taxonomy.
-   Reports, reviews and appeals.
-   Business owner access and team governance.

### Finance

-   Ledger/journal views.
-   Revenue, costs, expenses and profit reporting.
-   Vendor/affiliate/instructor payables.
-   Refunds/chargebacks and liabilities.
-   Payout batches and reconciliation.
-   Restricted, audited actions; no arbitrary balance editing.

### Website & Design

-   ZIKA public website content/design governance.
-   Website Builder administration.
-   Vendor Store Customizer oversight.
-   Template/section governance.
-   Publishing and version history.
-   Do not allow vendor editing of the ZIKA global site.

### Developers

-   Developer applications.
-   Access approvals/scopes.
-   API key governance where implemented.
-   Quotas/webhooks/usage where supported.
-   Security review and audit.

### Operations

-   Support queues and escalation.
-   Notification operations.
-   Operational jobs and system status.
-   Knowledge base governance.

### Security & System

-   Security events and audit.
-   Access review.
-   Rate limiting and abuse controls.
-   Configuration and environment visibility.
-   Sensitive policy changes.
-   Least-privilege administration.

Do not duplicate canonical records across these workspaces. Link to the
owning domain and apply permissions there.

------------------------------------------------------------------------

# 8. WEBSITE BUILDER AND VENDOR STORE CUSTOMIZER

These are distinct products with reusable technical primitives but
separate ownership, permissions, content models and publishing
lifecycles.

## 8.1 Full Website Builder

Purpose: allow authorized users to build general-purpose websites using
structured, approved templates, sections and components.

Core capabilities:

-   Multiple websites and pages subject to plan/resource limits.
-   Template, section and component library.
-   Drag-and-drop composition.
-   Global design defaults.
-   Page, section and component overrides.
-   Responsive editing/preview for mobile, tablet, laptop and desktop.
-   Draft, preview, publish, unpublish.
-   Version history and restore.
-   English/Amharic.
-   Asset ownership and permissions.
-   Structured content only.

Initial non-goals:

-   Arbitrary user JavaScript/HTML/CSS/server code.
-   Arbitrary third-party scripts.
-   Full hosting control panel.
-   Unlimited websites, storage or traffic.
-   Multiplayer live editing unless separately scoped.
-   Autonomous AI publishing without user review.

## 8.2 Vendor Store Customizer

Purpose: allow an authorized vendor to customize only their own
marketplace storefront within ZIKA marketplace policies.

Core capabilities:

-   Store identity, logo, cover and approved media.
-   Approved store templates and sections.
-   Global store design settings.
-   Page/section/component controls.
-   Responsive preview.
-   Draft, preview, publish and version history.
-   Locale-aware storefront content.
-   Content remains connected to authoritative vendor/product data.

Hard boundaries:

-   Cannot edit ZIKA global public website.
-   Cannot edit another vendor\'s store.
-   Cannot alter checkout, product ownership, inventory truth, orders,
    commissions, fees, refunds, payments or ledger.
-   Cannot inject arbitrary scripts/code.
-   Cannot bypass moderation or publication policy.

## 8.3 Shared editor infrastructure

May share:

-   Design tokens.
-   Structured component renderer.
-   Template/section registry.
-   Responsive preview engine.
-   Media picker.
-   Versioning primitives.
-   Validation framework.

Must not share:

-   Tenant ownership.
-   Authorization context.
-   Publish authority.
-   Business content models.
-   Store and website lifecycle state.

## 8.4 Admin Global Customization and Design Governance

The Admin Website & Design workspace owns the ZIKA global public-site
design system and platform-approved design governance. It is separate
from vendor storefront customization.

Authorized administrators can manage:

-   Global brand tokens: colors, typography, spacing scale, radii,
    shadows, icon rules and theme defaults.
-   Public-site header, footer, primary navigation and shared shell
    layouts.
-   Global reusable sections, templates and approved component variants.
-   Responsive breakpoints and shared responsive behavior.
-   Global defaults and explicit inheritance rules.
-   Preview, draft, publish, rollback and version history.
-   Design policy, accessibility checks and approved media rules.

Global changes must not silently overwrite page-specific overrides.
Before publishing a global change, the system should show impacted
pages, inherited values, page overrides and responsive/theme
differences. The administrator must be able to preview the change across
representative pages and view a change summary.

## 8.5 Mandatory Page Management workspace

Provide a dedicated Admin workspace named **Website & Page Management**
(it may be integrated into the existing Website & Design workspace while
retaining clear navigation). It must contain these functional areas:

1.  **All Pages** --- searchable page registry, page type, route/slug,
    owner/domain, locale, visibility, publication state and last update.
2.  **Page Designer** --- edit one page\'s independent design module,
    sections and content configuration.
3.  **Global Design** --- brand tokens, shared shells, global templates
    and inheritance.
4.  **Navigation Manager** --- header, footer, menus, ordering, labels
    and visibility.
5.  **SEO Manager** --- metadata, canonical URLs, Open Graph, sitemap
    and locale-specific SEO.
6.  **Page Permissions** --- public/private visibility, authentication
    requirement and allowed roles.
7.  **Publishing & Scheduling** --- draft, preview, publish, unpublish,
    schedule and maintenance mode.
8.  **Version History** --- snapshots, comparison, restore and audit
    trail.
9.  **Analytics** --- privacy-aware page performance and conversion
    indicators.
10. **Redirect & Error Management** --- redirects, broken links,
    unpublished routes and custom error pages.

### Page-level controls

For each eligible page, an authorized administrator can:

-   Enable or disable the page.
-   Set public or private visibility.
-   Set publication state: Draft, Published or Archived.
-   Rename the display title and change the route/slug with collision
    checks and redirect handling.
-   Duplicate a page using a new page identity and independent design
    configuration.
-   Schedule publication or unpublication.
-   Enable a controlled maintenance state.
-   Preview before publishing.
-   Archive a page and recover it where policy permits.

**Do not hard-delete pages by default.** Use archive/soft-delete,
dependency checks, confirmation and recovery safeguards. Critical system
routes (authentication, checkout, payment callbacks/webhooks, admin, API
endpoints and security routes) must be protected from ordinary page
hiding, deletion, slug changes or design edits. Require elevated
permission and explicit confirmation for exceptional changes.

### Public visibility, publication and enablement are separate dimensions

These states must never be conflated:

-   **Public = TRUE/FALSE:** determines whether the page is intended for
    unauthenticated public discovery/access, subject to server-side
    route rules.
-   **Publication = Draft/Published/Archived:** determines whether a
    version is released.
-   **Enabled = TRUE/FALSE:** operational switch controlling whether the
    page route is available; disabled pages should resolve to a
    controlled unavailable/maintenance response.

A page can be Published but Private (for authenticated/authorized
audiences), or Draft and Public-intended but not yet released. A private
page must not become accessible simply because its route is known.

Additional independent controls:

-   Show in Navigation.
-   Show in Footer.
-   Enable SEO/indexing.
-   Require Authentication.
-   Allowed Roles/Permissions.
-   Scheduled publish/unpublish timestamps and timezone.
-   Maintenance mode and optional maintenance message.

Examples: public Marketplace and public Products pages can be enabled,
published and Public=TRUE; Developer Portal may be Public=FALSE or
require authentication depending on its approved access model;
customer/vendor/admin dashboards are not public and require
authenticated role authorization. These are examples, not a substitute
for each page\'s approved access specification.

**Security rule:** Public=FALSE, hidden navigation or an unlisted route
is not an authorization boundary. Server-side authentication, RBAC,
permission checks and database RLS must enforce access.

## 8.6 Vendor Customization Governance

Vendor customization has two distinct control layers:

**Platform admin governance**

-   Manage vendor store templates and approved sections/components.
-   Define allowed color/font/layout ranges, media constraints and
    responsive rules.
-   Set customization limits by vendor status or plan only where the
    actual entitlement model supports it.
-   Review, moderate, approve, reject, suspend or revert vendor
    storefront publications.
-   Maintain a clear policy explaining what vendors can and cannot
    customize.

**Vendor self-service editor**

-   A vendor can edit only stores they own or are explicitly authorized
    to manage.
-   Customize store logo, cover, approved colors/fonts, layout, pages,
    sections and product presentation.
-   Preview mobile, tablet and desktop layouts.
-   Save drafts, preview, publish and inspect version history.
-   Keep storefront presentation connected to authoritative product and
    vendor records.

A vendor must never be able to change another vendor\'s store, ZIKA\'s
global website, checkout behavior, prices through design settings,
inventory truth, product ownership, orders, commissions, fees, refunds,
payment state or financial ledger. Do not allow arbitrary script
injection or unreviewed executable code. Enforce tenant ownership on the
server and in RLS where applicable.

## 8.7 Page versioning, publishing and audit

-   Save immutable page-design/content snapshots or equivalent version
    records.
-   Record actor, timestamp, page identity, version, change summary and
    publication action.
-   Provide compare/diff before restore or publish.
-   Restoring a version creates a new version; it does not erase
    intervening history.
-   Draft edits must not affect the live published version until
    publication succeeds.
-   Publishing should validate required fields, links, media
    permissions, responsive configurations, locale completeness and page
    access policy.
-   Where a publish action spans multiple records, use a safe atomic
    workflow or a recoverable publish job.
-   Audit administrative and vendor publishing/moderation actions.

## 8.8 SEO, localization, analytics and error handling

**SEO and localization**

-   Per-locale SEO title, meta description, Open Graph image and
    canonical URL.
-   Locale-aware route/slug strategy for English and Amharic; prevent
    slug collisions.
-   Sitemap inclusion and indexing controls consistent with visibility
    and publication state.
-   Private, draft, disabled and unauthorized pages must not leak
    through sitemap, metadata or cached HTML.

**Privacy-aware analytics**

-   Page views, unique-visitor estimates, traffic sources, top pages and
    conversion events where consent/privacy rules permit.
-   Define retention, aggregation and access permissions.
-   Do not fabricate analytics or expose identifiable visitor data to
    unauthorized roles.

**Redirect and error management**

-   Redirect manager with loop detection and conflict checks.
-   Broken-link and missing-asset checks.
-   Custom 404, 403 and 500 experiences.
-   Safe behavior for archived, disabled, draft and unpublished routes.
-   Never reveal internal stack traces, private resource identifiers or
    authorization details in public error responses.

## 8.9 Page configuration and security architecture

Treat page configuration as structured, validated configuration --- not
executable user code. A conceptual page record/configuration should
include a stable page ID, route/slug, page type, domain/owner, locale,
enabled state, public visibility, publication state, navigation/footer
flags, SEO settings, access policy reference, design-config version,
published-version reference and audit metadata. This is a logical model,
not an instruction to create new LIVE tables. First inspect the actual
repository and LIVE schema; implement with existing approved
capabilities where possible. Any missing backend persistence or RPC must
be documented as a blocker and separately approved before changing LIVE
Supabase.

Validate configuration on the server. Apply strict schemas, permission
checks, ownership checks, safe media references, route collision checks
and rate limits. Do not trust client-side role, owner or publication
fields. Cache keys and revalidation must respect locale, page version,
visibility and authorization so private or draft content cannot leak.

------------------------------------------------------------------------

# 9. LIVE SUPABASE BACKEND --- SOURCE OF TRUTH

## 9.1 Existing backend state

The backend has already been built and exported. Do not rebuild it from
the conceptual database document.

Known verified project identity:

-   Supabase project: `zika`
-   Project reference: `cvjzxkfdeyseqatdsept`
-   Region: `eu-west-3`
-   Status previously verified: `ACTIVE_HEALTHY`

Previously verified baseline:

-   LIVE migration history: 110 records.
-   Latest known migration:
    `20261121155725_zika_db09_db11_db10_db15_query_index_followup_v1`.
-   App tables: 103 public + 6 private = 109.
-   A broader catalog inventory later reported 151 ordinary/partition
    tables across all schemas, 9 views, 5 sequences and 75 triggers.
    These counts have different scopes; always query the actual current
    LIVE catalog before relying on a count.
-   Local restore validation found 213 foreign keys with no
    orphan/unvalidated FK issues at the time of that validation.
-   RLS enabled across the 109 application tables; 198 policies in the
    earlier validation; 32 FORCE RLS tables in that report.
-   149 functions were inventoried in the local restore validation.
-   8 storage buckets were inventoried; 7 private and one public
    `public-media`.
-   Storage objects were zero at the time of the backup.
-   A later MCP/security-advisor review reported **81 SECURITY DEFINER
    functions callable by `authenticated` and 1 callable by `anon`**.
    This is a historical review finding, not proof that all 82 functions
    are vulnerable. Each function requires individual review of
    definition, owner, `search_path`, EXECUTE grants, caller identity
    checks, row/tenant authorization, input validation, dynamic SQL and
    data exposure. Reconfirm the current LIVE state before relying on
    these counts.
-   Final backup at `/root/zika-backups/ZIKA-FINAL-BACKUP-20261128` was
    verified with 110 migration SQL files and SHA256 checks.

These are historical verified facts, not a substitute for a fresh
read-only LIVE inspection before each integration change.

## 9.2 Backend-first reconciliation rule

The LIVE Supabase schema and runtime security behavior govern the
existing application integration.

Before implementing a data operation, verify:

-   Exact table/view/function name.
-   Exact columns and data types.
-   Primary/foreign/unique/check constraints.
-   Relationship names and cardinality.
-   RPC identity arguments and return type.
-   Full RPC definition and transaction behavior.
-   SECURITY DEFINER/INVOKER.
-   EXECUTE grants.
-   Table grants.
-   RLS enabled/forced state and exact policy expressions.
-   Trigger behavior.
-   Runtime execution identity.
-   Ownership and tenant boundaries.
-   Storage bucket visibility and object policies.

A policy does not itself grant SQL table privileges. Both grants and RLS
must permit the operation.

## 9.3 Current known frontend/schema mismatches to re-verify

Earlier read-only Copilot reconciliation found legacy frontend
assumptions including:

-   `addresses` versus LIVE `customer_addresses`.
-   `cart_items` versus `customer_carts` and `customer_cart_items`.
-   `wishlists` versus `customer_wishlist_items`.
-   `downloads` versus `digital_product_entitlements` and
    `digital_download_events`.
-   `support_messages` versus `support_ticket_messages`.
-   `create_order_atomic` RPC absent.
-   LIVE order ownership field `customer_id`, not assumed `user_id`.
-   LIVE order total `grand_total`/`subtotal`, not assumed
    `total_amount`.
-   Cart item references use `variant_id`.
-   Product availability uses actual LIVE status fields, not assumed
    `is_active`.
-   Notifications and profiles have SELECT paths but earlier inspection
    found missing direct authenticated UPDATE grants.
-   Support writes should use verified RPCs such as
    `support_open_ticket` and `support_reply_ticket` where their current
    definitions and grants permit.
-   Digital downloads should use verified entitlement/download RPC
    contracts such as `get_zika_digital_entitlement` and
    `consume_digital_download`, after rechecking current signatures and
    execution security.
-   `complete_demo_order_payment(p_order_id uuid)` completes an existing
    eligible DEMO order; it does not create an order.

Do not blindly copy this list. Re-verify the current LIVE catalog and
the local code call sites.

## 9.4 SECURITY DEFINER review register

The previously reported 81 authenticated-callable and 1
anonymous-callable `SECURITY DEFINER` functions are a **known
security-review item**. Their presence alone is not a confirmed
vulnerability. Phase 1 must produce a function-by-function inventory
containing:

-   Schema, function name, identity arguments and return type.
-   `SECURITY DEFINER` or `SECURITY INVOKER`, owner and pinned/validated
    `search_path`.
-   EXECUTE grants by role, including `PUBLIC`, `anon` and
    `authenticated`.
-   Whether `auth.uid()` or another trusted identity is checked where
    required.
-   Explicit tenant/row ownership checks and whether RLS is bypassed by
    execution context.
-   Validation of caller-controlled arguments, dynamic SQL and object
    references.
-   Sensitive data returned or side effects performed.
-   Risk classification (`NO ISSUE FOUND`, `HARDENING`,
    `CONFIRMED ISSUE`, `NEEDS OWNER DECISION`) with evidence.

Do not mass-revoke grants or rewrite functions based only on the count.
Do not modify LIVE functions, grants or policies without separate,
specific owner approval. A confirmed critical exposure must block the
affected feature/release path until an approved remediation is applied
and verified; independent local work may continue. Record unresolved
items in `docs/security/security-review-register.md`.

## 9.5 Backend changes remain separately gated

The existing LIVE backend must not be modified as a side effect of
frontend integration.

No schema writes, migrations, grants, RLS changes, RPC
creation/modification, trigger/function changes, storage bucket changes
or data mutation unless the owner explicitly approves that specific
backend change.

If a feature needs a missing backend contract:

1.  Do not bypass authorization.
2.  Do not invent an RPC or table.
3.  Do not use service role to evade policy.
4.  Mark the feature BLOCKED with exact evidence and proposed backend
    requirement.
5.  Continue independent frontend work that can safely proceed.
6.  Do not claim the feature is complete.

------------------------------------------------------------------------

# 10. APPLICATION AND CODE ARCHITECTURE

## 10.1 Architectural style

Use a **Modular Monolith + explicit domain boundaries +
layered/hexagonal application structure**.

Do not introduce microservices prematurely.

## 10.2 Logical layers

1.  Experience / Presentation --- public pages, private workspaces,
    builder interfaces.
2.  API / Application --- server actions, route handlers, request
    validation, use cases.
3.  Domain modules --- commerce, vendor, education, finance, etc.
4.  Ports / Adapters --- Supabase, storage, email, search, AI providers,
    future payment providers.
5.  Data access --- typed repositories/query services and mapping.
6.  PostgreSQL --- authoritative relational state, constraints, RLS and
    financial ledger.
7.  Cross-cutting --- identity, authorization, localization, audit,
    observability, jobs and configuration.

## 10.3 Technology direction

Use the actual compatible versions already present in the repository.
The documented direction is:

-   Next.js + React.
-   TypeScript.
-   Tailwind CSS.
-   The existing ZIKA custom UI primitives and established component
    conventions already in use. Do not introduce shadcn/ui or another
    component library merely because an older proposal mentioned it.
-   Supabase Auth + PostgreSQL + RLS + Storage.
-   Vitest and Playwright.
-   PostgreSQL search initially.
-   Provider-independent AI adapters.
-   REST-style application APIs initially.

Do not upgrade or replace working packages just to match a generic
recommendation. Inspect `package.json`, lockfile, Next.js version,
Tailwind version, Supabase SDK versions and CI before changing code.

## 10.4 Suggested domain code organization

Adapt to the repository's actual existing structure; do not force a
large rewrite. The intended logical boundaries are:

``` text
src/
  app/
    [lang]/
      (public)/
      dashboard/
      vendor/
      freelancer/
      affiliate/
      student/
      instructor/
      business/
      developer/
      support/
      moderator/
      admin/
      builder/
  components/
    ui/
    public/
    dashboard/
    navigation/
    forms/
    data-display/
  modules/
    identity/
    marketplace/
    commerce/
    vendors/
    digital-products/
    services/
    freelancing/
    education/
    affiliates/
    business-directory/
    memberships/
    ai/
    website-builder/
    store-customizer/
    page-management/
    developers/
    finance/
    support/
    notifications/
    moderation/
    administration/
  lib/
    supabase/
    authorization/
    localization/
    validation/
    errors/
    storage/
    observability/
  types/
    database/
    domain/
    api/
  i18n/
  styles/
```

**Illustrative colocated page pattern:**

``` text
app/
  [lang]/
    (public)/
      marketplace/
        page.tsx
        page.config.ts
        loading.tsx
        error.tsx
        _components/
    (workspaces)/
      vendor/
        store/
          page.tsx
          page.config.ts
          _components/
modules/
  page-management/
    page-config.types.ts
    page-config.schema.ts
    page-registry.ts
    inheritance.ts
    access-policy.ts
```

The actual repository may use a different route-group structure. The
requirements are one page identity, one typed page config per routable
page, one shared schema/registry and independent design state---not
these exact paths.

`page.config.ts` should export static, typed, validated configuration.
It must not contain secrets, database credentials, privileged
authorization decisions or user-supplied executable code. Keep dynamic
page content in approved data sources; keep design config in the
design/configuration layer. If the admin editor needs persistent
configuration and no verified backend contract exists, implement only a
safe local preview/prototype and mark persistence/publishing `BLOCKED`;
do not invent LIVE tables/RPCs.

This is a logical target, not permission to move every existing file.
Keep current working paths where reasonable and migrate incrementally.
Do not rename or reorganize broad areas merely to match the diagram.

## 10.5 Data-access contracts

-   Generate/maintain TypeScript database types from the actual LIVE
    schema using compatible installed tooling.
-   Keep database row/insert/update types separate from domain and UI
    view models.
-   Map database names at repository/service boundaries.
-   Avoid `any`, broad unsafe casts and fabricated table interfaces.
-   Centralize common ownership and error handling.
-   Validate all input server-side.
-   Use typed RPC wrappers with exact argument names.
-   Avoid exposing raw database internals to UI components.
-   Never put service-role credentials in browser bundles.

## 10.6 API contract

API categories:

-   Public read APIs.
-   Authenticated user APIs.
-   Role-scoped APIs.
-   Administrative APIs.
-   Internal module interfaces.
-   Approved external callbacks/webhooks.
-   Future versioned developer APIs.

Every API must define:

-   Method and route.
-   Authentication.
-   Permission and ownership rules.
-   Request schema.
-   Response schema.
-   Error contract.
-   Idempotency requirements.
-   Rate limit.
-   Audit behavior.
-   Test coverage.

Use idempotency for operations that may be retried and have
business/financial effects.

------------------------------------------------------------------------

# 11. SECURITY ARCHITECTURE

Security follows Defense in Depth, Least Privilege, Secure by Default
and Deny by Default.

## 11.1 Authentication

Use existing Supabase Auth integration:

-   Registration/login/logout.
-   Email verification where configured.
-   Password recovery.
-   Session refresh and expiry.
-   Secure cookies.
-   Optional MFA when supported and approved.
-   Account recovery protection.

Do not implement custom password cryptography or store plaintext
passwords.

## 11.2 Authorization

For every route/action/API:

-   Authenticate.
-   Check account status.
-   Check role and fine-grained permission.
-   Check ownership and tenant scope.
-   Validate business-state transition.
-   Enforce database grants and RLS.
-   Audit sensitive actions.

## 11.3 Multi-tenant isolation

-   Vendor A cannot access Vendor B resources.
-   Business team members can access only businesses to which they are
    assigned.
-   Freelancer workrooms are limited to authorized participants.
-   Course content and exam attempts follow enrollment/entitlement.
-   Private support cases are assigned/permission scoped.
-   Developer applications and credentials are owner/scoped.
-   Website Builder websites and Vendor Store Customizer stores have
    independent tenant ownership.

Test IDOR and cross-tenant access explicitly.

## 11.4 Sensitive data

Minimize collection and display. Mask sensitive values by default.
Verification evidence, private documents, payment data, private messages
and security investigations require specific permissions and audit.

## 11.5 Rate limits and abuse controls

Protect authentication, password recovery, search, forms, uploads,
public APIs, AI generation, referral tracking, support submissions and
sensitive actions.

## 11.6 Security testing

-   Cross-user and cross-vendor access.
-   Role escalation.
-   Missing permission.
-   RLS denial.
-   Missing SQL grant.
-   IDOR.
-   Invalid state transitions.
-   Duplicate submissions/idempotency.
-   Private storage authorization.
-   API rate limits.
-   Secret exposure.
-   Audit integrity.

Never weaken tests to obtain a green build.

## 11.7 Secrets, tokens and MCP configuration

-   Never commit PATs, Supabase keys, service-role keys, database
    passwords, OAuth tokens, webhook secrets or private certificates.
-   Keep real secrets in the user\'s approved secret store or local
    environment files excluded by Git. Use environment-variable
    references in MCP/config files; never paste token values into JSON,
    source code, documentation, shell history, screenshots or Copilot
    prompts.
-   Before creating or editing any local secret file, inspect
    `.gitignore` without printing secret contents. Ensure `.env`,
    `.env.*` and local credential files are ignored; allow only safe
    templates such as `.env.example` containing placeholders.
-   Use least-privilege tokens. Prefer read-only scopes for
    inspection/MCP work; grant write scopes only when a separately
    approved task genuinely requires them. Set expiration where
    supported.
-   MCP configuration may contain references to environment variables,
    but must not embed credential values. Never copy a PAT into
    `.mcp.json`, `.vscode/mcp.json`, project settings or repository
    files.
-   Do not print or echo secret values during diagnostics. Report only
    variable names/presence and safe metadata.
-   If a credential is found in tracked files, logs or chat output, stop
    exposing it, report the exact file/location without repeating the
    value, and ask the owner to rotate/revoke it through the provider\'s
    secure interface. Do not automatically rotate or revoke credentials.
-   Do not change MCP server configuration, `.mcp.json`, `.vscode/**` or
    other environment integration settings without explicit owner
    approval.

------------------------------------------------------------------------

# 12. FINANCIAL ARCHITECTURE AND PAYMENT POLICY

ZIKA uses one canonical, traceable, append-oriented financial ledger.

## 12.1 Keep these values distinct

-   Gross sales / GMV.
-   Discounts.
-   Taxes.
-   Shipping.
-   Refunds.
-   Chargebacks.
-   Payment/provider fees.
-   Recognized platform revenue.
-   Vendor payable.
-   Freelancer payable.
-   Affiliate commission liability.
-   Instructor earnings.
-   Cost of goods/services.
-   Direct operating costs.
-   General expenses.
-   Gross margin.
-   Actual platform profit.
-   Outstanding liabilities.
-   Payouts and settlement state.

Total sales must never be represented as profit.

## 12.2 Ledger integrity

-   Preserve immutable posted history.
-   Corrections use linked reversal/adjustment entries with actor and
    reason.
-   Every movement has source reference, actor/system, timestamp,
    currency, state, idempotency key and audit reference.
-   Enforce balanced postings per currency/accounting policy.
-   Prevent duplicate transaction processing.
-   Reconcile orders and settlement records before marking funds
    settled.
-   Do not permit arbitrary balance edits.

## 12.3 Payment boundary

Before launch preparation and separate explicit approval:

-   DEMO/SAMPLE payments only.
-   Never collect real card data.
-   Never initiate real transactions.
-   Never activate real vendor/affiliate payouts.
-   Never activate real recurring billing.
-   Label demo states clearly.
-   No paid AI/provider API calls without approval.

Later payment-gateway evaluation must verify Ethiopia and international
eligibility, legal entity requirements, supported currencies, fees,
settlement, withdrawals, refunds, chargebacks and compliance. Never
assume a provider supports a country or business model.

------------------------------------------------------------------------

# 13. STORAGE AND PRIVATE CONTENT

Separate public assets from private files.

Public examples:

-   Approved product images.
-   Public category imagery.
-   Public logos/profile images.
-   Published course/service thumbnails.
-   Public marketing assets.

Private examples:

-   Digital product originals.
-   Course materials.
-   Service deliverables.
-   Verification evidence.
-   Support attachments.
-   Private business documents.

Requirements:

-   Verify identity, permission and resource ownership server-side.
-   Use private buckets and short-lived authorized access for private
    files.
-   Do not expose permanent public URLs for private content.
-   Validate MIME type, size, extension and file safety.
-   Track ownership, metadata, version and integrity.
-   Keep Preview and Production storage isolated.
-   Do not create buckets or change storage policies without approval.
-   If an authorized download workflow is absent, report BLOCKED rather
    than bypassing it.

------------------------------------------------------------------------

# 14. LOCALIZATION AND INTERNATIONALIZATION

Initial languages:

-   English (`en`), LTR.
-   Amharic (`am`), LTR.

Requirements:

-   Centralized translation resources.
-   No hardcoded user-facing strings in feature components.
-   All public pages, dashboards, forms, notifications, errors and empty
    states localized.
-   Visible language selector in public navigation, dashboards, mobile
    navigation and account settings.
-   Switching language should preserve current route and avoid losing
    form progress.
-   Preference priority: explicit user selection, saved account
    preference, browser/device preference where appropriate, then
    default.
-   Use Noto Sans Ethiopic for Amharic and Inter for English UI.
-   Locale-aware dates, numbers, currencies and time zones.
-   User-generated content is not automatically translated.
-   New languages must be addable without redesigning modules.

------------------------------------------------------------------------

# 15. MODULE LIFECYCLE AND FEATURE STATES

Every module, route and action must reflect its actual capability
status.

Use explicit states:

-   ACTIVE --- functional and backed by verified capability.
-   DEMO ACTIVE --- intentionally simulated and clearly labeled.
-   COMING SOON --- approved future capability not yet available.
-   DISABLED --- intentionally unavailable.
-   BLOCKED --- implementation cannot safely proceed due to missing
    backend/contract/permission.
-   DEFERRED --- deliberately scheduled for a later phase.

Never present a nonfunctional button as active. Prefer hiding
unavailable actions or showing a truthful disabled state with
explanation.

------------------------------------------------------------------------

# 16. DEVELOPMENT ROADMAP --- DEPENDENCY-AWARE EXECUTION

The original roadmap's major sequence is preserved, with the already
completed LIVE backend work treated as existing infrastructure rather
than rebuilt.

## Phase 0 --- Project baseline and documentation lock

-   Confirm canonical Notion sources and owner approval.
-   Read this architecture and all linked detailed specs.
-   Inspect repo, Git state and current implementation.
-   Record current baseline and protected paths.
-   Establish a page/module implementation matrix.

**Phase MVP boundary:** Create a verified repository baseline,
page/module inventory, source register and phase tracker; no product
feature code is required.

**Exit:** source-of-truth map, repo baseline, page inventory and no
unresolved critical scope ambiguity.

## Phase 1 --- Backend-to-application compatibility foundation

-   Read-only deep LIVE Supabase schema inspection.
-   Inspect exact grants/RLS/RPC/function/storage behavior.
-   Inspect local Supabase clients, auth, RBAC, server actions and
    services.
-   Build LIVE-to-local mapping.
-   Generate accurate Database types.
-   Establish typed repositories/query services and error contracts.
-   Identify missing backend contracts without modifying LIVE.

**Phase MVP boundary:** Verify only the backend contracts used by the
first implementation slices (auth/profile, public catalogue, customer
addresses/cart/order path); create a read-only operation map and
accurate types. Do not re-audit unrelated domains exhaustively before
their phase.

**Exit:** every active data-access operation has verified schema,
permission and runtime context or an explicit BLOCKED record; the
SECURITY DEFINER review register includes all functions found in the
inspected scope, including the previously reported callable set, with
evidence-based risk classifications and any critical exposure explicitly
release-blocked.

## Phase 2 --- Application foundation and design system

-   Preserve existing app architecture and working features.
-   Stabilize public/dashboard/admin shells.
-   Centralize the official Black / White / Flame Orange design tokens,
    semantic theme mappings, fonts, icons and responsive primitives.
-   Implement the design-system code organization and acceptance
    criteria in Sections 5.7–5.8, extending existing repository
    components rather than introducing duplicate systems.
-   Establish the standard independent per-page `page.config.ts` (or
    repository-compatible equivalent) configuration modules and shared
    schema/registry.
-   Implement explicit Global → Shell → Page → Section → Component
    inheritance and override isolation.
-   Establish page configuration schema and design-editor validation.
-   Centralize localization.
-   Standardize loading/empty/error/denied/success states.
-   Ensure route-level authorization.

**Phase MVP boundary:** Deliver the working public/dashboard/admin
shells, core tokens/themes/fonts, EN/AM foundation, responsive
primitives and typed per-page config registry for the first
representative routes.

**Exit:** consistent shells and tokens, page isolation, EN/AM,
Light/Dark/System and responsive baseline.

## Phase 3 --- Identity, RBAC and workspace routing

-   Reconcile existing auth/profile/role implementation.
-   Multi-role account behavior.
-   Authorized workspace launcher/switcher.
-   Permission-aware navigation.
-   Server-side route/action authorization.
-   Session/security pages.

**Phase MVP boundary:** Deliver sign-in/session handling,
role/permission resolution, authorized workspace entry and server-side
route/action guards for the roles needed by the MVP.

**Exit:** role and ownership tests pass; no workspace visibility-only
security.

## Phase 4 --- Public website

-   Home.
-   Marketplace/products and product details.
-   Services and freelancer discovery.
-   Courses and course details.
-   AI Tools catalogue.
-   Business Directory.
-   Memberships.
-   Developer Portal.
-   About, Contact, FAQ and legal routes.

**Phase MVP boundary:** Deliver the home page plus usable
Marketplace/Products, Services, Courses and About/Contact/FAQ entry
pages with real/empty states, navigation, SEO basics and bilingual
layouts; advanced page analytics/editor tools remain later slices.

**Exit:** page-specific design, SEO, EN/AM, genuine data only,
functional authorized actions.

## Phase 5 --- Customer workspace

-   All 15 customer pages.
-   Addresses, wishlist, cart, orders, downloads and notifications
    integrated only through verified backend contracts.
-   Learning, services/projects and memberships pages show accurate
    states.
-   Profile/settings/language/security.

**Phase MVP boundary:** Deliver customer overview, profile/settings,
addresses, wishlist, cart, order list/detail, notifications and
downloads only where verified contracts exist; blocked actions must be
explicit.

**Exit:** customer workflows, ownership isolation and responsive
bilingual tests pass; blocked workflows clearly identified.

## Phase 6 --- Ecommerce and orders

-   Product catalogue/variants.
-   Cart.
-   Checkout contract.
-   Order creation and order details.
-   Demo payment completion only after a valid order exists.
-   Inventory and fulfillment integration.
-   Refund eligibility/workflow.

**Phase MVP boundary:** Deliver real catalogue/product details,
variant-aware cart and a server-validated DEMO checkout path only if a
verified order-creation contract exists. If not, catalogue/cart remain
usable and order creation is BLOCKED; do not fake a successful order.

**Exit:** no browser-calculated authoritative totals; server-side
validation; idempotent checkout; accurate order state. If LIVE lacks the
required checkout RPC, this phase remains BLOCKED for order creation
while safe UI/catalog work continues.

## Phase 7 --- Vendors and digital products

-   Vendor workspace and store profile.
-   Vendor products and variants.
-   Digital products and private file handling.
-   Entitlements/downloads.
-   Store Customizer.
-   Vendor order/fulfillment.
-   Reviews, commissions and payout views.

**Phase MVP boundary:** Deliver vendor onboarding/profile, own-store
public page, product/variant management, private digital
entitlement/download flow and a minimal vendor order view, only where
contracts exist.

**Exit:** vendor isolation, protected files, entitlement enforcement and
accurate financial read views.

## Phase 8 --- Services and freelancing

-   Freelancer onboarding/profile/portfolio.
-   Service catalogue.
-   Service orders/workroom.
-   Delivery/revisions/reviews.
-   Earnings visibility.
-   Future Project Marketplace only at its approved stage.

**Phase MVP boundary:** Deliver freelancer profile/portfolio, service
discovery/detail, service request/order lifecycle and a basic private
workroom; defer advanced proposal matching and automation.

**Exit:** participant ownership, private workroom and service lifecycle
tests pass.

## Phase 9 --- Education

-   Student/Instructor workspaces.
-   Course catalogue and course builder.
-   Lessons and protected resources.
-   Enrollments and progress.
-   Question bank and shared exam engine.
-   Independent Examination Center.
-   Grading/results/certificates.
-   Admin Education workspace.

**Phase MVP boundary:** Deliver course catalogue/details, instructor
profile/course draft, enrollment/access and lesson progress;
examinations, certificates and advanced question bank are separate later
increments.

**Exit:** identity remains unified; instructor publication gates and
exam entitlements are enforced.

## Phase 10 --- Affiliate and referrals

-   Affiliate application and approval.
-   Eligible offers.
-   Campaigns/tracking.
-   Click/conversion attribution.
-   Commission states and rewards.
-   Payout views.
-   Admin Growth workspace.

**Phase MVP boundary:** Deliver application/approval states, referral
link generation and click tracking; show commissions/payouts only when
verified conversion and ledger records exist.

**Exit:** clicks are not conversions; commission is validated and
idempotent; no fake earnings.

## Phase 11 --- AI tools

-   Tool catalogue and provider/model registry.
-   Provider-independent adapters.
-   Server-side orchestration and async jobs.
-   Input/output validation and safety.
-   Quotas, metering and cost controls.
-   History and protected outputs.
-   Admin AI operations.

**Phase MVP boundary:** Deliver a tool catalogue and safe server-side
provider adapter interface with disabled/demo states; do not call paid
providers until separately approved and configured.

**Exit:** no browser secrets; provider spend is approved; quota and cost
controls tested.

## Phase 12 --- Business Directory

-   Business owner onboarding.
-   Business profiles and verification.
-   Listings and discovery.
-   Leads/inquiries.
-   Reviews/reports/moderation.
-   Business Owner and Admin Directory workspaces.

**Phase MVP boundary:** Deliver business profiles, verified/unverified
states, directory search/list/detail and inquiry flow using approved
contracts; defer advanced lead automation.

**Exit:** business ownership and verification evidence isolated;
directory is not confused with commerce.

## Phase 13 --- Memberships and subscriptions

-   Plans and entitlements.
-   Role-specific eligibility.
-   Subscription state/history.
-   Renewal logic and notifications.
-   Demo-only payment lifecycle until payment approval.

**Phase MVP boundary:** Deliver plan catalogue, eligibility/entitlement
display and demo-only subscription states; no real billing, renewals or
payment credentials.

**Exit:** entitlement state is authoritative and billing remains
non-real until approved.

## Phase 14 --- Developer APIs

-   Developer applications.
-   Scoped API access.
-   Versioned endpoints.
-   API keys and secure rotation.
-   Quotas/rate limits.
-   Webhooks and usage records.
-   Documentation and audit.

**Phase MVP boundary:** Deliver developer onboarding/application,
documentation, scoped-key lifecycle design and usage visibility;
activate only approved API endpoints and never expose a secret again
after creation.

**Exit:** only approved endpoints and scopes are active; secrets never
exposed again after creation.

## Phase 15 --- Finance and advanced administration

-   Ledger and journal.
-   Revenue/cost/expense reporting.
-   Commissions and liabilities.
-   Refunds/chargebacks.
-   Payout batches and reconciliation.
-   Advanced admin domains and reports.

**Phase MVP boundary:** Deliver accurate read-only finance summaries
from verified ledger/source records and core admin review queues; ledger
writes, payouts and reconciliation mutations require approved backend
contracts.

**Exit:** immutable traceable financial history, no duplicate posting,
reconciliation evidence and permission separation.

## Phase 16 --- Final QA and launch preparation

-   Full unit/integration/E2E/security test pass.
-   Accessibility and responsive audit.
-   EN/AM and Light/Dark/System audit.
-   Performance/SEO review.
-   Backup/restore and operational runbooks.
-   Payment gateway research and compliance review only when launch
    preparation is approved.
-   Preview verification.
-   Production launch checklist.

**Phase MVP boundary:** Deliver repeatable automated
regression/security/accessibility/performance evidence, backup/restore
rehearsal in isolation and an approval-gated launch checklist; no
production launch is implied.

**Exit:** signed test evidence, resolved critical issues, explicit
Preview/Production approvals and documented recovery plan.

### Phase sizing and dependency rules

-   Each phase delivers the MVP boundary above first. Advanced features
    in the phase\'s full scope are subsequent increments, not reasons to
    expand the first slice.
-   Before coding a phase, write a short task list with acceptance
    criteria, dependencies, affected routes/services and tests. This is
    a bounded execution checklist, not a request to redesign the entire
    architecture.
-   Keep a `docs/implementation/phase-status.md` tracker with
    `NOT STARTED`, `IN PROGRESS`, `BLOCKED`, `IMPLEMENTED LOCALLY`,
    `TESTED` and `DEFERRED` statuses plus evidence links.
-   A phase may be marked `TESTED` only when its stated checks actually
    ran and passed.
-   Do not start a dependent phase\'s feature implementation until its
    dependency exit criteria are met. Independent, non-conflicting work
    may continue while a specific operation is BLOCKED.
-   Keep an explicit deferred-scope list so the MVP boundary does not
    silently delete approved long-term requirements.

------------------------------------------------------------------------

# 17. TESTING AND ACCEPTANCE FRAMEWORK

Every phase must define tests before implementation and add tests for
new behavior.

## 17.1 Automated checks

-   TypeScript type check.
-   ESLint.
-   Production build.
-   Unit tests.
-   Integration tests.
-   API/RPC contract tests.
-   Database permission/RLS tests.
-   Playwright E2E.
-   Existing Playwright security suite.
-   Responsive browser checks.
-   Accessibility checks where available.

## 17.2 Per-page acceptance checklist

Every routable page must additionally pass these page-management checks:

-   Its own independent typed `page.config.ts` or documented equivalent
    exists, is registered and is wired to that page.
-   A page-only design edit does not alter another page.
-   Global design changes affect only inherited values and clearly
    report impacted pages.
-   Public/Private, Enabled/Disabled and Draft/Published/Archived are
    independently enforced.
-   Navigation/footer visibility does not substitute for access control.
-   Server-side role/permission checks protect private pages and
    actions.
-   SEO/sitemap output excludes private, draft, disabled and
    unauthorized content.
-   Preview and publish are separated; draft changes do not leak to
    production-facing routes.
-   Version restore creates a new auditable version.
-   Archived pages are recoverable where policy permits; protected
    system routes cannot be casually deleted or hidden.

Every page must satisfy:

1.  Correct role and route access.
2.  Page-specific purpose and layout.
3.  Correct data source and verified field mapping.
4.  Correct loading state.
5.  Correct empty state.
6.  Correct error state.
7.  Correct permission-denied state.
8.  Correct success feedback.
9.  No fake data.
10. No dead buttons.
11. EN/AM translations.
12. Light/Dark/System.
13. Mobile/tablet/desktop behavior.
14. Keyboard and screen-reader basics.
15. No cross-page CSS leakage.
16. No unauthorized cross-user/tenant access.
17. Analytics and financial values use correct definitions.

## 17.3 Workflow acceptance

Test complete user journeys, not only isolated components:

-   Visitor → browse → product details → wishlist/cart.
-   Customer → address → valid checkout path → order history.
-   Customer → digital entitlement → authorized download.
-   Vendor → product → order → fulfillment → scoped earnings view.
-   Freelancer → service listing → order → workroom → delivery/revision.
-   Student → enroll/access → learn → exam → result/certificate.
-   Instructor → apply → approval → course draft → authorized publish.
-   Affiliate → apply → approval → tracking → validated conversion →
    commission.
-   Business owner → create business → verify → publish listing →
    receive inquiry.
-   Developer → application → review → scoped access.
-   Support agent → assigned case → response → escalation.
-   Moderator → assigned report → decision → appeal/re-review.
-   Admin → switch workspace → perform permitted domain action → audit.

------------------------------------------------------------------------

# 18. OBSERVABILITY, OPERATIONS AND RELEASE CONTROL

## 18.1 Environments

-   Development: local development and safe test data.
-   Preview/Staging: isolated hosted verification.
-   Production: real users and data.

Never point local destructive tests at Production. Preview and
Production credentials/resources must be separated.

## 18.2 Release controls

-   Preserve branch strategy and existing Git workflow.
-   No commit, push, merge or deploy without explicit owner approval.
-   Before any Preview push, show the diff and request permission.
-   Production requires separate approval.
-   Record release version, migration status, test evidence and
    rollback/recovery plan.

## 18.3 Operations

-   Structured logs without secrets.
-   Error monitoring.
-   Security/audit event tracking.
-   Background job visibility.
-   Backup verification.
-   Restore drills in isolated environments.
-   Rate-limit and abuse monitoring.
-   Cost/usage monitoring for storage, AI and integrations.

Free-tier limits do not imply unlimited usage or guaranteed production
reliability.

------------------------------------------------------------------------

# 19. NON-FUNCTIONAL REQUIREMENTS

-   Security: defense in depth, least privilege, RLS, ownership checks,
    secret protection.
-   Reliability: safe retries, idempotency, explicit failure states.
-   Performance: avoid unnecessary client bundles, use server rendering
    where appropriate, optimize images and queries.
-   Scalability: modular boundaries, indexed queries, pagination,
    bounded jobs.
-   Maintainability: strong typing, documented interfaces, focused
    modules.
-   Accessibility: WCAG 2.2 AA target.
-   Localization: EN/AM first-class.
-   Internationalization: locale-aware currency/date/time and future
    language/country expansion.
-   Privacy: collect minimum required data and restrict sensitive
    access.
-   Auditability: record security-sensitive and financial actions.
-   Portability: provider adapters where practical; avoid unnecessary
    lock-in.

## 19.1 Measurable mobile and low-network targets

Use a repeatable production build and record the test device/browser,
build ID, network profile and tool version. Targets:

-   Core Web Vitals at the 75th percentile when sufficient real-user
    data exists: **LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1**.
-   Lab target for key public routes on a mobile Lighthouse profile:
    Performance score **≥ 80** as an initial target; record all audits
    and avoid treating a single Lighthouse score as proof of production
    performance.
-   Initial route-specific JavaScript: aim for **≤ 200 KiB gzip**
    excluding shared framework/runtime chunks; investigate any route
    exceeding **250 KiB gzip**. Establish a measured baseline before
    enforcing CI failure thresholds.
-   Initial transfer for key public mobile pages: aim for **≤ 1.5 MiB
    compressed**, excluding user-initiated video/downloads. Optimize
    responsive images (AVIF/WebP where supported), fonts and third-party
    scripts.
-   Test a constrained network profile (approximately **1.6 Mbps down /
    750 Kbps up / 150 ms RTT**) for home, marketplace, product details,
    sign-in and customer overview. Verify loading states, pagination,
    retry behavior and no duplicate submissions.
-   Critical actions must provide a recoverable offline/timeout error;
    never show false success when a request did not complete.
-   Prefer server rendering and progressive enhancement where
    appropriate; lazy-load below-the-fold media and nonessential client
    features.
-   Performance budgets are targets to measure and improve. If an
    existing baseline cannot meet a target, document the baseline,
    bottleneck, remediation plan and approved exception; do not conceal
    regressions.

------------------------------------------------------------------------

# 20. IMPLEMENTATION STATUS VOCABULARY

Use only accurate status labels:

-   **DISCOVERED** --- found during inspection.
-   **VERIFIED** --- directly confirmed by an executed check or
    authoritative source.
-   **APPROVED REQUIREMENT** --- owner-approved intended behavior.
-   **IMPLEMENTED LOCALLY** --- code changed in the local repository.
-   **TESTED** --- specified test actually ran and passed.
-   **PREVIEW VERIFIED** --- tested on Preview deployment.
-   **PRODUCTION VERIFIED** --- verified on Production.
-   **BLOCKED** --- cannot safely proceed due to missing backend
    contract, permission, dependency or approval.
-   **DEFERRED** --- intentionally scheduled for a later phase.
-   **NOT IMPLEMENTED** --- not yet built.

Do not call a feature "complete" merely because its route exists or its
UI renders.

------------------------------------------------------------------------

# 21. CODING-AGENT EXECUTION CONTRACT

Select exactly ONE coding agent for a work session: GitHub Copilot is the
preferred default in the existing VS Code/code-server workflow. Claude
Code may be selected instead when explicitly chosen by the owner. Do not
run Copilot and Claude Code concurrently against the same working tree.
The selected agent must use this document as the single master map and
execute one dependency-aware workflow. The agent must not create a
competing architecture or ask another agent to make overlapping edits.

## 21.1 Mandatory preparation

1.  Read this entire architecture and the repository's existing
    `AGENTS.md`, `README`, contributor instructions and relevant docs.
2.  Inspect current repository root, branch, HEAD, `git status --short`,
    diff and untracked files. Save the baseline in the execution log. Do
    not modify, stage or discard pre-existing changes.
3.  Confirm the active repository path is `/root/zika` and branch
    workflow is the existing `preview` branch. Do not switch branches.
4.  Read the canonical Notion Main Project Root, Decision Log, ARCH-001,
    ARCH-002 and relevant detailed specs only if authorized Notion
    access is available. If not, inspect exported docs and maintain
    `docs/product/notion-source-register.md`; mark inaccessible sources
    accurately and do not claim they were read.
5.  Read the exact phase requirements and this architecture\'s MVP
    boundary before each phase.
6.  Inspect the current route tree, components, tests, package versions,
    CI, local Supabase clients and service modules before editing.
    Prefer existing conventions and working code.
7.  Create/update `docs/implementation/phase-status.md`,
    `docs/implementation/issue-register.md` and relevant source/security
    registers without overwriting existing records.
8.  Preserve all pre-existing user changes and all untracked files.
9.  Never touch `/root/zika/zika-download`.
10. Never modify OmniRoute, local Ollama, Termux/PostgreSQL, shell
    startup files, Android storage configuration or the user\'s
    development environment outside the repository.
11. Do not assume the local `supabase/migrations` directory is
    authoritative. The LIVE Supabase history is the known source of
    truth for the existing backend; do not copy historical migrations
    into the repository blindly.

## 21.2 Backend integration sequence

1.  Read-only inspect the exact LIVE Supabase project
    `cvjzxkfdeyseqatdsept`.
2.  Deeply inspect schema, relationships, grants, RLS, RPCs, triggers,
    functions and storage policies.
3.  Read local Supabase clients, auth, RBAC, services, server actions
    and API routes.
4.  Build an exact LIVE-to-local operation map.
5.  Generate accurate Database types using compatible installed tooling.
6.  Fix local integration mismatches incrementally.
7.  Do not write to LIVE Supabase, execute migrations, alter
    policies/grants/RPCs or mutate data without separate explicit
    approval.
8.  For missing backend functionality, record a precise BLOCKED item and
    continue independent local work.

## 21.3 Frontend execution sequence

1.  Foundation and typed data access.
2.  Design tokens, themes, fonts, localization and shells.
3.  Identity/RBAC/workspace routing.
4.  Public website pages.
5.  Customer workspace.
6.  Ecommerce and orders.
7.  Vendor and digital products.
8.  Services and freelancing.
9.  Student and Instructor education.
10. Affiliate workspace.
11. AI tools.
12. Business directory and Business Owner.
13. Memberships.
14. Developer portal/workspace.
15. Support Agent and Moderator.
16. Admin domain workspaces.
17. Website Builder and Vendor Store Customizer.
18. Finance/advanced administration surfaces.
19. Full regression and security verification.

This sequence is dependency-aware. If one item is backend-blocked, do
not stop all independent work. Mark the blocked operation and continue
what can be implemented truthfully.

## 21.4 Safety boundaries and approval gates

### Never touch

-   `/root/zika/zika-download` (protected reference/backup directory).
-   OmniRoute executable, configuration, data or running server.
-   Local Ollama installation, models, configuration or server.
-   Termux/Ubuntu installation, PostgreSQL installation/data
    directories, shell profiles or Android storage configuration.
-   Any path outside `/root/zika` unless the owner explicitly requests
    that exact operation.

### Protected repository configuration --- explicit approval required before modification

Do not create, edit, delete, regenerate or reformat these without first
showing the exact proposed diff and receiving explicit approval:

-   `.env`, `.env.*`, local credentials and secret files (safe
    `.env.example` placeholders are not secret but still inspect before
    editing);
-   `.mcp.json`, `mcp.json`, `.vscode/**`, `.cursor/**` and MCP/server
    connection configuration;
-   Supabase project/CLI configuration and remote project linkage;
-   Vercel/deployment configuration, domain settings and CI/CD
    workflows;
-   authentication/security provider configuration, OAuth settings,
    signing keys and webhook secrets;
-   package manager manifests/lockfiles when adding, removing or
    upgrading dependencies;
-   Git hooks, repository hooks and automation that can run commands or
    access secrets.

Normal feature code may be implemented without repeated approval when it
stays inside the approved repository scope and does not cross a
protected boundary. If a protected config change is essential, pause
that change, show the diff and explain why it is required; continue
independent safe tasks.

### Data, backend and release boundaries

Never:

-   Reset, clean, stash, restore, checkout over, or overwrite user work;
    never run destructive Git commands.
-   Drop, truncate, reset or overwrite database objects/data.
-   Change LIVE Supabase, run migrations, change
    grants/RLS/RPCs/functions/triggers/storage policies or mutate data
    without separate, specific approval.
-   Copy 110 historical migrations blindly into local migrations.
-   Bypass missing grants/RLS with service-role access or expose
    service-role keys to a browser.
-   Invent RPCs, tables, columns, permissions or fake production data.
-   Collect real card details, initiate real transactions or enable real
    payment gateways.
-   Activate paid AI APIs or external paid services without approval.
-   Commit, push, merge, rebase, switch branches or deploy without
    explicit approval. Before a Preview push, present the complete diff
    and ask; Production requires separate approval.
-   Change or delete existing MCP settings or secrets to "fix" an access
    issue.

### Secret-handling protocol

-   Check `.gitignore` before any secret-related work; ensure secret
    patterns are excluded before creating local secret files.
-   Use least-privilege, preferably read-only tokens for inspection.
    Keep credentials in approved environment/secret storage;
    configuration files may reference environment variable names only.
-   Never display secret values in terminal output, logs, reports,
    screenshots or prompts. Do not add credentials to `.env.example`.
-   If a secret appears tracked or exposed, stop and report its location
    without repeating it. Ask the owner to rotate it securely; do not
    rotate/revoke it yourself.

## 21.5 Continuation behavior

Do not stop after generating another plan. Implement the authorized
local work in order, test it, fix regressions and keep a concise
execution log. Continue through independent safe tasks without
repeatedly asking for approval. Pause only at the explicit approval
gates in §0.2 and §21.4 (protected config, LIVE backend, destructive
operations, Git/release actions, paid services or real payments). A
pause at one gate must not prevent unrelated safe local work.

If the agent reaches a context/tool limit:

-   Preserve the working tree.
-   Do not roll back.
-   Record completed work, changed files, tests and blockers.
-   Provide exact next-step continuation instructions.
-   Resume from the first incomplete task.

## 21.6 Final report

Report:

-   Requirement sources read, partially read, unavailable and exported;
    distinguish each accurately. Do not include Notion links in user
    reports unless the owner specifically requests them.
-   Current LIVE schema facts and inspection date.
-   LIVE-to-local mappings.
-   Files changed.
-   Pages/workspaces implemented.
-   Backend blockers.
-   Security changes and SECURITY DEFINER review register status.
-   Protected configuration files inspected/changed (with approvals) and
    confirmation that no secrets were exposed.
-   Phase MVP delivered, deferred items and acceptance evidence.
-   Performance measurements, device/network profile and any target
    exceptions.
-   Tests actually run and results.
-   Build/type/lint status.
-   Git status and pre-existing changes preserved.
-   Explicit confirmation of no unapproved database changes, commit,
    push, merge or deployment.

------------------------------------------------------------------------

# 22. REQUIREMENTS TRACEABILITY AND SOURCE REGISTER

Maintain a local, version-controlled source register without embedding
Notion URLs in this master specification. Record source title, source
ID when available, source type, authority level, last access date,
coverage (`READ`, `PARTIAL`, `EXPORT_AVAILABLE`, `ACCESS_REQUIRED`,
`NOT_YET_REVIEWED`), requirements governed, decision references,
conflicts and implementation links.

The coverage review established the following governance facts that
must not be lost:

- The active Main Project Root, Main Decision Log and Main Module
  Registry are the canonical tracking sources; backup copies are
  historical.
- The Module Registry contains 18 modules, but its status values are
  stale (`Planned`) relative to separate implementation evidence. Do
  not use registry status alone as proof of implementation.
- Development Log and Release Register coverage is incomplete relative
  to the work reported elsewhere. Delivery status must be reconciled
  from repository evidence, CI/test evidence and actual deployments.
- The Main Decision Log contains duplicate historical IDs/entries.
  Preserve their history; do not renumber or silently rewrite them.
  Record ambiguous/missing decision references for owner clarification.
- Duplicate Phase 02A architecture pages exist. Prefer the newer active
  canonical page only after checking its parent/source relationship;
  mark older copies historical in the local source register, not by
  deleting them.
- A duplicate Page-Level Design Independence specification exists.
  Establish one canonical source in the local register and retain the
  other as historical until the owner resolves it.
- A folder-structure proposal mentioning shadcn-based primitives
  conflicts with the accepted direction to continue the existing ZIKA
  custom UI primitives. This v1.3 resolves the implementation default:
  preserve the existing component system; no new UI library without a
  separately approved decision.
- The STEP 07 Admin Dashboard design review was not established as
  complete in the reviewed Design Review Register. Admin UX must be
  verified against available detailed specs and recorded as a coverage
  gap if the canonical source remains unavailable.
- The role-workspace inventory did not explicitly define separate
  Platform Owner and Super Admin workspace governance. This v1.3
  requires their privilege boundaries to be explicit, whether they use
  the shared Admin shell or separately permissioned workspaces.
- Dashboard phase closeout is documentation closeout, not proof of
  implementation, browser verification, Preview acceptance or
  Production release.

Do not claim that every page, subpage, comment, attachment or history
record has been reviewed. If a critical detailed requirement is not
available to the coding agent, mark the dependent item
`BLOCKED — SOURCE REQUIRED`; do not invent behavior. Continue only with
work supported by this architecture and verified repository/backend
evidence.

# 23. REQUIRED REPOSITORY DOCUMENTATION PACK

Keep the following implementation records in the repository. Reuse
existing documents if equivalent files already exist; do not duplicate
or overwrite them.

``` text
docs/
  architecture/
    ZIKA-MASTER-ARCHITECTURE-AND-IMPLEMENTATION-v1.3.md
  product/
    requirements-index.md
    notion-source-register.md
    page-and-workspace-inventory.md
  decisions/
    decision-log.md
  design/
    design-system.md
    page-configuration-standard.md
  backend/
    live-schema-operation-map.md
    backend-blockers.md
  security/
    security-review-register.md
    permissions-and-threat-model.md
    secret-handling.md
  implementation/
    phase-status.md
    issue-register.md
    test-evidence/
  finance/
    financial-domain-map.md
```

This is a documentation target, not a requirement to create empty files
in one batch. Create each document when useful and populate it only with
verified information. If the source material is unavailable, record the
gap and owner action required. Never copy secrets or personal data into
documentation.

------------------------------------------------------------------------

# 24. ACCEPTANCE AND PERFORMANCE GATES

A phase MVP is acceptable only when all applicable gates pass:

1.  **Scope:** only the phase MVP slice is implemented; deferred scope
    is listed.
2.  **Source:** relevant requirements and backend contracts are verified
    or explicitly BLOCKED.
3.  **Security:** server-side authorization, ownership and RLS are
    verified for affected operations; no frontend-only protection.
4.  **Data integrity:** no invented fields/RPCs; server-authoritative
    totals and idempotency where financial/order mutations exist.
5.  **UX:** loading, empty, error, denied and success states; no dead
    controls or fake data.
6.  **Localization:** English and Amharic coverage for changed UI; no
    hard-coded locale assumptions.
7.  **Responsive:** mobile, tablet and desktop checks for changed pages.
8.  **Accessibility:** keyboard operation, semantic labels, focus
    visibility and WCAG 2.2 AA target.
9.  **Quality:** applicable typecheck, lint, unit/integration/E2E and
    production build actually run; report failures honestly.
10. **Performance:** measure key route budgets using the same test
    profile; document exceptions.
11. **Safety:** no protected config, LIVE backend, Git or deployment
    boundary crossed without approval.
12. **Evidence:** record commands, test results, changed files,
    screenshots or logs where appropriate.

A failed critical security, data integrity or authorization gate blocks
the affected feature even if its UI appears complete.

------------------------------------------------------------------------

# 25. FINAL ARCHITECTURE PRINCIPLE

Build ZIKA as one coherent platform with one identity, clearly separated
business domains, independent page experiences, dedicated role
workspaces, accurate LIVE backend integration, strong authorization, a
traceable financial foundation and an original premium design system.

The intended outcome is not a static mockup or a generic marketplace
template. Page design independence, centralized global governance,
strict vendor customization boundaries and an auditable public/private
publishing lifecycle are mandatory parts of that outcome. It is a real,
progressively implemented ZIKA product whose visible pages, actions,
permissions and data all agree with the approved product requirements
and the actual LIVE Supabase backend.

**DREAM • TRADE • GROW**

------------------------------------------------------------------------

# 26. FINAL SINGLE-AGENT IMPLEMENTATION DIRECTIVE

This section is the ready-to-use execution instruction for the selected
coding agent. It does not grant permission to cross any approval gate.
The agent must follow Sections 0–25 in full; this section makes the
execution behavior unambiguous.

## 26.1 Mission

Deliver ZIKA progressively as a secure, maintainable, international
modular-monolith platform. Preserve the already-built LIVE Supabase
backend and existing working repository. Do not create a second
architecture, parallel design system, duplicate identity model or
competing implementation plan.

The desired product includes:

- Public website and marketplace discovery.
- Physical commerce, inventory, catalog, variants, cart, checkout,
  orders, fulfillment, returns/refunds and reviews.
- Digital products, entitlements, protected downloads and licenses.
- Vendor applications, verification, stores, catalog, operations,
  commissions and future payouts.
- Creative services and freelancing: profiles, portfolios, briefs,
  proposals, milestones, workrooms, delivery, revisions and reviews.
- Education: courses, instructors, lessons, enrollment, learning
  progress, assessments, exams, results and certificates.
- Affiliate/referral applications, campaigns, attribution, conversions,
  commissions and future payouts.
- Business directory, business profiles, verification, inquiries and
  reviews.
- Memberships and subscriptions with explicit entitlement rules.
- AI tools catalogue, provider adapters, jobs, usage, quotas, cost
  controls and saved outputs.
- General Website Builder and separate Vendor Store Customizer.
- Developer portal, applications, scoped API keys, docs, quotas,
  webhooks and usage tracking.
- Support, notifications, moderation, audit, administration and finance.

A feature is not required to be implemented in the first release merely
because it is in the long-term product scope. Follow the phase MVP and
record deferred work.

## 26.2 Non-negotiable architecture decisions

1. Modular Monolith with explicit domain boundaries. Do not introduce
   microservices, event brokers or extra infrastructure without
   measured need and owner approval.
2. One canonical identity/profile per person; multiple authorized roles
   and scoped capabilities. No duplicate role-specific accounts.
3. Separate Public, Private Workspace and Admin shells.
4. Dedicated pages for workflows; no overloaded all-in-one dashboards.
5. Existing ZIKA UI primitives are the default component system.
   Reconcile and extend them; do not add shadcn/ui or another library
   solely to satisfy an older proposal.
6. Page configuration is typed, independently scoped and registered.
   Configuration never grants authorization.
7. Existing LIVE Supabase schema/security is authoritative for current
   backend integration. No guessed schema, grants, policies, RPCs or
   migration history.
8. Backend-first compatibility mapping before feature data wiring.
9. Server-side authorization plus database grants/RLS and ownership
   checks. UI visibility is never a security boundary.
10. Financial data uses an auditable append-oriented ledger; sales are
    not profit.
11. DEMO/SAMPLE payments only until a later launch-preparation decision
    and separate explicit approval.
12. EN/AM localization, Light/Dark/System themes, responsive layouts
    and accessibility are baseline requirements, not final polish.
13. One selected coding agent per working tree. No parallel agents
    editing overlapping files.
14. No commit, push, merge, rebase, branch switch or deployment without
    explicit owner approval.

## 26.3 First execution cycle

Do not begin by implementing every module. Begin with the following
controlled cycle:

**A. Baseline and preservation**

- Confirm repository path and current branch without changing either.
- Capture `git status --short`, current HEAD, tracked diff and untracked
  files.
- Identify pre-existing edits and mark them protected from accidental
  modification.
- Read repository instructions and inspect package scripts, lockfile,
  routes, components, tests, CI and docs.
- Do not run reset, clean, stash, restore, checkout, rebase or other
  commands that can discard or rewrite existing work.
- Do not touch `/root/zika/zika-download`, OmniRoute, Ollama, Termux,
  Ubuntu configuration or files outside the repository.

**B. Backend compatibility and security evidence**

- Use read-only access to inspect the exact LIVE project before any
  integration work. Verify the project reference, current health,
  schema, columns, types, constraints, relationships, grants, RLS,
  functions, RPCs, triggers and Storage policies.
- Treat historical counts and mismatch lists in Section 9 as search
  clues only; refresh them before relying on them.
- Produce a table-by-table and operation-by-operation LIVE-to-local
  mapping for the first MVP slice.
- Inventory SECURITY DEFINER functions individually. Do not mass-revoke
  or rewrite them based on a count.
- Identify which existing frontend operations are supported, mismatched
  or blocked. Do not bypass a missing policy using service-role access.
- No LIVE writes or migration execution in this cycle.

**C. Foundation readiness**

- Confirm current app framework and installed package versions.
- Confirm the existing design token/component conventions.
- Confirm route and page configuration conventions.
- Confirm EN/AM translation architecture and theme persistence.
- Confirm auth/session/RBAC enforcement paths.
- Define the phase MVP slice, dependencies, acceptance tests and
  measurable blockers before editing.

**D. Local implementation**

- Implement only the first dependency-ready MVP slice.
- Prefer additive, small, reversible changes.
- Reuse current code and components where sound.
- Add tests alongside behavior.
- Continue safe independent tasks when a separate item is blocked.
- Never represent placeholder data or simulated behavior as live.

**E. Verification and report**

- Run relevant lint, typecheck, unit, integration, RLS/authorization,
  E2E and build checks that actually exist and are safe.
- Fix regressions introduced by the work; rerun affected checks.
- Inspect responsive behavior and EN/AM text rendering for changed
  pages.
- Record exact commands, results, failures, environment and evidence.
- Show changed files and `git diff --stat`/diff summary.
- Confirm pre-existing changes remain intact.
- Stop before any approval-gated operation.

## 26.4 Feature contract required before implementation

For every page, action or domain workflow, record:

| Contract field | Required definition |
|---|---|
| Feature ID | Stable domain/page/action identifier |
| User journey | Actor, starting state, intended outcome |
| Roles | Allowed and denied role/capability combinations |
| Permission | Exact permission code or documented missing contract |
| Ownership | User/vendor/business/course/order/resource scope |
| State machine | Valid states and allowed transitions |
| Data contract | Verified table/view/RPC, fields and relationships |
| Validation | Client hints and authoritative server validation |
| Security | Server guard, grants, RLS, audit and abuse controls |
| UX states | Loading, empty, error, denied, success and disabled |
| Localization | EN and AM labels, errors, dates and numbers |
| Tests | Unit, integration, permission/RLS and E2E cases |
| Status | One of the defined Section 20 states with evidence |
| Dependencies | Explicit prerequisite features/contracts |

A missing required data or security contract blocks the affected write
operation. It does not authorize schema invention.

## 26.5 Required phase execution order

Use the phase sequence in Section 16. Each phase must be split into
small deliverable slices and closed only against Section 24. Do not
skip dependencies. If an existing feature is already implemented,
verify it before rebuilding it. If the code is partially implemented,
harden and complete it rather than replacing it wholesale.

The first implementation priority is not a large visual redesign. It
is a verified foundation: repository baseline, LIVE-to-local contract
map, security review, design-system consistency, identity/workspace
routing and the first fully verified user journey.

## 26.6 Definition of done

A feature can be called `TESTED` only if the relevant test ran and
passed. It can be called `PREVIEW VERIFIED` only after it was tested on
the actual Preview deployment. It can be called `PRODUCTION VERIFIED`
only after actual Production verification. A route existing, a mock
rendering or a successful local build is not sufficient.

A phase is not closed while any critical authorization, data integrity,
privacy or financial control is failing. Noncritical deferred items may
remain only when explicitly recorded with owner-visible impact and
follow-up phase.

## 26.7 Required final handoff format

The coding agent's report must contain:

1. Executive result: completed, partial or blocked.
2. Exact phase and feature IDs addressed.
3. Repository baseline and branch/HEAD before and after (no branch
   change expected).
4. Files changed and purpose of each change.
5. LIVE backend facts re-verified and exact mappings used.
6. Security/RLS/ownership checks performed and remaining risks.
7. Tests run, commands, pass/fail counts and skipped checks.
8. Build, typecheck and lint results.
9. EN/AM, theme, responsive and accessibility verification.
10. Performance measurements and test profile where applicable.
11. Known blockers, deferred work and next dependency-ready slice.
12. Confirmation that no unapproved LIVE backend change, destructive
    data operation, secret exposure, Git release action or deployment
    occurred.
13. Confirmation that protected paths and pre-existing user changes
    were preserved.

Never claim a task, test, deployment or approval that did not occur.

------------------------------------------------------------------------

# 27. FINAL OWNER/AGENT OPERATING RULE

This document defines the intended architecture and the safe execution
method. It does not itself authorize a particular database write, Git
release, paid service, real payment, or deployment. The owner controls
those approval gates. The selected coding agent is responsible for
inspection, implementation within the approved scope, testing, fixing
introduced defects and evidence-based reporting.

If an instruction conflicts with a safety boundary, stop only the
conflicting action, explain the exact reason and continue independent
safe work. Preserve the working tree and all existing data.

**DREAM • TRADE • GROW**


### Owner-approved Service Workspace navigation layout — 2027-01-01

- Desktop and tablet use a persistent left-side Service Workspace navigation
  panel. The panel exposes Overview, My Services, Orders, and grouped
  destinations for workroom/messages, delivery/revisions, reviews, earnings,
  profile/portfolio, notifications, settings, language and security.
- The left navigation is sticky within the workspace viewport, scrollable
  independently when the destination list exceeds available height, and
  visually marks the active destination.
- Phone layouts hide the left panel completely and use only a fixed,
  four-destination bottom navigation: Overview, My Services, Orders and More.
  The More destination exposes the remaining workspace tools.
- Navigation is responsive; tablet and desktop retain the left panel. The
  phone breakpoint is 720px and below.
- This is a presentation/navigation change only. It does not create service,
  order, review, earnings or financial records, and does not enable backend
  operations. Existing verified backend contracts and authorization remain
  prerequisites for operational workflows.
