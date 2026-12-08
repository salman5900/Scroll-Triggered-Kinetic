# Canvas WebP Frame Scrubber & Build-Time Watermark Removal

**Status:** accepted

We extract the 10.03-second `1280×720` H.264 architectural boutique transition video (`video_1.mp4`) into `240` native `24fps` near-lossless WebP frames (`public/frames/frame_0001.webp`–`frame_0240.webp`, `-q:v 95`) with build-time `ffmpeg` `delogo` watermark removal (`delogo=x=1132:y=572:w=56:h=56`), rendering onto a `min(devicePixelRatio, 2)` HiDPI `<canvas>` (`imageSmoothingQuality = "high"`) scrubbed by GSAP `ScrollTrigger` inside an isolated wrapper container.

## Considered Options

- **Direct `<video>` `currentTime` scrubbing + zoom-crop (`scale-[1.06]`):** Rejected because H.264 inter-frame keyframe seeking stutters during bi-directional scrolling, and zoom-cropping distorts edge framing and shifts shelf geometry.
- **Unisolated GSAP `pin: true` sibling to Fragment overlays:** Rejected because GSAP reparents the pinned `<section>` into `.pin-spacer`, causing React `AnimatePresence` drawers positioned before the section in a Fragment to throw `NotFoundError` (`insertBefore`) on open.

## Consequences

- `public/frames/` stores `240` native `24fps` `-q:v 95` WebP frames preloaded progressively (`Frame 0` + keyframes prioritized) with nearest-loaded-frame fallback.
- Encapsulating the pinned `<section ref={containerRef}>` inside `<div className="relative w-full">` keeps GSAP `.pin-spacer` DOM mutations isolated from `<TopNav />` and `<InspectionStage />`.
- Replacing the entrance sequence later requires only re-running the extraction + `delogo` pipeline and updating shelf anchor coordinates.
