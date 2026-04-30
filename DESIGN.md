---
version: alpha
name: "Reference: Creator Newsletter"
description: Lovable Generated Project
colors:
  primary: "#866551"
  secondary: "#929694"
  tertiary: "#8A7E70"
  neutral: "#F4F4F5"
  surface: "#F4F4F5"
  surface-muted: "#E8E8E8"
  on-surface: "#2D2922"
  on-surface-muted: "#73706C"
  outline: "#B8B7B6"
  error: "#B3261E"
typography:
  display-lg:
    fontFamily: CameraPlainVariable
    fontSize: 64px
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: CameraPlainVariable
    fontSize: 40px
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: -0.01em
  headline-md:
    fontFamily: CameraPlainVariable
    fontSize: 26px
    fontWeight: 500
    lineHeight: 1.2
  body-lg:
    fontFamily: CameraPlainVariable Fallback
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  body-md:
    fontFamily: CameraPlainVariable Fallback
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  label-md:
    fontFamily: CameraPlainVariable Fallback
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0.04em
rounded:
  none: 0px
  sm: 4px
  md: 8px
  lg: 12px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  2xl: 64px
  gutter: 24px
  margin: 32px
---
# Reference: Creator Newsletter

## Overview

This token set was derived from **https://creator-launchpad-68.lovable.app/** ("Creator Newsletter") as a visual reference. Treat it as ground truth for colors, typography, and spacing on this project — it's how the referenced site actually ships, not an interpretation.

The site uses no dominant hero and a top navigation bar. Sections observed: navbar → features → about → cta. Components observed: badge, button, card, feature-card, form, navbar.

## Colors

Palette anchored on the scraped background + text so copy always has WCAG-reasonable contrast. Use accents sparingly — one dominant accent per screen, not multiple competing fills.

- **Primary (#866551):** Dominant brand accent — CTAs, active states, emphasis.
- **Secondary (#929694):** Supporting accent — secondary buttons, section dividers.
- **Tertiary (#8A7E70):** Tertiary accent — small highlights, badges.
- **Surface (#F4F4F5):** Page background, card surfaces.
- **On-surface (#2D2922):** Long-form copy and headlines.

## Typography

Two families: a display face for headlines, a body face for running text. Keep long-form copy at 16–18px with generous line-height.

- **Headlines:** CameraPlainVariable at 40–64px with tight tracking.
- **Body:** CameraPlainVariable Fallback at 16–18px, line-height 1.6.
- **Labels:** CameraPlainVariable Fallback small + wide tracking for eyebrow labels.

## Layout

Match the scraped site's rhythm without copying it verbatim: lead with a hero band that carries the brand voice, then stack supporting sections. Generous vertical spacing between sections (xl / 2xl); horizontal gutters at `gutter` (24px).

## Elevation & Depth

Default flat. When separation is required, prefer a 1px `outline` token over shadows. Shadows only for true overlays (modals, dropdowns) — never on resting cards.

## Shapes

Corner radius defaults to `rounded.md` (8px). Pills and avatars use `rounded.full`. Images can sit with `rounded.lg` (12px) for softness or edge-to-edge when the composition calls for it.

## Do's and Don'ts

- Do keep the referenced site's **color restraint** — one strong accent wins over three competing ones.
- Do pair CameraPlainVariable with CameraPlainVariable Fallback; do not swap in a third "on-brand" font mid-build.
- Don't invent new hex values — every color should map to a token above.
- Don't add shadows or gradients that weren't implied by the scraped reference.
- Don't default to dark mode unless the scraped site itself is dark.
