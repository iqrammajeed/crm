---
name: "Ledgerly Design System"
description: "Clean, calm, trustworthy fintech-professional design system for Ledgerly's unified CRM and Invoice Management platform."
---

## Overview

Ledgerly combines CRM and Invoice Management into a single, calm, trustworthy workspace for small-to-mid Australian businesses. The visual language is **clean fintech-professional**: crisp white surfaces resting on a cool `#F5F7FA` app canvas, separated by hairline `1px` `#E4E7EC` borders rather than heavy shadows, with generous whitespace and clear typographic hierarchy.

- **Audience:** Small-to-mid business owners, account managers, and finance operators managing customers, deals, quotes, and invoices in AUD.
- **Personality:** Calm, transparent, structured, and reliable — never flashy or cluttered.
- **Visual Direction:** Light-mode data-rich workspace with `#1F6FEB` cobalt blue primary actions, `#12B76A` emerald green for paid/positive states, `#F79009` amber for warnings/pending states, and `#F04438` coral red for overdue/danger states.

## Colors

Ledgerly uses a neutral slate-gray scale (`#F9FAFB` to `#101828`) on a `#F5F7FA` canvas so financial numbers, status pills, and primary actions stand out immediately without visual noise.

- **Primary (`#1F6FEB`):** Primary buttons, active navigation indicators, links, and focus rings.
- **Accent / Success (`#12B76A`):** Paid invoices, won deals, positive growth deltas, and healthy account scores.
- **Warning (`#F79009`):** Partially paid invoices, deals closing soon, and pending approvals.
- **Danger (`#F04438`):** Overdue invoices, lost deals, and destructive actions.
- **Tinted Status Surfaces:** Status pills use soft tinted backgrounds (`accent-soft`, `warning-soft`, `danger-soft`, `primary-soft`) paired with high-contrast dark-tinted text so color is never the sole signal.

```yaml
colors:
  primary: "#1F6FEB"
  on-primary: "#FFFFFF"
  primary-soft: "#EFF6FF"
  on-primary-soft: "#175CD3"
  accent: "#12B76A"
  on-accent: "#373737"
  accent-soft: "#ECFDF3"
  on-accent-soft: "#027A48"
  warning: "#F79009"
  on-warning: "#101828"
  warning-soft: "#FFFAEB"
  on-warning-soft: "#B54708"
  danger: "#F04438"
  on-danger: "#101828"
  danger-soft: "#FEF3F2"
  on-danger-soft: "#B42318"
  background: "#F5F7FA"
  on-background: "#101828"
  surface: "#FFFFFF"
  on-surface: "#101828"
  surface-subtle: "#F9FAFB"
  on-surface-subtle: "#475467"
  surface-muted: "#F2F4F7"
  on-surface-muted: "#344054"
  on-surface-secondary: "#475467"
  on-surface-tertiary: "#667085"
  outline: "#E4E7EC"
  outline-strong: "#D0D5DD"
  neutral-50: "#F9FAFB"
  neutral-100: "#F2F4F7"
  neutral-200: "#E4E7EC"
  neutral-300: "#D0D5DD"
  neutral-500: "#667085"
  neutral-600: "#475467"
  neutral-700: "#344054"
  neutral-900: "#101828"
```

## Typography

Ledgerly uses **Inter** across all headings, UI labels, and body copy, following the `32 / 24 / 18 / 14 / 12` scale. Headings use semibold (`600`), interactive labels use medium (`500`), and body copy uses regular (`400`). All currency amounts, invoice totals, percentages, and table figures use `tabular-nums` (`font-variant-numeric: tabular-nums`) so columns align cleanly.

Icons use **Material Symbols Outlined** (`FILL 0`, `wght 400`) exclusively — never mix filled and outlined icon styles.

```yaml
typography:
  display-lg:
    fontFamily: "Inter"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 40px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Inter"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Inter"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.1px
  caption:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop screens target **1440px** wide with a persistent **72px** collapsed icon-and-label left sidebar (`<aside>`) and a **64px** top bar containing global search, notifications, and the user avatar. Main content sits on the `#F5F7FA` canvas with `24px` outer padding and a `24px` (`gutter-lg`) grid gap between cards.

All spacing follows a strict **8px base grid** (with a `4px` half-step for micro-adjustments). Table rows use a consistent **40px** (`h-10`) minimum height for comfortable, information-rich scanning. Mobile screens (`390px`) stack multi-column grids into a single column with `16px` horizontal padding and a bottom navigation bar.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 32px
  page-margin: 24px
```

## Elevation & Depth

Ledgerly relies on **1px `#E4E7EC` hairline borders** and crisp white `#FFFFFF` cards against the `#F5F7FA` canvas to define hierarchy without heavy drop shadows. Subtle ambient shadows (`shadow-sm` / `0 4px 12px rgba(16, 24, 40, 0.06)`) are reserved strictly for floating elements such as drawers, dropdown menus, and modal sheets. Charts are thin-lined, brand-colored, and have zero drop shadows.

## Shapes

Subtle, uniform **8px** (`DEFAULT`) corner radius on cards, inputs, buttons, and table containers keeps the interface structured and modern. Pill status badges and avatar chips use `full` (`9999px`), while compact checkboxes and inner table badges use `sm` (`4px`).

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 8px
  lg: 12px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are crisp and immediate. Hover and focus transitions on buttons, table rows, and navigation items resolve in `120ms`. Drawers and floating panels enter smoothly in `200ms` with ease-out deceleration. No decorative or looping animations.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone:** Calm, direct, and plain-spoken. Avoid marketing buzzwords or exclamation marks.
- **Capitalisation:** Sentence case for headings, buttons, table headers, and navigation labels (e.g., `New invoice`, `Invoices awaiting payment`).
- **Action Labels:** Verb + noun (`Create invoice`, `Send quote`, `Record payment`, `Convert to invoice`).
- **Numbers & Locale:** Australian business context — **AUD** currency formatting (`$12,450.00` or `$12,450`), **10% GST** line items, `DD MMM YYYY` dates (e.g., `06 Dec 2026`), and `tabular-nums` on every monetary value and count.
- **Do's and Don'ts:**
  - **Do** use consistent outlined Material Symbols (`FILL 0`) across every screen.
  - **Do** use `tabular-nums` on every currency figure, percentage, invoice number, and table column.
  - **Don't** mix filled and outlined icons, invent new colors, or add drop shadows to flat cards or charts.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
