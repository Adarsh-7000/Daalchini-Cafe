---
name: "Dalchini by Mana — Design System"
description: "Warm, editorial, photography-driven design system for Dalchini by Mana, an independent café in Indore, Madhya Pradesh."
---

## Overview

Dalchini by Mana is a warm, welcoming neighbourhood café in Indore, Madhya Pradesh, blending contemporary hospitality with subtle Indian character. The design system is editorial, spacious, and photography-driven—prioritising generous whitespace, tactile earth tones, and clear typographic hierarchy over decorative clutter.

- **Target Audience:** Young professionals, students, families, and local café enthusiasts in Indore looking for good food, warm conversations, and memorable gatherings.
- **Design Style:** Contemporary Editorial Minimalism with organic, tactile warmth. No glassmorphism, no excessive gradients, no SaaS-style card grids, and no overly rounded pill-heavy UI.

## Colors

The palette draws directly from cinnamon bark, roasted coffee, warm plaster, terracotta clay, and fresh botanicals.

- **Cinnamon Brown (`#8B4513`):** Primary brand and action colour—used for primary CTAs, active menu states, and key focal accents.
- **Warm Ivory (`#F8F4EC`):** Primary page canvas, creating an airy, sunlit, approachable backdrop that lets food and interior photography breathe.
- **Deep Espresso (`#30241E`):** Primary ink and dark-surface colour, providing rich, warm readability without harsh pure black.
- **Muted Olive (`#747B55`):** Botanical secondary accent used for vegetarian indicators, subtle nature-inspired details, and calm supporting accents.
- **Terracotta (`#B96E48`):** Warm earthenware accent for highlights, bestseller tags, and editorial dividers.

```yaml
colors:
  cinnamon-brown: "#8B4513"
  warm-ivory: "#F8F4EC"
  deep-espresso: "#30241E"
  muted-olive: "#747B55"
  terracotta: "#B96E48"
  whatsapp: "#1B6E42"
  on-whatsapp: "#FFFFFF"
  light:
    primary: "#8B4513"
    on-primary: "#FFFFFF"
    primary-container: "#FFEDE5"
    on-primary-container: "#321200"
    secondary: "#B96E48"
    on-secondary: "#1C120C"
    secondary-container: "#F7DED1"
    on-secondary-container: "#351000"
    tertiary: "#5B623E"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#EEF5C7"
    on-tertiary-container: "#181E03"
    surface: "#F8F4EC"
    on-surface: "#30241E"
    surface-container-low: "#F4F0E8"
    surface-container: "#ECE6DC"
    surface-container-high: "#E6E2DA"
    on-surface-variant: "#54433A"
    outline: "#877369"
    outline-variant: "#DAC2B6"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
```

## Typography

A dual-font editorial pairing balances warmth and craft with crisp digital legibility:

- **Fraunces** (Old Style Garalde Serif) is used for display titles, section headings, and dish titles—bringing organic curves and editorial character.
- **Epilogue** (Geometric Sans-Serif) is used for body copy, navigation links, form inputs, and UI labels—keeping paragraphs airy and scannable on mobile.
- **DM Mono** is used sparingly for prices (`tabular-nums`), hours, and metadata.

```yaml
typography:
  display-lg:
    fontFamily: "Fraunces"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 62px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Fraunces"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Fraunces"
    fontSize: 36px
    fontWeight: 500
    lineHeight: 44px
    letterSpacing: -0.35px
  headline-lg-mobile:
    fontFamily: "Fraunces"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Fraunces"
    fontSize: 24px
    fontWeight: 500
    lineHeight: 30px
    letterSpacing: -0.2px
  title-lg:
    fontFamily: "Fraunces"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Epilogue"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Epilogue"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Epilogue"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Epilogue"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Epilogue"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.4px
  mono-md:
    fontFamily: "DM Mono"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

The website uses a **12-column Fluid Grid** on desktop (`max-width: 1200px` centered container with `24px`–`48px` outer gutters) and a **single-column Fluid Grid** on mobile (`16px`–`20px` outer margins). An 8px base rhythm governs all section spacing and component padding.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy is established through **tonal surface shifts** (`Warm Ivory #F8F4EC` alternating with `surface-container-low #F4F0E8` and `Deep Espresso #30241E` for high-contrast editorial bands) and **hairline `1px` borders** (`outline-variant #DAC2B6`). Avoid drop shadows except on the sticky header on scroll and the fullscreen gallery lightbox. Never use `backdrop-blur` or glassmorphism.

## Shapes

Restrained, architectural corners keep the aesthetic grounded and tactile—never bubbly or overly rounded.

```yaml
rounded:
  none: 0px
  sm: 2px
  DEFAULT: 4px
  md: 8px
  lg: 12px
  full: 9999px
```

## Motion & Micro-interaction

Motion is subtle, tactile, and respects `prefers-reduced-motion: reduce`. Only `transform`, `opacity`, and `color` are animated.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, conversational, grounded, and hospitable—like a host welcoming a guest at the door. Never hype-heavy or generic ("Elevate your senses", "Unforgettable culinary journey").
- **Capitalisation:** Sentence case for body copy and descriptions; Title Case for brand name, navigation links, and dish names.
- **Placeholder transparency:** Unverified dish prices, menu items, street address, phone number, and hours are clearly marked as illustrative placeholders (`[Sample Menu Item]`, `[Café Address — Indore, MP]`) until supplied by the café.
- **Action labels:** Clear verb-led CTAs (`Explore Our Menu`, `Reserve a Table`, `Request Reservation on WhatsApp`, `Get Directions`, `View Full Menu`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
