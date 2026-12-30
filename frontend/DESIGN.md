---
name: Uday Shishodia Portfolio
description: Leaning blocks of flat colour, thick white lines and heavy type.
colors:
  cobalt: "#2b3bff"
  orange: "#ff6a3d"
  yellow: "#ffcb2e"
  sky: "#9fd6ff"
  pink: "#ff9ecb"
  lilac: "#cbb8ff"
  green: "#17c26b"
  ink: "#1c0f2e"
  white: "#ffffff"
  spot-taken: "#1a26c4"
typography:
  display:
    fontFamily: "'Hanken Grotesk Variable', system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 7.4vw, 6.75rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "'Hanken Grotesk Variable', system-ui, sans-serif"
    fontSize: "clamp(2.125rem, 4.6vw, 4.25rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  title:
    fontFamily: "'Hanken Grotesk Variable', system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 3.2vw, 3.375rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.035em"
  lead:
    fontFamily: "'Hanken Grotesk Variable', system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 1.8vw, 1.625rem)"
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: "'Hanken Grotesk Variable', system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 1.5vw, 1.375rem)"
    fontWeight: 500
    lineHeight: 1.45
  label:
    fontFamily: "'Hanken Grotesk Variable', system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.2
  note:
    fontFamily: "'Hanken Grotesk Variable', system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.45
spacing:
  gutter: "clamp(20px, 4vw, 56px)"
  section: "clamp(72px, 10vw, 144px)"
  line: "clamp(14px, 2.4vw, 36px)"
components:
  button-on-green:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.green}"
    typography: "{typography.label}"
    padding: "0.85em 1.5em"
  button-on-cobalt:
    backgroundColor: "{colors.white}"
    textColor: "{colors.cobalt}"
    typography: "{typography.label}"
    padding: "0.85em 1.5em"
  button-on-white:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    padding: "0.85em 1.5em"
  free-bay:
    backgroundColor: "{colors.green}"
    textColor: "{colors.ink}"
  need-row:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    padding: "22px 26px"
  need-row-claimed:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
  parking-spot-free:
    backgroundColor: "{colors.green}"
    textColor: "{colors.ink}"
  parking-spot-taken:
    backgroundColor: "{colors.spot-taken}"
---

# Design System: Uday Shishodia Portfolio

## Overview

**Creative North Star: "Painted Lines"**

The look comes from painted road markings: leaning bays, thick white lines and one green space that is free. The green bay is Uday, who is available. Big flat colours, thick white lines and heavy type do the work that cards, borders and effects do elsewhere.

It is not a parking simulator. Bays hold a name and one line, nothing else. Cars belong only to the NordLot section on Home, where they show what the product does. A clicked bay widens into its project page.

**Key Characteristics:**
- Full-width bands of flat colour, edge to edge.
- Thick white lines that lean 14 degrees.
- One colour for each project, and green only for free.
- Plain, empty bays. Cars only in the NordLot section on Home.
- One typeface, heavy and tight at large sizes.

## Colors

Bright, flat road paint with dark ink for words and white for lines.

### Primary
Project colours. The owner is set by `color` in `src/data/projects.js`.
- **Cobalt** (#2b3bff): NordLot. The only bright colour that takes white text.
- **Orange** (#ff6a3d): CommonGround.
- **Yellow** (#ffcb2e): TinyTera. Also the About page and the hover fill in the work list.
- **Sky** (#9fd6ff): Atlantic Lottery.
- **Pink** (#ff9ecb): This website. Also the Home page and the bay behind the portrait.
- **Lilac** (#cbb8ff): free for the next project. For now it colours the "All my work" bay on Home.

### Secondary
- **Free Green** (#17c26b): the free spot. It appears on the free bay, the Contact page, the closing invitation to get in touch, the free state in the NordLot drawing, and the site icon.

### Neutral
- **Ink** (#1c0f2e): words, buttons, the footer and the Work page.
- **White** (#ffffff): painted lines, reading sections, and text on cobalt and ink.
- **Taken Spot** (#1a26c4): a darker cobalt, only for occupied spots in the NordLot drawing.

### Named Rules
**The Green Means Free Rule.** Green is only for the free spot and the free state in the parking drawing. Never give it to a project, or use it as a general success colour.

**The One Bay, One Colour Rule.** Each project owns one colour, and no two projects share one. Its bay, its page and its Home section all use it.

**The Ground and Text Rule.** Colour a surface with a `paint-*` class, which sets `--ground` and `--text` together. Text is ink on every bright colour except cobalt, where it is white. White on orange or green, and ink on cobalt, are too weak to read.

## Typography

**Display, Body and Label Font:** Hanken Grotesk Variable, then system-ui and sans-serif. It is self-hosted from the npm package. One family does everything; weight and size make the difference.

### Hierarchy
- **Display** (800, 44 to 108px, line height 0.98): one page headline. Contact goes bigger, up to 160px, because its headline is the page. On phones the Home headline is smaller so the email button stays in view.
- **Headline** (800, 34 to 68px, line height 0.98): section headings.
- **Title** (800, 28 to 54px, line height 1): project names in bays. The smaller lots use smaller steps.
- **Lead** (600, 18 to 26px, line height 1.3): the sentence under a headline.
- **Body** (500, 18 to 22px, line height 1.45): reading text. Lines stop at 62 characters, and most blocks at 42 to 44.
- **Label** (700, 18px, line height 1.2): buttons.
- **Note** (500, 16px): small notes under the drawings. Nothing goes smaller.

### Named Rules
**The Tight When Big Rule.** Large headings use letter spacing from -0.025em to -0.04em. Body text keeps normal spacing.

## Layout

Pages are stacks of full-width colour bands. Words sit in a `.wrap` up to 1680px wide with a fluid side gutter (20 to 56px). Bands use generous vertical space (72 to 144px).

Lots ignore the wrap and run off both sides of the screen. The row is skewed once, and each bay skews its content back so words stay level. Text sections use two uneven columns, usually 1.35 to 1 or 1 to 2.

- **Under 900px:** columns become one. Bays stack as rows that lean 5 degrees. On Home, the headline moves above the bays.
- **Under 520px:** the opening bays get shorter so "Email me" shows without scrolling.
- **Under 480px:** the Home link leaves the menu. The name still links home.

### Named Rules
**The 14 Degree Rule.** Painted lines and buttons lean 14 degrees (`--slant`). Stacked rows under 900px lean 5 degrees instead; buttons and the NordLot drawing stay at 14. If `--slant` changes, `--drift` must become half its tangent, or gaps show at the edges.

**The Level Words Rule.** The paint leans, never the words. Any skewed box needs an inner box skewed back by the same angle.

## Elevation & Depth

Flat. There are no shadows, gradients used as shading, blur or transparency. Depth comes from colours meeting directly.

## Shapes

Corners are square everywhere. The main shape is the leaning slab, used for bays and buttons. Curves belong to the cars in the NordLot section.

White lines (14 to 36px wide) separate bays; stacked rows use 14px. The car is one SVG in `src/components/Car.jsx`, used only by the NordLot drawing.

## Components

### Buttons
Painted slabs with level words. The slab uses `--text` and the words use `--ground`, so a button always reverses the surface it sits on.
- **Shape:** square corners, leaning 14 degrees, padding 0.85em by 1.5em.
- **Hover:** the slab straightens up in 200ms.
- **Press:** the button shrinks to 97%.
- **Focus:** a 4px outline in the surface's text colour, 4px away.

### Project bays
The main way into a project (`Bay.jsx`). The whole bay is the link.
- **Content:** the project name and one line about it, on plain colour.
- **Picture:** when a project has an `image` in `projects.js`, it fills the bay and the project page header. In the bay, the name then sits on a solid block of the project colour.
- **Hover:** the name is underlined.
- **Focus:** a 6px outline inside the bay, so it is not cut off.
- **Facing rows:** `lot--bottom lot--flip` leans the other way, with words at the top.

### Project photos
Optional `photos` in `projects.js` sit at the end of a project page, full column width, square corners, with a note-sized caption. They never appear in bays.

### Free bay
Always green (`FreeBay.jsx`). It says "This spot is free" and has one button to get in touch.

### Working drawings
Small demos that show what a project does.
- **NordLot spots** (`SpotFinder.jsx`): tap a spot to park or move a car. Free is green with the word "Free"; taken is dark cobalt with a car. The count updates.
- **CommonGround needs** (`NeedsList.jsx`): white rows that turn ink when claimed. The wording changes as well as the colour, and the button can undo it.

### Navigation
Plain bold text links in the page colour. A 4px line marks the current page and appears on hover. The header has no background of its own.

### Work list
A plain list of every project under the lot, for people who want to scan. Rows turn yellow on hover.

### Motion
Everything that moves is plain CSS.
- **Park in the NordLot drawing:** 420ms in, 260ms out (`cubic-bezier(0.23, 1, 0.32, 1)`).
- **Open a project:** the clicked bay widens into the page header in 420ms (`cubic-bezier(0.77, 0, 0.175, 1)`), using the browser's view transitions.
- **Reduced motion:** state changes are close to instant and pages change with a short fade. Every new movement needs this path.

## Do's and Don'ts

### Do:
- **Do** keep green for the free spot and the free state in the parking drawing.
- **Do** give a new project its own colour. Lilac is next; after that, add a `paint-*` class clearly different from green.
- **Do** set colours through a `paint-*` class so text, buttons and focus outlines follow.
- **Do** lean lines 14 degrees, or 5 degrees for stacked rows under 900px, and keep the words level.
- **Do** use the project's `image` field to show a real picture in its bay and page header.
- **Do** label every demo as an example, next to it, such as "This is a drawing, not live data."
- **Do** write motion in plain CSS with a reduced-motion path.

### Don't:
- **Don't** use green for a project or decoration.
- **Don't** put white text on a bright colour other than cobalt, or ink text on cobalt.
- **Don't** set button colours by hand; use the surface's `--ground` and `--text` pair.
- **Don't** add rounded corners, shadows or outlined cards.
- **Don't** put cars or parking jokes outside the NordLot section on Home. "This spot is free" is the one exception.
- **Don't** let a demo look like live data.
