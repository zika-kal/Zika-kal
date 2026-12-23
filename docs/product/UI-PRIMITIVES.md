# Shared Accessible UI Primitives

## Scope

STEP E standardizes the existing ZIKA UI primitive layer for the public,
dashboard and admin experiences. The implementation extends the existing
`src/components/ui` directory and uses the already-installed Radix UI
primitives and existing ZIKA theme tokens.

No component library or dependency was added.

## Primitive contracts

The shared module provides:

- `button.tsx`: button variants, `asChild`, disabled and loading contracts.
- `link.tsx`: accessible link behavior, `asChild` and loading/disabled state.
- `form.tsx`: form, field, label, description, error, input, textarea,
  native select, checkbox, radio group and switch contracts.
- `card.tsx`: semantic card composition.
- `badge.tsx`: status badges and `asChild`.
- `alert.tsx`: status and destructive alert semantics.
- `dialog.tsx`: Dialog and AlertDialog primitives.
- `popover.tsx`: Popover primitives.
- `dropdown-menu.tsx`: menu, item, checkbox, radio, label and submenu
  primitives.
- `tabs.tsx`: tab list, trigger and content primitives.
- `table.tsx`: semantic table composition.
- `pagination.tsx`: pagination navigation and current-page semantics.
- `navigation.tsx`: semantic navigation list and link composition.
- `breadcrumb.tsx`: breadcrumb navigation and current-page semantics.
- `tooltip.tsx`: tooltip provider, trigger and content.
- `toast.tsx`: toast provider, viewport, root, title, description, action and
  close primitives.
- `loading.tsx`: loading indicator and skeleton.
- `ui-state.tsx`: localized loading, empty, error, success, permission-denied,
  coming-soon, blocked and disabled states.

## Accessibility

- Native controls retain semantic HTML and accessible labels.
- Radix primitives provide keyboard interaction, focus management and
  appropriate ARIA behavior where applicable.
- Shared focus-visible rings use existing ZIKA tokens.
- Loading and disabled states expose `aria-busy`, `aria-disabled`, or native
  disabled behavior.
- Spinner and skeleton animations include `motion-reduce:animate-none`.
- Alert and error states expose appropriate live-region roles.
- Navigation, pagination and breadcrumb components expose landmark and
  current-page semantics.

## Shell integration

The public, dashboard and admin shells reuse the shared primitives:

- Header brand link uses the shared `Link` primitive.
- Shell navigation uses shared `Navigation`, `NavigationList`,
  `NavigationItem` and `NavigationLink`.
- Language and theme selectors use the shared `Select` primitive.

The locale-aware `next-intl` Link remains the actual route link implementation.

## Tests

`src/components/ui/ui-primitives.test.tsx` verifies server-rendered primitive
contracts for:

- Button loading/disabled behavior.
- Link and form semantics.
- Card, badge and alert semantics.
- Dialog trigger behavior.
- Button `asChild` child propagation.
- Navigation, pagination and table semantics.
- Loading indicator and skeleton behavior.
- Radix tab markup for selected and tab-stop states.

The existing route integration tests verify public, dashboard and admin route
configuration integration.

Static tests do not prove browser keyboard interaction or accessibility
compliance. Browser verification is required for locale switching, theme
behavior and console/page-error checks.

The current browser verification confirmed locale switching without the
script-tag console error. Light/Dark/System theme behavior and localStorage
persistence were also verified.

## Limits

The primitives are local UI contracts. They do not provide authorization,
database persistence or production tenant security. Browser verification is
separate from component unit tests.
