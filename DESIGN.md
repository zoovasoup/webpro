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
  bracket: "#a3a3a3"
  sky: "#0ea5e9"
  sky-ink: "#0369a1"
  sky-soft: "#e0f2fe"
  code-bg: "#0f172a"
  code-line: "#1e293b"
  code-text: "#cbd5e1"
  code-muted: "#94a3b8"
typography:
  display:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 6vw, 3.5rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.04em"
  hero-name:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 4.8vw, 3rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.6
    letterSpacing: "0.02em"
rounded:
  sm: "6px"
  md: "8px"
  lg: "12px"
  xl: "14px"
  panel: "10px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "22px"
  xl: "28px"
  xxl: "44px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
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
  chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.body-text}"
    rounded: "{rounded.pill}"
    padding: "6px 10px"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    padding: "16px"
  nav-link:
    backgroundColor: "transparent"
    textColor: "{colors.text-muted}"
    rounded: "{rounded.sm}"
    padding: "6px 10px"
  nav-link-hover:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.ink}"
  select:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "7px 11px"
---

# Design System: zoovasoup

## Overview

**Creative North Star: "The Construction Sheet Dossier"**

The portfolio reads as a technical drawing sheet that happens to hold a person: paper ground, visible hairlines, hatch-filled margins, and square-cornered evidence. The light field is the point. A single dark terminal panel carries the only concentration of ink, so the eye lands on the identity and the proof rather than on a themed background.

The system joins Tailwind's documentation construct with b0f's personal dossier. Tailwind supplies the oversized tight display type, sky signal, diagonal gutter hatch, and the windowed code panel. b0f supplies the centered 700px column, bracket-marked section titles, mono metadata, and list-first evidence. Components stay quiet; type and hairlines do the structural work.

**Key Characteristics:**
- Paper-light ground with 1px gray hairlines and a 10px diagonal hatch in the outer gutters.
- Figtree display and body, JetBrains Mono for handles, dates, counts, and code.
- A single dark slate terminal panel as the only large dark surface.
- Sky blue reserved for links, tokens, and interactive hover.
- Bracket corners on section headings; pill buttons and chips; no filled heading bars.

## Colors

A near-neutral paper system with one signal hue and one dark instrument.

### Primary
- **Signal Sky** (#0ea5e9): Brand dot, terminal tokens, chip hover border, selection tint. It never fills a page region.
- **Deep Signal** (#0369a1): Link text, primary button hover, focus rings. This is the accessible text weight of the same signal.

### Neutral
- **Sheet Paper** (#fafafa): Page field.
- **Sheet White** (#ffffff): Cards, chips, inputs; anything that sits above the paper.
- **Pencil Ink** (#0a0a0a): Headings, primary buttons, active nav.
- **Graphite** (#171717): Body-adjacent titles and dark button text.
- **Note Gray** (#525252): Body copy and nav links at rest.
- **Fine Gray** (#737373): Dates, metadata, footer, secondary labels.
- **Hairline** (#e5e5e5): Section rules, chip borders, card borders.
- **Hairline Strong** (#d4d4d4): Input borders, outlined button borders, avatar edge.
- **Bracket Gray** (#a3a3a3): Section-heading bracket corners.

### Dark Instrument
- **Terminal Slate** (#0f172a): The `whoami` code panel only.
- **Terminal Line** (#1e293b): Panel border and header rule.
- **Terminal Text** (#cbd5e1): Prompt output.
- **Terminal Muted** (#94a3b8): Window title.

**The Paper Rule.** The page background stays #fafafa. Dark is an instrument, not a theme; only the terminal panel and its tokens may go dark.

**The One Signal Rule.** Sky is a pointer, not a surface. If a region larger than a pill is sky-filled, the system has drifted.

## Typography

**Display Font:** Figtree (with ui-sans-serif, system-ui, sans-serif)
**Body Font:** Figtree (with ui-sans-serif, system-ui, sans-serif)
**Label/Mono Font:** JetBrains Mono (with ui-monospace, monospace)

**Character:** Figtree's compact geometric grotesk gives the page its Tailwind-like confidence at large sizes and remains plain at 14–15px. JetBrains Mono is a measuring voice: handles, dates, counts, prompts, and code, never running prose.

### Hierarchy
- **Display** (800, clamp(2.5rem, 6vw, 3.5rem), 0.98): Page titles such as Writeups and Portfolio.
- **Hero name** (800, clamp(2.25rem, 4.8vw, 3rem), 1): The single zoovasoup name in the profile header.
- **Headline** (700, 1.5rem, 1.15): Bracket section headings.
- **Title** (600, 15px, 1.15): Article and project names.
- **Body** (400, 15px, 1.6): Prose at 62ch maximum; article copy at 13px.
- **Label** (JetBrains Mono 500, 12px, 0.02em): Handles, dates, technology lists, footer, filter labels. Uppercase 12px at 0.12em only for section sub-labels.

**The Mono Is Metadata Rule.** Monospace never carries a paragraph. If JetBrains Mono appears, it is code, a label, a date, or a measurement.

## Layout

The page column is centered: header 700px, sections 664px, both with a 20px sides inset on mobile. Two 40px hatch rails sit immediately outside the 700px column, each bounded by a 1px hairline on both sides; they are hidden at 768px and below. The sticky navigation is 60px tall with a blurred white ground and a single bottom hairline. Section rules are full-bleed 1px hairlines.

The profile header is a three-column grid: 108px avatar, flexible identity column, 236px terminal, 24px gaps. At 860px the terminal moves to a full-width second row. Section rhythm is 22px vertical padding, a bracket heading with 22px top and 12px bottom margin, then list rows or cards. Project cards sit in a 16px vertical stack.

## Elevation & Depth

The system is flat by default and separated by hairlines. Depth appears only where a surface is interactive or instrument-like: cards lift 2px on hover under a soft offset shadow, the avatar carries a low ambient shadow, and the terminal sits above the paper with a deep slate shadow. No decorative halo, glass, or bevel.

### Shadow Vocabulary
- **Card rest** (`0 1px 2px rgba(10, 10, 10, 0.04), 0 18px 32px -26px rgba(10, 10, 10, 0.4)`): Project cards at rest.
- **Card hover** (`0 1px 2px rgba(10, 10, 10, 0.04), 0 24px 40px -28px rgba(10, 10, 10, 0.5)`): Project cards with a 2px lift.
- **Avatar** (`0 1px 2px rgba(10, 10, 10, 0.06), 0 18px 32px -20px rgba(10, 10, 10, 0.35)`): Profile image.
- **Terminal** (`0 1px 0 rgba(255, 255, 255, 0.06) inset, 0 24px 48px -28px rgba(15, 23, 42, 0.6)`): The one dark panel.

**The Hairline Rule.** Structure is drawn with 1px lines, not with shadows or filled bands. A shadow appears only after a pointer or to lift an instrument.

## Shapes

Corners describe the object: avatars and cards 12–14px, inputs 8px, nav links 6px, pills and chips fully round (999px), terminal 10px. Section headings carry 8px L-shaped bracket corners rather than a box or fill. The avatar is a rounded square, never a circle. Buttons are pill-shaped and borderless or hairline-outlined; the primary is solid ink.

## Components

### Buttons
- **Shape:** Fully rounded pill (999px), 1px border.
- **Primary:** Ink ground (#0a0a0a), white text, 8px 16px padding, 13px 600 label. Hover shifts to Deep Signal (#0369a1) and lifts 1px.
- **Outline:** White ground with Hairline Strong border, ink text, 6px 14px padding, 12px 600 label. Hover inverts to ink ground with white text.
- **Focus:** 2px Deep Signal outline at 2px offset.

### Chips
- **Style:** White ground, 1px hairline, 999px radius, 6px 10px padding, 12px mono text in Graphite.
- **State:** Hover gains a Signal Sky border and #f0f9ff ground with Deep Signal text. Chips wrap in rows; they do not scroll.

### Cards / Containers
- **Corner Style:** 12px.
- **Background:** Sheet White.
- **Shadow Strategy:** Card rest, then Card hover with a 2px lift.
- **Border:** 1px Hairline; Hairline Strong on hover.
- **Internal Padding:** 16px, with a 20px gap between the 208×128 image and the copy.

### Inputs / Fields
- **Style:** White ground, 1px Hairline Strong, 8px radius, 7px 11px padding, 12px mono text.
- **Focus:** Border shifts to Deep Signal with a 3px #e0f2fe ring.
- **Labels:** 12px mono Note Gray, inline with the control.

### Navigation
- Sticky, 60px tall (56px on mobile), white at 86% opacity with a 14px backdrop blur and a bottom hairline. The brand sits left with an 8px sky dot ringed by #e0f2fe; links sit right at 14px/500 in Note Gray, 6px 10px radius, hovering to Sheet Muted and Ink. On mobile the links stay in one row at 12px.

### Signature Terminal
- A 236px dark slate panel in the profile header, with an 8px dot row and a mono window title. Content is a shell transcript: `$` prompts in #7dd3fc, output in #e2e8f0, paths in #f0abfc, and a blinking 6×12px cursor. Decorative to assistive technology because the same facts sit in the identity column.

### Bracket Heading
- Inline heading with a fit-content width and eight background-gradient corner marks (8px long, 1px wide) in Bracket Gray. No background fill, no border, no shadow. On flex sections the heading is 100% wide with `align-self: flex-start` so the brackets still hug the text.

## Do's and Don'ts

### Do:
- **Do** draw section separation with a full-bleed 1px Hairline.
- **Do** keep the profile header's three-column composition: avatar, identity, terminal.
- **Do** set metadata in JetBrains Mono at 12px and body copy in Figtree at 13–15px.
- **Do** use bracket corners on every section heading, sized to the text.
- **Do** reserve #0f172a for the terminal and its tokens.
- **Do** let project cards lift 2px and deepen their shadow on hover.
- **Do** theme selection (#bae6fd/#0c4a6e), scrollbars, caret, and focus rings from the palette.

### Don't:
- **Don't** fill a heading bar or section label with dark ink; headings are ink text on paper with brackets.
- **Don't** use a circle for the avatar or a pill for a content card.
- **Don't** introduce a second accent hue; all signals resolve to the sky pair.
- **Don't** put mono type in paragraphs or use it to decorate non-technical copy.
- **Don't** turn the page dark, add glass cards, gradient text, or glowing edges.
- **Don't** auto-scroll the skills chips; they wrap statically.
