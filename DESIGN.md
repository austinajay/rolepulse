---
name: "RolePulse"
description: "High-craft AI career and hiring platform design system pairing Midnight Navy authority with Electric Cyan precision on Crisp White and Cool Mist surfaces."
---

## Overview

RolePulse is an AI-powered career and hiring platform serving Candidates, Recruiters, and Platform Admins. Its visual identity balances executive clarity with technical precision: deep Midnight Navy anchors navigation, hero bands, and command headers, while Crisp White and Cool Mist surfaces keep dense job boards, ATS diagnostics, and moderation tables effortless to scan. Electric Cyan acts as a high-signal focal accent for primary actions, ATS match scores, and AI intelligence cues.

The design style is **Corporate / Modern** with **Low-Contrast Outlines** — structured 12-column grids, crisp 1px hairline borders, tabular monospace telemetry, and zero decorative clutter.

## Colors

RolePulse pairs **Crisp White** (`#FFFFFF`) and **Cool Mist** (`#F4F8FB`) light surfaces with **Midnight Navy** (`#0B1221`) dark headers and hero bands, punctuated by **Electric Cyan** (`#06B6D4`) for primary CTAs, active focus rings, and AI match highlights.

- **Midnight Navy (`#0B1221`)**: Primary brand dark surface, top navigation shell, hero bands, and high-contrast buttons. Paired with `#FFFFFF` text.
- **Electric Cyan (`#06B6D4`)**: Primary accent for high-priority CTAs, ATS score rings, active states, and AI highlights. Paired with `#0B1221` text for crisp WCAG AA+ contrast.
- **Crisp White (`#FFFFFF`) & Cool Mist (`#F4F8FB`)**: Primary canvas and secondary elevated/recessed card surfaces with subtle slate hairline borders (`#D8E5E9`).
- **Status Semantics**: Emerald (`#10B981` / `#006C49`) for Match, Offer, and Active; Amber (`#F59E0B` / `#855300`) for Review and Pending; Rose (`#F43F5E` / `#BC0B3B`) for Rejected and Suspended.

```yaml
colors:
  electric-cyan: "#06B6D4"
  on-electric-cyan: "#0B1221"
  cyan-tint: "#D8F6FF"
  on-cyan-tint: "#003640"
  cyan-deep: "#00687A"
  on-cyan-deep: "#FFFFFF"
  midnight-navy: "#0B1221"
  on-midnight-navy: "#FFFFFF"
  navy-elevated: "#151B2B"
  navy-border: "#293041"
  navy-muted: "#A4ABBF"
  crisp-white: "#FFFFFF"
  cool-mist: "#F4F8FB"
  surface-subtle: "#E6F3F7"
  border-hairline: "#D8E5E9"
  border-strong: "#BCC9CD"
  text-primary: "#0B1221"
  text-secondary: "#3D494C"
  text-muted: "#546064"
  emerald: "#10B981"
  success: "#006C49"
  on-success: "#FFFFFF"
  success-container: "#BEFFDB"
  on-success-container: "#002113"
  amber: "#F59E0B"
  warning: "#855300"
  on-warning: "#FFFFFF"
  warning-container: "#FFEEDE"
  on-warning-container: "#2A1700"
  rose: "#F43F5E"
  error: "#BC0B3B"
  on-error: "#FFFFFF"
  error-container: "#FFECEC"
  on-error-container: "#40000D"
  light:
    primary: "#0B1221"
    on-primary: "#FFFFFF"
    secondary: "#00687A"
    on-secondary: "#FFFFFF"
    accent: "#06B6D4"
    on-accent: "#0B1221"
    surface: "#FFFFFF"
    surface-variant: "#F4F8FB"
    on-surface: "#0B1221"
    on-surface-variant: "#3D494C"
    outline: "#D8E5E9"
  dark:
    primary: "#06B6D4"
    on-primary: "#0B1221"
    secondary: "#4CD7F6"
    on-secondary: "#001F26"
    surface: "#0B1221"
    surface-variant: "#151B2B"
    on-surface: "#FFFFFF"
    on-surface-variant: "#A4ABBF"
    outline: "#293041"
```

## Typography

RolePulse uses a focused two-family pairing: **Sora** for all headlines, navigation, UI controls, and body copy, and **JetBrains Mono** for ATS match scores, compensation ranges, candidate/role IDs, and timestamps. All numeric telemetry uses `tabular-nums` so columns and metric cards align vertically.

```yaml
typography:
  display-lg:
    fontFamily: "Sora"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 56px
    letterSpacing: -1px
  display-lg-mobile:
    fontFamily: "Sora"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Sora"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Sora"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Sora"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.15px
  title-md:
    fontFamily: "Sora"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Sora"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Sora"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Sora"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Sora"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Sora"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Sora"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.4px
  mono-lg:
    fontFamily: "JetBrains Mono"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.5px
  mono-md:
    fontFamily: "JetBrains Mono"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop screens target a `1440px` canvas with a `1280px`–`1360px` max-width content container, `32px` page margins, and a 12-column CSS Grid with `24px` (`gutter-lg`) column gaps. All spacing follows a strict `4px` / `8px` base unit.

- **Navigation Shell**: Top Midnight Navy header (`64px` height) containing the RolePulse geometric pulse mark + wordmark, primary role-switcher/workspace links, and user profile menu.
- **Density**: Dashboards and tables use comfortable `16px`–`24px` card padding with `12px`–`16px` internal gaps; hero and marketing bands expand to `48px`–`64px` vertical rhythm.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 32px
```

## Elevation & Depth

RolePulse relies on **Low-Contrast Outlines** and tonal surface contrast rather than heavy drop shadows. Cards sit on Crisp White (`#FFFFFF`) against Cool Mist (`#F4F8FB`) or vice versa, separated by `1px` hairline borders (`#D8E5E9`). Slide-over drawers and modals use a subtle ambient shadow and a dark navy scrim (`#0B1221` at 40% opacity) without backdrop blur.

## Shapes

Corners are crisp and architectural: `8px` (`DEFAULT`) for buttons, inputs, and table rows; `12px` (`md`) for standard cards and panels; `16px` (`lg`) for featured containers and drawers; and `9999px` (`full`) for status badges, ATS match pills, and avatars.

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

Interactions feel immediate and mechanical. Button hovers and tab switches resolve within `120ms`; drawers and modals enter with a decelerating `220ms` slide/fade and exit in `150ms`. Only `transform`, `opacity`, and color properties animate. Respect `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone**: Direct, analytical, and encouraging — like a sharp career strategist, never hype-driven. Avoid buzzwords like "Elevate", "Seamlessly", or "Reimagine".
- **Capitalisation**: Sentence case for headings, labels, and table headers; Title Case for proper product names ("AI Career Studio", "Role Explorer") and status pills ("In Review", "Offer Extended").
- **Actions**: Verb-first, outcome-specific labels (`Apply Now`, `Analyze Resume`, `Publish Role`, `Suspend Account`).
- **Numbers & Telemetry**: Always format ATS scores as `94% Match`, compensation as `$165k – $195k`, IDs as `RP-4821`, and relative timestamps concisely (`2h ago`, `Dec 29`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
