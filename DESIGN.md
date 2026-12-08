---
name: Kinetic Atelier
description: Architectural 2.5D footwear gallery featuring an unblurred dark basalt facade entrance (Form. Craft. Motion.), shared KA TopNav, 240-frame native 24fps WebP arrival canvas, 3 brushed-aluminum floating shelves (KA-01–KA-12), 16-silhouette /archive lookbook, and weightless vertical Inspection Stage.
colors:
  stone-bone: "#f5f3ef"
  obsidian-ground: "#0c0c0c"
  obsidian-surface: "#141414"
  obsidian-elevated: "#1b1b1b"
  obsidian-drawer: "#0e0e0e"
  stone-bone-muted: "rgba(245, 243, 239, 0.64)"
  stone-bone-hairline: "rgba(245, 243, 239, 0.12)"
  stage-scrim: "rgba(0, 0, 0, 0.75)"
  reflection-mask-stop: "rgba(0,0,0,0.95)"
  accent-travertine: "#d4c4a8"
  accent-espresso: "#8c6d56"
  accent-pewter: "#94a3b8"
  accent-dune: "#c2b29b"
  accent-moss: "#8a9470"
typography:
  display:
    fontFamily: "Plus Jakarta Sans, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(2.8rem, 5.2vw, 5rem)"
    fontWeight: 300
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Space Grotesk, Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 300
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Space Grotesk, Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 300
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Plus Jakarta Sans, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: "0em"
  label:
    fontFamily: "Space Grotesk, Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.2em"
rounded:
  lg: "8px"
  xl: "12px"
  full: "9999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  "2xl": "40px"
components:
  button-hero-arrow:
    backgroundColor: "rgba(0, 0, 0, 0.15)"
    textColor: "{colors.stone-bone}"
    rounded: "{rounded.full}"
    size: "44px"
  button-hero-arrow-hover:
    backgroundColor: "{colors.stone-bone}"
    textColor: "{colors.obsidian-ground}"
  button-primary:
    backgroundColor: "{colors.stone-bone}"
    textColor: "{colors.obsidian-ground}"
    typography: "{typography.label}"
    rounded: "{rounded.xl}"
    padding: "16px 24px"
  button-primary-compact:
    backgroundColor: "{colors.stone-bone}"
    textColor: "{colors.obsidian-ground}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    padding: "10px 16px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.stone-bone}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    padding: "10px 14px"
  button-pill-frost:
    backgroundColor: "{colors.obsidian-ground}"
    textColor: "{colors.stone-bone}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "12px 24px"
  button-icon:
    backgroundColor: "{colors.obsidian-ground}"
    textColor: "{colors.stone-bone}"
    rounded: "{rounded.full}"
    size: "40px"
  button-icon-hover:
    backgroundColor: "{colors.stone-bone}"
    textColor: "{colors.obsidian-ground}"
  chip-filter:
    backgroundColor: "transparent"
    textColor: "{colors.stone-bone}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "6px 14px"
  chip-filter-active:
    backgroundColor: "{colors.stone-bone}"
    textColor: "{colors.obsidian-ground}"
  chip-colorway:
    backgroundColor: "transparent"
    textColor: "{colors.stone-bone}"
    typography: "{typography.body}"
    rounded: "{rounded.full}"
    padding: "6px 14px"
  chip-size:
    backgroundColor: "{colors.obsidian-ground}"
    textColor: "{colors.stone-bone}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    padding: "10px 0px"
  chip-size-active:
    backgroundColor: "{colors.stone-bone}"
    textColor: "{colors.obsidian-ground}"
  gallery-item:
    backgroundColor: "transparent"
    textColor: "{colors.stone-bone}"
    padding: "0px"
---

# Design System: Kinetic Atelier

## Overview

**Creative North Star: "The Unveiled Gallery Wall"**

Kinetic Atelier opens directly onto razor-sharp Frame `0` of a dark veined basalt storefront facade—with zero frost veil, splash loader, or preloader blur—anchoring light three-line display typography (`Form. / Craft. / Motion.`) and a circular hairline arrow CTA directly onto the physical stone wall (`left-[9%] top-[34%]`). Framed by a minimal shared `TopNav` (`KA` geometric chevron monogram, centered micro-links `SHOWROOM / ARCHIVE / ATELIER / RESERVE`, two-line architectural index button, and slide-over directory drawer isolated outside GSAP's pin wrapper), scroll momentum pans the wall-anchored copy leftward (`0.0 -> 0.22`) while scrubbing `240` native `24fps` `-q:v 95` WebP frames (`delogo=x=1132:y=572:w=56:h=56`) on a HiDPI `<canvas>` (`0.0 -> 0.84`) into a warm microcement interior featuring three wide brushed-aluminum floating shelves (`27.0%`, `46.4%`, `66.9%`) across four columns (`26.0%`, `42.0%`, `58.0%`, `74.0%`, `KA-01`–`KA-12`).

Silhouettes settle onto the aluminum ledges with `0px` bottom padding, warm museum lighting (`brightness-[0.95] contrast-[0.96] sepia-[0.08]`), tight `bg-black/90` outsole ambient occlusion lines, `scaleY(-1)` metallic sheen reflections masked via `rgba(0,0,0,0.95)`, and directional wall shadows. Selecting any silhouette from the Wall Rack or the 16-silhouette `/archive` lookbook (`Season 26 Archive.`) transitions via Motion `layoutId` into a borderless full-screen frosted Inspection Stage (`bg-black/75 backdrop-blur-2xl`) where footwear floats in pure vertical suspension (`y: [-6, 6, -6]`, `rotate: 0`) over a breathing tonal radial spotlight and `"RESERVE SILHOUETTE"` allocation HUD.

**Key Characteristics:**
- Unveiled architectural entrance opening straight onto sharp Frame `0` of the dark veined basalt facade (`Form. / Craft. / Motion.`), eliminating artificial fullscreen frost veils and grid overlays.
- Shared minimal `TopNav` (`KA` geometric chevron monogram, `SHOWROOM / ARCHIVE / ATELIER / RESERVE`, contextual `RETURN TO ENTRANCE` pill, two-line index button, and `#0e0e0e/96` slide-over drawer) mounted outside GSAP's `.pin-spacer` wrapper.
- 240 native `24fps` `-q:v 95` WebP frames (`1280x720`, `delogo=x=1132:y=572:w=56:h=56`) scrubbed on a `min(dpr, 2)` HiDPI `<canvas>`, settling `KA-01`–`KA-12` flush onto three wide brushed-aluminum shelves (`27.0%`, `46.4%`, `66.9%` x `26.0%`, `42.0%`, `58.0%`, `74.0%`).
- Physical aluminum shelf grounding: `0px` outsole padding, `brightness-[0.95] contrast-[0.96] sepia-[0.08]` lighting, `bg-black/90` outsole AO contact line, `scaleY(-1)` metallic reflection masked from `rgba(0,0,0,0.95)`, directional wall shadows, and inward-facing left column (`colIdx === 0`).
- Pure weightless vertical float (`y: [-6, 6, -6]`, `4.5s`, `rotate: 0`) inside the shared `bg-black/75 backdrop-blur-2xl` Inspection Stage, unified with `/archive` (`Season 26 Archive.`, 16 tonal luxury silhouettes).

## Colors

An austere monochromatic palette of matte obsidian surfaces and warm stone-bone ink reserves hue strictly for muted mineral colorway accents inside the Inspection Stage, `/archive` hover glows, swatch dots, and reservation badges.

### Primary
- **Warm Stone-Bone** (`#f5f3ef`): Primary foreground ink, `TopNav` monogram and active links, `Form. / Craft. / Motion.` & `Season 26 Archive.` headlines, solid CTA fills (`RESERVE SILHOUETTE`, `RETURN TO SHELF` / `RETURN TO ARCHIVE`), active filter and EU size fills, hover inversion on circular arrow / close / archive pills, and text-selection highlight (`#f5f3ef` fill with `#0c0c0c` text).
- **Matte Obsidian Ground** (`#0c0c0c`): Root viewport canvas (`--background`), scrollbar track, inverted ink on Stone-Bone fills, `/archive` top header gradient fade (`from-[#0c0c0c] via-[#0c0c0c]/80`), and translucent floating control fills (`45%`–`85%` opacity across `TopNav` index trigger, `RETURN TO ENTRANCE`, `FULL ARCHIVE (16)`, mobile shelf controls, rack hover tags, and unselected EU size chips).

### Secondary
- **Warm Travertine** (`#d4c4a8`): Tonal collector stage spotlight, plinth rim shadow, swatch dot, and confirmation badge for `KA-03 TRAVERTINE VECTOR`, alongside warm bone/sail/alabaster finishes (`#d6d3d1`, `#e5dec9`, `#ebe5d8`, `#d6cbb8`, `#e2e8f0`).
- **Espresso Mocha** (`#8c6d56`): Tonal leather stage spotlight, plinth rim shadow, swatch dot, and confirmation badge for `KA-09 ESPRESSO CHELSEA`, alongside roasted suede finishes (`#a6856d`, `#a67c5b`, `#9c7a62`).
- **Brushed Pewter** (`#94a3b8`): Metallic alloy stage spotlight, plinth rim shadow, swatch dot, and confirmation badge for `KA-08 PEWTER GALLERY LOW` and `KA-11 SLATE MERINO LOW`, plus graphite/titanium finishes (`#a8a29e`, `#a1a1aa`, `#71717a`).
- **Dune Sand** (`#c2b29b`): Layered nubuck stage spotlight, plinth rim shadow, swatch dot, and confirmation badge for `KA-07 DUNE SUEDE RUNNER`.
- **Moss Nubuck** (`#8a9470`): Muted olive-moss stage spotlight, plinth rim shadow, swatch dot, and confirmation badge for `KA-12 MOSS NUBUCK MID` (with selective deep oxblood `#e11d48`, oxide bronze `#d97706`, cobalt `#3b82f6`, and cryo `#38bdf8` secondary colorway variants in `data/shoes.ts`).

### Neutral
- **Obsidian Surface & Elevated Tokens** (`#141414`, `#1b1b1b`): Declared root CSS custom properties (`--surface`, `--surface-elevated`) reserved for solid dark surface fallbacks.
- **Obsidian Drawer Surface** (`#0e0e0e`): High-opacity slide-over directory drawer surface (`bg-[#0e0e0e]/96`) paired with a `1px` `rgba(245, 243, 239, 0.14)` left hairline.
- **Stone-Bone Muted** (`rgba(245, 243, 239, 0.64)`): Canonical secondary label, spec key, `/archive` silhouette code/category/counter, `SELECTED: EU XX` readout, and reservation disclaimer opacity (`--muted`).
- **Stone-Bone Hairline** (`rgba(245, 243, 239, 0.12)`): Canonical `1px` architectural divider (`--hairline`) used on `TopNav` drawer dividers, `/archive` header bottom rule, and `/archive` footer rules, stepping to `0.14` on Inspection Stage spec matrices and `0.35`–`0.60` on interactive hover borders.
- **Stage Scrim & Outsole Black** (`rgba(0, 0, 0, 0.75)`): Full-screen Inspection Stage frosted scrim (`bg-black/75 backdrop-blur-2xl`), alongside `rgba(0, 0, 0, 0.60)` drawer backdrop, `rgba(0, 0, 0, 0.45)` top header scrim (`from-black/45`), `rgba(0, 0, 0, 0.90)` outsole AO contact line (`bg-black/90`), and `rgba(0, 0, 0, 0.15)`–`0.25` hero circular arrow backing.
- **Reflection Mask Stop** (`rgba(0,0,0,0.95)`): Leading alpha stop in the `linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.3) 45%, transparent 82%)` CSS `maskImage` shaping the brushed-aluminum shelf metallic reflection.

### Named Rules
**The Stage-Only Chromatic Rule.** Brand chrome, `TopNav`, basalt hero copy, and aluminum rack overlays stay strictly within Matte Obsidian (`#0c0c0c` / `#0e0e0e`) and Warm Stone-Bone (`#f5f3ef`); tonal mineral hues enter solely as Inspection Stage radial spotlights, `/archive` hover glows, `10px` swatch dots, plinth rim shadows, and reservation check badges.

**The Hairline Boundary Rule.** Structural separation relies on `1px` hairlines (`0.12`–`0.28` opacity at rest, `0.35`–`0.60` on hover) and frosted backdrop blur rather than enclosed card boxes or opaque fills.

## Typography

**Display Font:** `Plus Jakarta Sans` (with `system-ui`, `-apple-system`, `sans-serif` fallback)
**Heading / Label Font:** `Space Grotesk` (with `Plus Jakarta Sans`, `system-ui`, `sans-serif` fallback)
**Body Font:** `Plus Jakarta Sans` (with `system-ui`, `-apple-system`, `sans-serif` fallback)

**Character:** Quiet weight-`300` (`font-light`) `Plus Jakarta Sans` architectural statements (`Form. / Craft. / Motion.` and `Season 26 Archive.`) pair with light `Space Grotesk` silhouette titles and wide-tracked (`0.14em`–`0.26em`) uppercase micro-navigation and telemetry labels.

### Hierarchy
- **Display** (`300`, `clamp(2.8rem, 5.2vw, 5rem)` desktop / `clamp(2.8rem, 11vw, 4rem)` mobile, `1.08` line-height, `-0.03em` tracking, sentence-case): Three-line Basalt Wall Hero statement (`Form.` / `Craft.` / `Motion.`). The `/archive` page header (`Season 26 Archive.`) scales `clamp(2.6rem, 5.5vw, 4.75rem)` at `300` weight, `1.02` line-height, and `-0.03em` tracking.
- **Headline** (`300`, `1.875rem` mobile / `2.25rem` desktop, `1.15` line-height, `-0.02em` tracking, `Space Grotesk`): Inspection Stage silhouette title (`h2`) with `layout="position"` shared transition, paired inline with `$price` (`1.5rem`–`1.875rem`, `300` weight, `tabular-nums`) and `TopNav` drawer primary route links (`1.5rem`, `300` weight).
- **Title** (`300`, `1.125rem`, `1.3` line-height, `-0.015em` tracking, `Space Grotesk`): Borderless `/archive` lookbook item heading (`h2`) with `layout="position"`, paired with `$price` (`0.875rem`, `300` weight, `tabular-nums`).
- **Body** (`400`, `0.875rem`–`1rem`, `1.625` line-height, `Plus Jakarta Sans`): `/archive` gallery intro (`max-w-lg`), Inspection Stage description, colorway chip text (`0.75rem`), balanced pedestal material notes (`0.6875rem`, `leading-snug`), and spec values (`0.75rem`–`0.875rem`, `500`, `tabular-nums`).
- **Label** (`500`–`600`, `0.6875rem`–`0.875rem` / `11px–14px`, `1.2` line-height, `0.14em–0.26em` tracking, uppercase `Space Grotesk`, `tabular-nums`): `TopNav` micro-links (`0.22em`), `RETURN TO ENTRANCE` (`0.16em`), `SCROLL` cue (`0.26em`), rack hover tags (`0.18em`), category filter tabs (`0.18em`), spec keys (`0.20em`), and reservation triggers (`0.14em`–`0.20em`).

### Named Rules
**The Light Architectural Voice Rule.** Display statements (`Form. / Craft. / Motion.`, `Season 26 Archive.`) and silhouette headings (`InspectionStage`, `/archive` grid, drawer route links) hold weight `300` (`font-light`) with negative tracking (`-0.015em` to `-0.03em`), reserving `500`–`600` weight strictly for `11px`–`14px` tracked uppercase labels and primary action buttons.

**The Tabular Metric Rule.** Every model code (`KA-01`–`KA-16`), price, mobile rail counter (`01 / 12`), filter count, EU size (`39–45`), mass figure, and allocation code (`KA26-...`) must enable `tabular-nums` so interactive state changes never shift alignment.

## Layout

Kinetic Atelier spans two coordinated routes unified by a `max-w-[1440px]` architectural frame (`TopNav`, Basalt Wall Hero, `/archive` lookbook) and a `max-w-7xl` (`1280px`) Inspection Stage:

1. **Home Showroom (`/`, `100dvh` pinned `+=3200`, `scrub: true`)**:
   - **Fixed `TopNav` (`z-40`, outside GSAP pin wrapper)**: `max-w-[1440px]` shared header with `KA` geometric chevron monogram left, centered `SHOWROOM / ARCHIVE / ATELIER / RESERVE` micro-links (`hidden md:flex`), contextual `RETURN TO ENTRANCE` pill (`isRackReady && !reducedMotion`), and `40px` two-line index button opening the slide-over directory drawer (`z-50`).
   - **Layer 1 — 240-Frame Native `24fps` WebP Canvas (`z-0`)**: Full-bleed `1280×720` `-q:v 95` sequence (`/frames/frame_0001.webp`–`frame_0240.webp`, `delogo=x=1132:y=572:w=56:h=56`) projected `object-cover` onto a `min(dpr, 2)` HiDPI `<canvas>` (`imageSmoothingQuality = "high"`), scrubbed across `0.0 -> 0.84` beneath a subtle top header scrim (`h-28 bg-gradient-to-b from-black/45 to-transparent`, `z-[5]`).
   - **Layer 2 — Unblurred Basalt Wall Hero (`z-20`)**: Opens directly on Frame `0` with no blur or veil. Desktop places `.hero-wall-copy` (`Form. / Craft. / Motion.` + `44px` circular arrow CTA) inside `projectedRect` at `left-[9%] top-[34%]`; mobile places it at `left-6 top-[32%]`. Wall-stick scroll physics pan `.hero-wall-copy` leftward (`xPercent: -120, opacity: 0`, `0.0 -> 0.22`) while the bottom-right hairline `SCROLL` cue fades (`0.0 -> 0.06`).
   - **Layer 3 — 3 Brushed-Aluminum Floating Shelves (`z-10`, `progress >= 0.82`)**: Desktop (`>= 768px`) seats `KA-01`–`KA-12` (`width: 11.5%`, `height: 11.4%`, `-translate-x-1/2 -translate-y-full`) flush onto `ALUMINUM_SHELVES` (`27.0%`, `46.4%`, `66.9%`) across `SHELF_COLUMNS` (`26.0%`, `42.0%`, `58.0%`, `74.0%`) with row perspective scales (`0.96`, `1.0`, `1.02`), inward left-column mirroring (`colIdx === 0`, `-scale-x-100`), and staggered entrance (`0.78 -> 0.94`). Mobile (`< 768px`) renders a centered `78vw` horizontal `snap-x snap-mandatory` rail (`top-[46%]`) with `32px` prev/next controls and `01 / 12` index pill. A fixed bottom-center `FULL ARCHIVE (16)` frosted pill anchors at `bottom-7`.
2. **Editorial Archive (`/archive`)**:
   - Shares fixed `TopNav` over a top fade gradient (`h-24 bg-gradient-to-b from-[#0c0c0c] via-[#0c0c0c]/80 to-transparent`).
   - `max-w-[1440px]` editorial header (`BACK TO SHOWROOM`, `Season 26 Archive.`, `ALL`, `COLLECTOR`, `ATELIER LOWS`, `TAILORED FOOTWEAR` animated filter pills with `layoutId="archive-filter-pill"`) above a borderless lookbook grid (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`, `gap-x-10 gap-y-16`) across all 16 silhouettes (`KA-01`–`KA-16`).
3. **Inspection Stage (`z-50`)**:
   - Shared full-viewport overlay (`bg-black/75 backdrop-blur-2xl`) without a modal card box. A `max-w-7xl` top bar (`code / category / edition` + `40px` close button) crowns a 12-column two-zone stage (`lg:col-span-7` vertical-float pedestal left + `lg:col-span-5` floating specs and reservation HUD right). Lenis pauses when either the directory drawer or Inspection Stage opens and resumes on `Esc` or close.

Under `prefers-reduced-motion: reduce`, the Basalt Wall Hero hides immediately, the `<canvas>` jumps to frame 240 (`TOTAL_FRAMES - 1`), the 12 aluminum shelf slots unlock on load, and Motion transitions collapse to `0.01s` with vertical float and glow breathing disabled.

## Elevation & Depth

Kinetic Atelier achieves physical museum realism without enclosed card borders through `0px` bottom alignment, subtle microcement tonal grading, tight ambient occlusion lines, metallic aluminum reflections, and directional drop shadows.

On the resting desktop Wall Rack, silhouettes sit flush (`0px` bottom padding, `-translate-y-full`) on the 3 brushed-aluminum ledges with museum lighting (`brightness-[0.95] contrast-[0.96] sepia-[0.08]`), directional microcement wall shadows (`drop-shadow-[6px_10px_10px_rgba(0,0,0,0.45)]`), a tight outsole ambient occlusion line (`h-[4px] w-[72%] -bottom-[1px] bg-black/90 blur-[1.5px]`), and a masked `scaleY(-1)` metallic sheen reflection (`opacity-[0.16]`, `blur-[2px]`, masked from `rgba(0,0,0,0.95)` to `transparent`). Hovering elevates the shoe (`y: -10, scale: rowScale * 1.07`), restores neutral studio clarity (`brightness-100 contrast-100 sepia-0`), shifts the wall shadow (`drop-shadow-[0_14px_18px_rgba(0,0,0,0.55)]`), narrows the AO contact line (`scaleX: 0.8, opacity: 0.35`), softens the reflection (`opacity: 0.05`), reveals the `-bottom-8` hairline price tag (`bg-[#0c0c0c]/82`), and dims sibling slots (`opacity: 0.6`). Inside the Inspection Stage, cutouts float in pure vertical suspension (`y: [-6, 6, -6]`, `4.5s`, `rotate: 0`) above an inverse-phase plinth shadow (`scaleX: [0.92, 1.04, 0.92]`, `opacity: [0.45, 0.72, 0.45]`) and breathing tonal radial glow (`opacity: [0.72, 1, 0.72]`).

### Shadow Vocabulary
- **Archive Floating CTA Shadow** (`box-shadow: 0 14px 34px rgba(0, 0, 0, 0.65)`): Grounds the fixed bottom-center `FULL ARCHIVE (16)` pill above the showroom floor.
- **Basalt Wall Typography Shadow** (`filter: drop-shadow(0 2px 18px rgba(0, 0, 0, 0.45))` / `0.55` mobile): Preserves crisp legibility of light `Form. / Craft. / Motion.` type directly on dark veined basalt without a scrim box.
- **Wall Rack Directional Shadow** (`filter: drop-shadow(6px 10px 10px rgba(0, 0, 0, 0.45))`): Projects directional microcement wall depth at rest, shifting to `drop-shadow(0 14px 18px rgba(0, 0, 0, 0.55))` on hover lift.
- **Archive Cutout Shadow** (`filter: drop-shadow(0 18px 24px rgba(0, 0, 0, 0.8))`): Separates floating `/archive` cutouts above their `bg-black/90 blur-[3px]` shelf contact lines.
- **Inspection Stage Cutout Shadow** (`filter: drop-shadow(0 30px 42px rgba(0, 0, 0, 0.85))`): Anchors the weightlessly floating shoe above its breathing tonal plinth shadow.
- **Top Header Scrim** (`linear-gradient(to bottom, rgba(0, 0, 0, 0.45), transparent)`): Subtle `h-28` upper fade keeping `TopNav` legible across both outdoor basalt and interior microcement frames.

### Named Rules
**The Museum Shelf Grounding Rule.** Every desktop Wall Rack silhouette must sit at `0px` bottom padding (`object-bottom -translate-y-full`) on the aluminum ledge with `brightness-[0.95] contrast-[0.96] sepia-[0.08]`, a tight `bg-black/90` outsole AO contact line, directional back-wall shadow, and a `scaleY(-1)` metallic sheen reflection masked via `rgba(0,0,0,0.95)`.

**The Borderless Stage Rule.** Footwear cutouts across the Wall Rack, `/archive` grid, and Inspection Stage never sit inside opaque card rectangles; separation comes strictly from AO contact lines, `drop-shadow`, radial tonal light, and a single `1px` bottom hairline footer in `/archive`.

**The Sibling Attenuation Rule.** Hovering one silhouette on the Wall Rack never introduces a card border or box shadow; instead, the focused shoe lifts (`y: -10, scale: rowScale * 1.07, zIndex: 30`) with a `-bottom-8` hairline price tag while sibling slots dim to `0.6` opacity.

## Shapes

Kinetic Atelier pairs razor-sharp architectural lines and unboxed gallery planes with tactile circular and pill-shaped floating controls:

- **Full Pills & Circular Controls (`9999px`)**: Basalt hero arrow CTA (`44px`), `TopNav` two-line index trigger (`40px`) and `RETURN TO ENTRANCE` pill, slide-over drawer close button (`36px`), `FULL ARCHIVE (16)` pill, shelf hover price tags, mobile `32px` rail chevrons and `01 / 12` pill, `/archive` filter tabs, `40px` stage close button, colorway swatch chips, AO contact ellipses, and custom scrollbar thumb.
- **Primary Stage Capsule (`12px`)**: Full-width `RESERVE SILHOUETTE` CTA (`rounded-xl`) inside the Inspection Stage HUD.
- **Compact Technical Controls (`8px`)**: EU size selector grid buttons (`py-2.5`), `MODIFY SELECTION`, and `RETURN TO SHELF` / `RETURN TO ARCHIVE` confirmation buttons.
- **Architectural Hairlines (`1px`)**: Slide-over directory drawer left border (`0.14`) and inner header/footer rules (`0.12`), vertical `SCROLL` line (`1px x 28px`), `/archive` header bottom rule (`0.12`), `/archive` item footer dividers (`0.12 -> 0.40`), and Inspection Stage spec matrix (`border-y` at `0.14`).

## Components

### Buttons
- **Shape:** Basalt wall circular arrow (`44px`, `9999px`); full-width `RESERVE SILHOUETTE` CTA (`12px`); confirmation actions (`8px`); floating navigation & archive pills (`9999px`); `TopNav` index trigger & Stage close (`40px`, `9999px`).
- **Hero Circular Arrow (`Enter showroom`):** `44px` hairline ring (`border-white/30 bg-black/15 backdrop-blur-sm`) below `Form. / Craft. / Motion.` inverting cleanly to `#f5f3ef` fill and `#0c0c0c` arrow on hover while nudging the arrow `+2px`.
- **Primary (`RESERVE SILHOUETTE` / `RETURN TO SHELF`):** Warm Stone-Bone fill (`#f5f3ef`) with Matte Obsidian ink (`#0c0c0c`), Space Grotesk `600`, uppercase tracking (`0.14em`–`0.18em`), shifting `hover:opacity-90` / `0.92` (`RESERVE SILHOUETTE` advances trailing `ArrowRight` `+4px`).
- **Hover / Focus:** Frosted `FULL ARCHIVE (16)` pill and `40px` stage close button invert from translucent `#0c0c0c` + `#f5f3ef` to `#f5f3ef` fill + `#0c0c0c` ink on hover; interactive buttons carry a `2px` `#f5f3ef` `focus-visible` outline (`2px`–`6px` offset).
- **Secondary (`MODIFY SELECTION` / `RETURN TO ENTRANCE`):** Transparent or `#0c0c0c/55` frosted surface framed by `1px` `#f5f3ef` hairline (`0.22`–`0.25` opacity), brightening to `0.55`–`0.60` border on hover.

### Chips
- **Style:** Archive filter tabs (`9999px`, `6px 14px` padding, `11px` Space Grotesk `0.18em` `tabular-nums`) animate selection via shared `layoutId="archive-filter-pill"`; colorway chips (`9999px`, `6px 14px` padding, `12px` Plus Jakarta Sans) pair a `10px` swatch dot (`border-[#f5f3ef]/30`) with colorway name; EU size chips (`8px`, `10px 0` padding, `12px` Space Grotesk `500` `tabular-nums`) fill a 7-column grid (`grid-cols-7 gap-2`).
- **State:** Unselected colorway chips carry `rgba(245, 243, 239, 0.20)` borders (`0.72` text); active colorway chips shift to `#f5f3ef` border and `rgba(245, 243, 239, 0.14)` fill. Unselected EU sizes use `rgba(12, 12, 12, 0.45)` with `0.18` border; active EU sizes invert to `#f5f3ef` fill and `#0c0c0c` text.

### Cards / Containers
- **Brushed-Aluminum Wall Rack Slot (`/`):** Zero card background; `12.6% x 12.5%` shelf-projected cutout (`0px` bottom padding) with museum lighting filter, tight `bg-black/90` outsole AO line, `scaleY(-1)` metallic sheen reflection (`rgba(0,0,0,0.95)` mask), directional wall shadow, and `-bottom-8` hairline hover tag (`bg-[#0c0c0c]/82`).
- **Borderless Gallery Item (`/archive`):** Zero background box or perimeter border; combines an `h-60` floating cutout stage (`pb-4`, radial glow `opacity-20 -> 0.75`, `bg-black/90 blur-[3px]` contact line `w-44 -> w-36`) above a `1px` hairline footer (`border-[#f5f3ef]/12 -> 0.40`).
- **Inspection Stage HUD:** Open two-column grid (`7` vertical-float pedestal / `5` specs & reservation) directly on the `bg-black/75 backdrop-blur-2xl` full-screen veil, with `border-b` hairline confirmation HUD (`pb-5`).

### Navigation
- **Shared `TopNav` (`/` & `/archive`):** Fixed `max-w-[1440px]` bar isolated outside GSAP's pin wrapper: `KA` chevron SVG left, centered `SHOWROOM / ARCHIVE / ATELIER / RESERVE` micro-links, contextual `RETURN TO ENTRANCE` pill (`progress >= 0.82`), and `40px` two-line architectural index button opening the `#0e0e0e/96` slide-over directory drawer (`max-w-md`, pausing Lenis while open).
- **Showroom Archive Pill (`/`):** Fixed bottom-center `FULL ARCHIVE (16)` frosted pill (`bg-[#0c0c0c]/75 backdrop-blur-xl`) surfacing when `isRackReady` is true.

### Signature Components
- **Unblurred Basalt Wall Hero:** Direct Frame `0` facade photography paired with wall-anchored `Plus Jakarta Sans` weight-`300` `Form. / Craft. / Motion.` display type, `44px` circular hairline arrow button, and `SCROLL` cue panning cleanly leftward (`0.0 -> 0.22`).
- **240-Frame Native `24fps` WebP Canvas Scrubber:** `object-cover` HiDPI `<canvas>` (`min(dpr, 2)`, `delogo=x=1132:y=572:w=56:h=56`) preloading Frame `0` + keyframes every `12` frames + Frame `239`, scrubbing across `0.0 -> 0.84`.
- **3 Brushed-Aluminum Floating Shelves (`4×3`):** Pixel-measured `SHELF_COLUMNS` (`26.0%`, `42.0%`, `58.0%`, `74.0%`) × `ALUMINUM_SHELVES` (`27.0%`, `46.4%`, `66.9%`) projection with `0px` bottom padding, inward left-column mirroring (`-scale-x-100`), row perspective scaling (`0.96`, `1.0`, `1.02`), museum lighting, outsole AO lines, and masked metallic reflections.
- **Weightless Vertical-Float Inspection Stage:** Pure `y: [-6, 6, -6]` (`4.5s`, `rotate: 0`) suspension over breathing tonal radial light and inverse-phase plinth shadow inside `bg-black/75 backdrop-blur-2xl`.

## Do's and Don'ts

### Do:
- **Do** open `/` directly onto razor-sharp Frame `0` of the dark veined basalt facade (`Form. / Craft. / Motion.`) with zero fullscreen frost veil, blur blocker, or grid overlay.
- **Do** keep `TopNav` (`KA` monogram, `SHOWROOM / ARCHIVE / ATELIER / RESERVE`, `RETURN TO ENTRANCE`, two-line index button & slide-over drawer) mounted outside GSAP's `.pin-spacer` wrapper and share it identically across `/` and `/archive`.
- **Do** seat all 12 Wall Rack silhouettes flush on the 3 brushed-aluminum shelves (`0px` bottom padding, `brightness-[0.95] contrast-[0.96] sepia-[0.08]`, `bg-black/90` outsole AO line, `scaleY(-1)` metallic sheen reflection masked via `rgba(0,0,0,0.95)`, and directional wall shadows).
- **Do** keep `Plus Jakarta Sans` weight `300` (`font-light`) for primary display headlines (`Form. / Craft. / Motion.`, `Season 26 Archive.`) and `tabular-nums` on every code, price, mobile counter (`01 / 12`), filter count, EU size, mass figure, and allocation ID.
- **Do** pause Lenis whenever the slide-over directory drawer or `InspectionStage` is open, keep `InspectionStage` strictly vertical (`rotate: 0`), and honor `prefers-reduced-motion: reduce` by jumping `<canvas>` to frame 240 and unlocking the rack immediately.

### Don't:
- **Don't** reintroduce V3 frosted hero veils, `6x4` threshold grids, `3x4` glass-cubby coordinates, `#ffe4b5` LED rim gradients, or saturated neon colorway accents.
- **Don't** enclose Wall Rack silhouettes, `/archive` lookbook items, or the Inspection Stage inside bordered rectangular modal or card boxes.
- **Don't** mount fixed headers or `AnimatePresence` slide-over drawers inside GSAP's pinned trigger container where `.pin-spacer` transforms break fixed positioning.
- **Don't** add mouse-tilt parallax or Y-axis rotation to the Inspection Stage footwear cutout; keep `rotate: 0` pure weightless vertical float.
- **Don't** use generic retail terms (`product`, `variant`, `card`, `modal`, `checkout`) in UI copy; use `Silhouette`, `Colorway`, `Rack Slot` / `Wall Rack`, `Inspection Stage`, and `Reservation`.
