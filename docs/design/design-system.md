# ZIKA Phase 2 Design System

## Authority

The active palette is Jet Black `#000000`, Soft White `#FFFFFF` and Flame
Orange `#FE5101`. Supporting neutral and semantic colors are centralized in
`src/app/globals.css`.

## Themes

- Light
- Dark
- System

Theme preference is persisted through `zika-theme-preference`. The
pre-hydration bootstrap applies the saved/system preference before React
hydrates.

## Typography

- Syne: headings and brand display.
- Inter: English UI and body text.
- Noto Sans Ethiopic: Amharic UI and body text.

Fonts are loaded through Next.js `next/font/google` in the locale layout.

## Components

Shared components live in `src/components/ui`. They use existing Radix UI
primitives and ZIKA CSS tokens. Static tests verify markup contracts.
Interactive Radix behavior remains blocked by the absence of a mounted
route fixture and approved browser provider.

## Responsive behavior

The public and workspace shells use Tailwind responsive utilities and
shared page-gutter/content-width tokens. Browser checks cover the current
representative routes.
