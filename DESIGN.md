---
name: zoovasoup
description: A security researcher's portfolio laid out as a light technical construction sheet.
colors:
  paper: "#fafafa"
  surface: "#ffffff"
  surface-muted: "#f5f5f5"
  ink: "#0a0a0a"
  body-text: "#171717"
  text-muted: "#525252"
  text-dim: "#737373"
  hairline: "#e5e5e5"
  hairline-strong: "#d4d4d4"
  line-dashed: "#c7c7c7"
  bracket: "#a3a3a3"
  sky: "#0ea5e9"
  sky-ink: "#0369a1"
  sky-soft: "#e0f2fe"
  selection: "#bae6fd"
  selection-ink: "#0c4a6e"
  chip-hover: "#f0f9ff"
  code-bg: "#0f172a"
  code-bar: "#0b1120"
  code-line: "#1e293b"
  code-dot: "#334155"
  code-text: "#cbd5e1"
  code-muted: "#94a3b8"
  code-prompt: "#7dd3fc"
  code-path: "#f0abfc"
  code-output: "#e2e8f0"
typography:
  display:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3.25rem, 6.5vw, 5.75rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.035em"
  headline-sm:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.6rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  body:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: "0em"
  body-sm:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  small:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.6
    letterSpacing: "0.02em"
  base:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  display-mobile:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.04em"
  name-mobile:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.04em"
rounded:
  xs: "4px"
  sm: "6px"
  md: "8px"
  panel: "10px"
  lg: "12px"
  xl: "14px"
  card: "16px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "20px"
  xl: "32px"
  xxl: "48px"
  rail: "240px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    padding: "10px 20px"
  button-primary-hover:
    backgroundColor: "{colors.sky-ink}"
    textColor: "{colors.surface}"
  button-outline:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "6px 14px"
  button-outline-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
  nav-link:
    backgroundColor: "transparent"
    textColor: "{colors.text-muted}"
    rounded: "{rounded.sm}"
    padding: "6px 10px"
  nav-link-hover:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.ink}"
  nav-cta:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.xs}"
    padding: "6px 12px"
  nav-cta-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
  chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.body-text}"
    rounded: "{rounded.pill}"
    padding: "6px 10px"
  chip-hover:
    backgroundColor: "{colors.chip-hover}"
    textColor: "{colors.sky-ink}"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card}"
    padding: "0"
  select:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "7px 11px"
---

# Design System: zoovasoup

## Overview

**Creative North Star: "The Construction Sheet Dossier"**

The portfolio reads as a wide technical drawing sheet that happens to hold a person: paper ground, visible hairlines, hatch-filled margins, and square-cornered evidence. The light field is the point. A single dark terminal panel carries the only concentration of ink, so the eye lands on the identity and the proof rather than on a themed background.

The system joins Tailwind's documentation construct with b0f's personal dossier. Tailwind supplies the oversized tight display type, the 1120px ruled sheet, sky signal, diagonal gutter hatch, the windowed code panel, and the sticky left-rail section index. b0f supplies the mono metadata, bracket-marked section titles, and list-first evidence. Components stay quiet; type, rules, and the sheet grid do the structural work.

**Key Characteristics:**
- Paper-light 1120px sheet with 1px gray hairlines and 40px diagonal-hatch gutters outside it.
- At 900px and wider, every section is a 240px heading rail plus a flexible content column.
- Figtree display and body, JetBrains Mono for handles, dates, counts, and code.
- A single dark slate terminal panel as the only large dark surface.
- Sky blue reserved for links, inline code, tokens, and interactive hover.
- Bracket corners on section headings; pill buttons and chips; no filled heading bars.

## Colors

A near-neutral paper system with one signal hue and one dark instrument.

### Primary
- **Signal Sky** (#0ea5e9): Brand dot, terminal prompts, chip hover border, selection tint. It never fills a page region.
- **Deep Signal** (#0369a1): Link text, inline code, primary button hover, focus rings. This is the accessible text weight of the same signal.
- **Signal Wash** (#e0f2fe): Brand-dot ring, focus halo, chip-hover ground when a lighter tint is needed.
- **Selection Wash** (#bae6fd) on **Selection Ink** (#0c4a6e): Text selection.
- **Chip Hover** (#f0f9ff): Skill chip hover ground.

### Neutral
- **Sheet Paper** (#fafafa): Page field.
- **Sheet White** (#ffffff): Cards, chips, inputs; anything that sits above the paper.
- **Sheet Muted** (#f5f5f5): Nav hover, scrollbar track.
- **Pencil Ink** (#0a0a0a): Headings, primary buttons, active nav.
- **Graphite** (#171717): Article titles and dark button text.
- **Note Gray** (#525252): Body copy and nav links at rest.
- **Fine Gray** (#737373): Dates, metadata, footer, secondary labels.
- **Hairline** (#e5e5e5): Section rules, chip borders, card borders.
- **Hairline Strong** (#d4d4d4): Input borders, outlined button borders, avatar edge, nav CTA border, scrollbar thumb.
- **Line Dashed** (#c7c7c7): Scrollbar gradient, legacy dashed rule.
- **Bracket Gray** (#a3a3a3): Section-heading bracket corners.

### Dark Instrument
- **Terminal Slate** (#0f172a): The `whoami` code panel.
- **Terminal Bar** (#0b1120): Window header.
- **Terminal Line** (#1e293b): Panel border and header rule.
- **Terminal Dot** (#334155): Window dots.
- **Terminal Text** (#cbd5e1): Prompt output.
- **Terminal Muted** (#94a3b8): Window title.
- **Terminal Prompt** (#7dd3fc): Shell prompt and cursor.
- **Terminal Path** (#f0abfc): Paths and link tokens.
- **Terminal Output** (#e2e8f0): Answers printed by a command.

**The Paper Rule.** The page background stays #fafafa. Dark is an instrument, not a theme; only the terminal panel and its tokens may go dark.

**The One Signal Rule.** Sky is a pointer, not a surface. If a region larger than a pill is sky-filled, the system has drifted.

**The Token Rule.** Every color in `css/style.css` is a `:root` custom property. Raw hex and rgba values appear only inside the `:root` block; shadows and translucent overlays that cannot be expressed as a flat token are the one exception and stay inline.

## Typography

**Display Font:** Figtree (with ui-sans-serif, system-ui, sans-serif)
**Body Font:** Figtree (with ui-sans-serif, system-ui, sans-serif)
**Label/Mono Font:** JetBrains Mono (with ui-monospace, monospace)

**Character:** Figtree's compact geometric grotesk carries the sheet at 28–92px and stays plain at 13–17px. JetBrains Mono is a measuring voice: handles, dates, counts, prompts, and code, never running prose.

### Hierarchy
- **Display** (800, clamp(3.25rem, 6.5vw, 5.75rem), 0.92, -0.04em): The name and page titles. It is the loudest thing on the sheet. Mobile: 2.5rem for the name, 3rem for page titles.
- **Headline** (700, 1.75rem, 1.15): Section titles in the left rail.
- **Headline Small** (700, 1.6rem, 1.15): Section titles below 900px.
- **Title** (600, 18px, 1.15): Project names and card headings.
- **Lead** (400, 17px, 1.55): The hero statement.
- **Body** (400, 16px, 1.7): Section prose at 62ch maximum.
- **Body Small** (400, 14px, 1.55): Article descriptions and list rows.
- **Small** (400, 13px, 1.6): Buttons, badges, secondary controls.
- **Label** (JetBrains Mono 500, 12px, 0.02em): Handles, dates, technology lists, footer, filter labels. Uppercase 12px at 0.12em only for section sub-labels.
- **Base** (400, 15px, 1.6): Navigation, metadata, and the page default before a role takes over.

**The Mono Is Metadata Rule.** Monospace never carries a paragraph. If JetBrains Mono appears, it is code, a label, a date, or a measurement.

**The Measure Rule.** Prose stays at or under 62ch. The rail gives the content column more room than a paragraph can use; the cap is what keeps the reading rhythm.

## Layout

The sheet is 1120px wide, centered with a 24px minimum side inset. Two 40px hatch rails sit immediately outside the 1120px sheet, each bounded by a 1px hairline; they are hidden at 1024px and below. The sticky navigation is 64px tall with a blurred white ground, a bottom hairline, links right, and a boxed GitHub CTA.

The profile header is a three-column grid: 108px avatar, flexible identity column, 460px terminal, 32px gaps. The display name, lead statement, inline-code signals, mono meta, and black CTA live in the middle column. At 1080px the terminal moves to a full-width second row.

At 900px and wider, sections with a heading become a 240px left rail plus a flexible content column with a 48px gap; the heading is sticky at 88px from the top. Project sections are exempt and use a two-column card grid instead. Section rules are full-bleed hairline. Section rhythm is 36px vertical padding. The intro Bio section uses the same rail after the header.

## Elevation & Depth

The system is flat by default and separated by hairlines. Depth appears only where a surface is interactive or instrument-like: project cards lift 2px on hover under a soft offset shadow, the avatar carries a low ambient shadow, and the terminal sits above the paper with a deep slate shadow. No decorative halo, glass, or bevel.

### Shadow Vocabulary
- **Card rest** (`0 1px 2px rgba(10, 10, 10, 0.04), 0 18px 32px -26px rgba(10, 10, 10, 0.4)`): Project cards at rest.
- **Card hover** (`0 1px 2px rgba(10, 10, 10, 0.04), 0 24px 40px -28px rgba(10, 10, 10, 0.5)`): Project cards with a 2px lift.
- **Avatar** (`0 1px 2px rgba(10, 10, 10, 0.06), 0 18px 32px -20px rgba(10, 10, 10, 0.35)`): Profile image.
- **Terminal** (`0 1px 0 rgba(255, 255, 255, 0.06) inset, 0 24px 48px -28px rgba(15, 23, 42, 0.6)`): The one dark panel.

**The Hairline Rule.** Structure is drawn with 1px lines, not with shadows or filled bands. A shadow appears only after a pointer or to lift an instrument.

## Shapes

Corners describe the object: project cards 16px, avatars and lead containers 14px, large panels 12px, inputs 8px, nav links 6px, boxed nav CTA 4px, pills and chips fully round (999px), terminal 10px. Section headings carry 10px L-shaped bracket corners rather than a box or fill. The avatar is a rounded square, never a circle. Buttons are pill-shaped and borderless or hairline-outlined; the primary is solid ink.

## Components

### Buttons
- **Shape:** Fully rounded pill (999px), 1px border.
- **Primary:** Ink ground (#0a0a0a), white text, 10px 20px padding, 14px 600 label. Hover shifts to Deep Signal (#0369a1) and lifts 1px.
- **Outline:** White ground with Hairline Strong border, ink text, 6px 14px padding, 12px 600 label. Hover inverts to ink ground with white text.
- **Quiet:** 14px 600 ink text with 10px 4px padding; hover turns Deep Signal.
- **Focus:** 2px Deep Signal outline at 2px offset.

### Chips
- **Style:** White ground, 1px hairline, 999px radius, 6px 10px padding, 12px mono text in Graphite.
- **State:** Hover gains a Signal Sky border, Chip Hover ground, and Deep Signal text. Chips wrap in static rows; they never scroll.

### Cards / Containers
- **Corner Style:** 16px, clipped.
- **Background:** Sheet White.
- **Shadow Strategy:** Card rest, then Card hover with a 2px lift.
- **Border:** 1px Hairline; Hairline Strong on hover.
- **Internal Padding:** 18px 20px 20px for the copy block under a full-width 240px preview plate.
- **Grid:** Two columns at 900px and wider; one column below.

### Inputs / Fields
- **Style:** White ground, 1px Hairline Strong, 8px radius, 7px 11px padding, 12px mono text.
- **Focus:** Border shifts to Deep Signal with a 3px #e0f2fe ring.
- **Labels:** 12px mono Note Gray, inline with the control.

### Navigation
- Sticky, 64px tall (56px on mobile), white at 86% opacity with a 14px backdrop blur and a bottom hairline. The brand sits left with an 8px sky dot ringed by #e0f2fe; links sit right at 14px/500 in Note Gray, 6px 10px radius, hovering to Sheet Muted and Ink. A boxed 13px/600 GitHub CTA with a 4px radius sits at the far right and inverts to ink on hover. The CTA hides below 768px; links stay in one row at 12px on mobile.

### Signature Terminal
- A 460px dark slate panel in the profile header, with an 8px dot row and a mono window title. Content is a shell transcript: `$` prompts in #7dd3fc, output in #e2e8f0, paths in #f0abfc, and a blinking 6×12px cursor. Decorative to assistive technology because the same facts sit in the identity column.

### Bracket Heading
- Inline heading with a fit-content width and eight background-gradient corner marks (10px long, 1px wide) in Bracket Gray. No background fill, no border, no shadow. In the 240px left rail the heading is sticky at 88px and may wrap to two or three lines.

## Do's and Don'ts

### Do:
- **Do** draw section separation with a full-bleed 1px Hairline.
- **Do** keep the profile header's three-column composition on wide screens: avatar, identity, terminal.
- **Do** give every wide section a 240px heading rail and a content column.
- **Do** set metadata in JetBrains Mono at 12px, body copy at 14–16px, and display type at 28–92px.
- **Do** use bracket corners on every section heading, sized to the text.
- **Do** reserve #0f172a for the terminal and its tokens.
- **Do** let project cards lift 2px and deepen their shadow on hover.
- **Do** theme selection (#bae6fd/#0c4a6e), scrollbars, caret, and focus rings from the palette.
- **Do** express every flat color as a `:root` token.

### Don't:
- **Don't** fill a heading bar or section label with dark ink; headings are ink text on paper with brackets.
- **Don't** use a circle for the avatar or a pill for a content card.
- **Don't** introduce a second accent hue; all signals resolve to the sky pair.
- **Don't** put mono type in paragraphs or use it to decorate non-technical copy.
- **Don't** turn the page dark, add glass cards, gradient text, or glowing edges.
- **Don't** auto-scroll the skills chips; they wrap statically.
- **Don't** let the section content start at the page edge once the rail is active; the rail is 240px and the content starts after it.
