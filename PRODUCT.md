# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (App Router), TypeScript, Tailwind CSS, GSAP (`gsap` + `@gsap/react` with `ScrollTrigger` and `useGSAP`), Lenis (`lenis/react`), Motion (`motion/react`), and `lucide-react`. Fonts via `next/font/google` (`Plus Jakarta Sans` + `Space Grotesk`, including weight `300`).

## Users

Design-conscious footwear collectors, editorial visitors, and prospective luxury clients exploring a flagship seasonal release and editorial catalog on desktop and mobile web.

## Product Purpose

Deliver a two-route flagship luxury footwear experience (`/` and `/archive`) for **KINETIC ATELIER // SEASON 26**:
1. **Home Showroom (`/`):** Opens directly onto razor-sharp Frame `0` of the architectural boutique facade—no frosted veil or preloader blur—pairing the shared minimal `TopNav` (`KA` geometric monogram, micro-nav `SHOWROOM / ARCHIVE / ATELIER / RESERVE`, slide-over index drawer) and left veined basalt **Wall Copy** (`"Form. Craft. Motion."` + circular arrow button) with wall-stick pan physics (`0.0 -> 0.22`), scrubbing natively at `24fps` (`0.0 -> 0.84`) across `240` WebP frames into three wide brushed-aluminum gallery shelves (`KA-01`–`KA-12`) with zero-padding outsole alignment, tight ambient occlusion contact lines, subtle metallic reflections, hover elevation with sibling dim, and direct entry to `/archive`.
2. **Editorial Archive (`/archive`):** Presents all 16 Season 26 **Silhouettes** (`KA-01`–`KA-16`) filterable by `ALL`, `COLLECTOR`, `ATELIER LOWS`, and `TAILORED FOOTWEAR`, sharing `TopNav`, light editorial typography, the full-screen frosted **Inspection Stage**, and the simulated **Reservation** flow.

## Positioning

Instead of generic e-commerce tiles or synthetic card grids, Kinetic Atelier stages a filmed basalt-and-concrete boutique approach that transitions seamlessly into a minimalist gallery wall of 3 wide brushed-aluminum shelves populated by muted, tonal museum footwear **Silhouettes** (`#0c0c0c`, `#f5f3ef`, espresso, travertine, dune suede) inspected in weightless vertical suspension.

## Operating Context

Self-contained luxury web experience on a deep matte obsidian canvas (`#0c0c0c`) with warm bone-stone ink (`#f5f3ef`). Progressive `24fps` WebP frame preloading begins immediately (`Frame 0` + keyframe chunks first, remaining frames streaming asynchronously with nearest-frame fallback). Opening the slide-over directory drawer or the **Inspection Stage** pauses Lenis (`lenis.stop()`) and resumes cleanly on `Esc` or close. Issuing a **Reservation** generates a simulated in-browser allocation code with no backend, authentication, or real payment processing.

## Capabilities and Constraints

- Native `24fps` (`240` frames) `1280×720` high-quality WebP entrance frames (`-q:v 95`) extracted from `video_1.mp4` (`10.03s`) with build-time `ffmpeg` `delogo` watermark removal (`delogo=x=1132:y=572:w=56:h=56`) and rendered on a `Math.min(devicePixelRatio, 2)` HiDPI `<canvas>` with `imageSmoothingQuality = "high"`.
- Desktop (`>= 768px`) gallery **Wall Rack** placing `KA-01`–`KA-12` (4 per shelf across 3 wide brushed-aluminum floating shelves, `w-[11.5%]`) at column centers `26.0%`, `42.0%`, `58.0%`, `74.0%` onto the top horizontal shelf planes `27.0%`, `46.4%`, `66.9%`, with `0px` outsole padding, 3-layer grounding (`bg-black/95 blur-[1px]` contact line + `bg-black/45 blur-[4px]` horizontal shelf cast shadow + `drop-shadow-[5px_8px_8px_rgba(0,0,0,0.4)]`), subtle metallic shelf reflection (`scaleY(-1)` `opacity-[0.12]`), and museum lighting (`brightness-[0.95] contrast-[0.97] sepia-[0.06]`); left-column pairs (`colIdx === 0`) mirror inward toward the center aisle (`-scale-x-100`).
- Mobile (`< 768px`) adapts cleanly to a centered horizontal snap shelf rail across `KA-01`–`KA-12` (hidden until `progress >= 0.80`) with prev/next controls and `FULL ARCHIVE (16)` CTA.
- `KA-13`–`KA-16` remain exclusive to `/archive` (`16` total **Silhouettes** with `0px`-bottom transparent PNG cutouts in `public/shoes/`).
- Shared full-screen frosted **Inspection Stage** (`bg-black/75 backdrop-blur-2xl`) using pure weightless vertical float (`y: [-6, 6, -6]`, `duration: 4.5`, `rotate: 0`), breathable colorway radial glow, **Colorway** & EU size pills (`39`–`45`), and `"RESERVE SILHOUETTE"` allocation confirmation.
- No backend API, real inventory database, user accounts, or real payment processing.

## Brand Commitments

- Brand name: `KINETIC ATELIER`
- Monogram mark: Geometric `KA` chevron emblem in `TopNav`
- Hero statement: `Form. / Craft. / Motion.`
- Archive heading: `Season 26 Archive.`
- Pinned palette: `#0c0c0c` matte obsidian ground, `#f5f3ef` warm off-white ink
- Pinned typography: `Plus Jakarta Sans` + `Space Grotesk` (`font-light` display scale with tracked uppercase metadata)

## Evidence on Hand

- Confirmed V4 architectural direction, `GLOSSARY.md`, `DESIGN.md`, and `docs/adr/0001-canvas-webp-frame-scrubber.md`.
- Local `delogo`-processed `24fps` `-q:v 95` WebP sequence (`public/frames/frame_0001.webp`–`frame_0240.webp`) and luxury tonal-graded `0px`-baseline studio cutouts (`ka-01.png`–`ka-16.png`) in `public/shoes/`; all pricing, edition numbers, and allocation codes are synthetic showroom demonstration data.

## Product Principles

1. **Unveiled Architectural Entrance:** Load Frame `0` razor-sharp with no artificial scrim or frosted blocker, anchoring light editorial typography directly onto the physical dark basalt facade wall.
2. **Museum Shelf Grounding:** Seat all 12 gallery **Silhouettes** flush on the 3 brushed-aluminum shelves with zero outsole gap, tight sole occlusion, metallic reflection, and tonal patina matching the microcement lighting.
3. **Motion Discipline:** Synchronize Lenis and GSAP `ScrollTrigger` on one ticker inside an isolated DOM wrapper (preventing GSAP `.pin-spacer` collisions with `AnimatePresence` drawers), keep the **Inspection Stage** strictly vertical (`rotate: 0`), pause scroll when drawers or inspection open, and honor `prefers-reduced-motion`.
4. **Shared Editorial Continuity:** Share `TopNav`, light display typography, palette tokens, and the **Inspection Stage** seamlessly between `/` and `/archive`.
