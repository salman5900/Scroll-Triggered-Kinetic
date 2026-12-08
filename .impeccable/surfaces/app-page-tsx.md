---
version: 2
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: ["components/TopNav.tsx", "components/CinematicShowroom.tsx", "components/InspectionStage.tsx", "components/ArchiveCatalog.tsx"]
---

# Surface Brief: Flagship Showroom (`/`)

- **Scope:** `app/page.tsx`, `components/TopNav.tsx`, `components/CinematicShowroom.tsx`, `components/InspectionStage.tsx`, `components/ArchiveCatalog.tsx`, `data/shoes.ts`
- **Mode:** Experience (with Persuade conversion inside the Inspection Stage)
- **Audience & Job:** Design-conscious footwear collectors and editorial visitors arriving at the basalt architectural threshold, scrubbing through the storefront glass entrance into three wide brushed-aluminum shelves (`KA-01`–`KA-12`), inspecting any Silhouette in weightless vertical float, or entering the 16-silhouette Archive.
- **Unresolved Decisions:** None — V4 complete redesign implemented and browser-verified.

## Direction contract

- **THESIS:** Frame `0` opens completely unblurred and free of dark overlays; light gallery typography anchors physically onto the left veined basalt stone wall and pans leftward out of frame as `24fps` high-DPI `<canvas>` scrubbing carries the visitor into a warm microcement room displaying 12 tonal footwear Silhouettes across three wide brushed-aluminum floating shelves.
- **OWN-WORLD:** Deep obsidian architectural ground (`#0c0c0c`), warm alabaster bone ink (`#f5f3ef`), brushed-aluminum metallic sheen reflections (`scaleY(-1)` `opacity-[0.16]` `blur-[2px]`), museum lighting (`brightness-[0.95] contrast-[0.96] sepia-[0.08]`), tight outsole ambient occlusion lines (`bg-black/90 blur-[1.5px]`), `Plus Jakarta Sans` weight-300 editorial display headlines, and tracked `Space Grotesk` gallery micro-headers.
- **STORY:** Visitor arrives on razor-sharp Frame `0` with `TopNav` (`KA` monogram + `SHOWROOM / ARCHIVE / ATELIER / RESERVE` + two-line index trigger) and basalt-wall `Form. / Craft. / Motion.` + hairline circular arrow button (`xPercent: -120` over `0.0 -> 0.22`) plus bottom-right `SCROLL` indicator (`0.0 -> 0.06`). Scrolling scrubs all `240` frames (`0.0 -> 0.84`) into the brushed-aluminum Wall Rack (`progress >= 0.80`, reveal `0.78 -> 0.94`), where hovering lifts each shoe (`y: -10, scale: 1.07`), dims siblings (`opacity-60`), and reveals below-shelf `KA-XX // $XXX` hairline tags; clicking opens the `bg-black/75 backdrop-blur-2xl` Inspection Stage with weightless vertical float (`y: [-6, 6, -6]`, `rotate: 0`) and `"RESERVE SILHOUETTE"`, or `"FULL ARCHIVE (16)"` routes to `/archive`.
- **FIRST VIEWPORT:** Full-viewport (`100dvh`) unblurred architectural facade photograph (Frame `0`) framed by shared `TopNav` above, three-line `Form. / Craft. / Motion.` (`clamp(2.8rem,5.2vw,5rem)`, `font-light`) + 44px circular hairline arrow over the left basalt facade wall, and minimal bottom-right hairline `SCROLL` cue.
- **FORM:** `seed: none (pinned)` — pinned around `video_1.mp4` (`240` native `24fps` WebP frames, `delogo=x=1132:y=572:w=56:h=56`, `await img.decode()`, `scrub: true`), wall-anchored `Form. Craft. Motion.`, 3 brushed-aluminum shelf top planes at `27.0% / 46.4% / 66.9%` (`26.0% / 42.0% / 58.0% / 74.0%`, `w-[11.5%]`), `0px` outsole padding, mirrored left column (`colIdx === 0`), shared minimal `TopNav`, and wobble-free vertical `InspectionStage`.
- **FINISH:** Every shipping asset (`public/shoes/ka-01.png`–`ka-16.png`) carries embedded metadata, `DESIGN.md` and `.impeccable/design.json` match V4, and Finish Reviewer verifies desktop/mobile captures with `disposition: ship`.
