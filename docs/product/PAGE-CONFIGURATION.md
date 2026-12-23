# Phase 2 Page Configuration

## Scope

Phase 2 defines static, typed page configuration for the representative
public, dashboard and admin routes. It does not create database persistence,
authorization, RBAC, tenant security or publishing behavior.

## Shared module

The shared implementation is in `src/modules/page-management`:

- `page-config.types.ts` defines typed configuration and resolution output.
- `page-config.schema.ts` defines the single Zod runtime schema.
- `page-config.errors.ts` defines explicit error codes and readable messages.
- `page-registry.ts` creates and validates the explicit page registry.
- `page-config-resolver.ts` applies defaults and the inheritance hierarchy.
- `page-ui.ts` maps validated design values to static Tailwind classes and
  data attributes.
- `page-config.test.ts` verifies valid, invalid, default, precedence,
  responsive, variant, option-validation and isolation behavior.

Each representative route has one colocated `page.config.ts`:

- `src/app/[lang]/page.config.ts`
- `src/app/[lang]/dashboard/page.config.ts`
- `src/app/[lang]/admin/page.config.ts`

The route components resolve their registered page identity and use the
validated shell/lifecycle configuration. The public, dashboard and admin
route sections also use resolved section values, responsive configuration and
component variant presentation. The route component remains the route
component; configuration is static data.

## Configuration fields

Page configuration supports:

- Stable page ID, route and page type.
- Locale scope (`am`, `en` or `all`).
- Public/private visibility declaration.
- Lifecycle state.
- Optional tenant scope for configuration isolation.
- Navigation metadata.
- Public SEO metadata keys.
- Shell selection.
- Inheritance flags.
- Page design overrides.
- Responsive overrides by breakpoint.
- Section configuration.
- Component variants and component overrides.

The schema is strict. Unknown fields are rejected. Overrides are limited to
known design values; arbitrary HTML, JavaScript and unrestricted CSS are not
accepted.

## Inheritance hierarchy

The resolver applies this exact order:

1. Documented defaults.
2. Global design tokens.
3. Shell defaults.
4. Page configuration.
5. Responsive page override for the selected breakpoint.
6. Section configuration.
7. Component override.

Later values replace earlier values for the same design key. The resolver
returns a frozen resolution object and a trace for every applied key.
The selected component variant is returned separately with the resolved
section. Component variant values are not injected as arbitrary CSS.

The global values are semantic design values. Where applicable, the UI
presentation maps them to existing ZIKA CSS token names. The resolver does
not modify `globals.css`.

## Isolation

The resolver does not mutate registry objects or resolved values. Registry
entries and resolved objects are frozen. A page-only override therefore
cannot change another page's configuration.

Synthetic tenant IDs are supported for configuration-level isolation tests.
This is not a production security boundary. Real tenant authorization,
database isolation and server-side enforcement must be implemented in later
phases.

## Error handling

The resolver reports explicit errors for:

- Missing page configuration.
- Invalid configuration.
- Invalid registry key/configuration ID references.
- Tenant mismatch.
- Invalid resolver options.

Configuration errors are not authorization decisions. Route handlers,
server components/actions, APIs and database RLS must independently enforce
access.

## Verification

Run:

- `npx tsc --noEmit`
- `npm run lint`
- `npm test`
- `npm run build`

The focused Vitest suite covers valid/invalid configuration, defaults,
precedence, responsive overrides, component variants, inheritance opt-out,
page isolation, tenant isolation, missing configuration, invalid registry
references, invalid resolver options, duplicate IDs, mutation attempts,
schema edge cases and route integration.

The route integration test invokes the actual public, dashboard and admin
route components and inspects the resulting React elements. It does not
replace browser verification.
