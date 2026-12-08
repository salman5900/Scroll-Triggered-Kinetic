"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLenis } from "lenis/react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  GARMENT_SILHOUETTES,
  RACK_SILHOUETTES,
  SILHOUETTES,
  type Silhouette,
} from "@/data/shoes";
import InspectionStage from "@/components/InspectionStage";
import TopNav from "@/components/TopNav";
import { withBasePath } from "@/lib/paths";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const TOTAL_FRAMES = 130;
const VIDEO_WIDTH = 1280;
const VIDEO_HEIGHT = 720;

// Exact pixel-measured 4 shoes x 3 brushed-aluminum top depth planes inside video_1.mp4 final frame
const SHELF_COLUMNS = [26.0, 42.0, 58.0, 74.0] as const;
const ALUMINUM_SHELVES = [27.0, 46.4, 66.9] as const;
const GARMENT_COLUMNS = [26.5, 42.2, 57.8, 73.5] as const;

const ALUMINUM_SLOTS = ALUMINUM_SHELVES.flatMap((shelfTopPct, rowIdx) =>
  SHELF_COLUMNS.map((leftPct, colIdx) => ({
    leftPct,
    shelfTopPct,
    mirrorInward: colIdx === 0, // Left column faces right toward center aisle
    rowScale: rowIdx === 0 ? 0.96 : rowIdx === 1 ? 1.0 : 1.02,
  }))
);

interface ProjectedRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

function getFrameUrl(index: number): string {
  const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, index));
  return withBasePath(
    `/frames/frame_${String(clamped + 1).padStart(4, "0")}.webp`
  );
}

export default function CinematicShowroom() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    Array.from({ length: TOTAL_FRAMES }, () => null)
  );
  const currentFrameRef = useRef<number>(0);
  const scrollScrubObj = useRef<{ index: number }>({ index: 0 });
  const rackReadyRef = useRef(false);
  const heroInteractiveRef = useRef(true);
  const stRef = useRef<ScrollTrigger | null>(null);

  const [isRackReady, setIsRackReady] = useState(false);
  const [isHeroInteractive, setIsHeroInteractive] = useState(true);
  const [showroomMode, setShowroomMode] = useState<"footwear" | "garments">(
    "footwear"
  );
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedSilhouette, setSelectedSilhouette] =
    useState<Silhouette | null>(null);
  const [activeMobileIndex, setActiveMobileIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [canHover, setCanHover] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);
  const [projectedRect, setProjectedRect] = useState<ProjectedRect>({
    left: 0,
    top: 0,
    width: VIDEO_WIDTH,
    height: VIDEO_HEIGHT,
  });

  const lenis = useLenis();

  // Draw target frame onto high-DPI Retina canvas using object-cover projection
  const drawFrame = useCallback((targetIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, targetIndex));
    currentFrameRef.current = clamped;

    const imgs = imagesRef.current;
    let imgToDraw = imgs[clamped];
    if (!imgToDraw || !imgToDraw.complete || imgToDraw.naturalWidth === 0) {
      imgToDraw = null;
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const before = clamped - offset;
        const after = clamped + offset;
        if (
          before >= 0 &&
          imgs[before]?.complete &&
          imgs[before]!.naturalWidth > 0
        ) {
          imgToDraw = imgs[before];
          break;
        }
        if (
          after < TOTAL_FRAMES &&
          imgs[after]?.complete &&
          imgs[after]!.naturalWidth > 0
        ) {
          imgToDraw = imgs[after];
          break;
        }
      }
    }

    if (!imgToDraw) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cw = canvas.width / dpr;
    const ch = canvas.height / dpr;
    if (cw <= 0 || ch <= 0) return;

    const scale = Math.max(cw / VIDEO_WIDTH, ch / VIDEO_HEIGHT);
    const drawW = VIDEO_WIDTH * scale;
    const drawH = VIDEO_HEIGHT * scale;
    const drawX = (cw - drawW) / 2;
    const drawY = (ch - drawH) / 2;

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cw, ch);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(imgToDraw, drawX, drawY, drawW, drawH);
    ctx.restore();
  }, []);

  // Size HiDPI canvas inside a debounced ResizeObserver (never resize mid-scroll)
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let resizeTimer: ReturnType<typeof setTimeout> | null = null;

    const applySize = () => {
      const cw = container.clientWidth;
      const ch = container.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextW = Math.max(1, Math.floor(cw * dpr));
      const nextH = Math.max(1, Math.floor(ch * dpr));

      if (canvas.width !== nextW || canvas.height !== nextH) {
        canvas.width = nextW;
        canvas.height = nextH;
      }

      const scale = Math.max(cw / VIDEO_WIDTH, ch / VIDEO_HEIGHT);
      const width = VIDEO_WIDTH * scale;
      const height = VIDEO_HEIGHT * scale;
      const left = (cw - width) / 2;
      const top = (ch - height) / 2;

      setProjectedRect({ left, top, width, height });
      drawFrame(currentFrameRef.current);
    };

    const scheduleResize = () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(applySize, 120);
    };

    applySize();
    const ro = new ResizeObserver(scheduleResize);
    ro.observe(container);

    return () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      ro.disconnect();
    };
  }, [drawFrame]);

  // Progressive 24fps WebP preloading & eager img.decode() (zero mid-scroll decode stalls)
  useEffect(() => {
    let cancelled = false;

    const prioritySet = new Set<number>([0, TOTAL_FRAMES - 1]);
    for (let i = 0; i < TOTAL_FRAMES; i += 10) {
      prioritySet.add(i);
    }

    const queue: number[] = [
      ...Array.from(prioritySet),
      ...Array.from({ length: TOTAL_FRAMES }, (_, i) => i).filter(
        (i) => !prioritySet.has(i)
      ),
    ];

    const loadSingle = (idx: number) =>
      new Promise<void>((resolve) => {
        if (cancelled) {
          resolve();
          return;
        }
        const img = new window.Image();
        img.decoding = "async";
        img.src = getFrameUrl(idx);
        const finalize = async () => {
          try {
            if (typeof img.decode === "function") {
              await img.decode();
            }
          } catch {
            // Decode errors fallback safely to naturalWidth guard in drawFrame
          }
          if (!cancelled) {
            imagesRef.current[idx] = img;
            if (idx === currentFrameRef.current || idx === 0) {
              drawFrame(currentFrameRef.current);
            }
          }
          resolve();
        };
        img.onload = () => {
          void finalize();
        };
        img.onerror = () => resolve();
      });

    loadSingle(0).then(() => {
      if (cancelled) return;
      let cursor = 1;
      const concurrency = 16;

      const worker = async () => {
        while (!cancelled && cursor < queue.length) {
          const nextIdx = queue[cursor++];
          await loadSingle(nextIdx);
        }
      };

      void Promise.all(Array.from({ length: concurrency }, () => worker()));
    });

    return () => {
      cancelled = true;
    };
  }, [drawFrame]);

  // Detect reduced motion, fine-pointer hover capability, and active viewport breakpoint
  useEffect(() => {
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const hoverMq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const desktopMq = window.matchMedia("(min-width: 768px)");

    const syncPreferences = () => {
      setReducedMotion(motionMq.matches);
      setCanHover(hoverMq.matches);
      setIsDesktop(desktopMq.matches);
      if (motionMq.matches) {
        rackReadyRef.current = true;
        heroInteractiveRef.current = false;
        setIsRackReady(true);
        setIsHeroInteractive(false);
        drawFrame(TOTAL_FRAMES - 1);
      }
    };

    syncPreferences();
    motionMq.addEventListener("change", syncPreferences);
    hoverMq.addEventListener("change", syncPreferences);
    desktopMq.addEventListener("change", syncPreferences);

    return () => {
      motionMq.removeEventListener("change", syncPreferences);
      hoverMq.removeEventListener("change", syncPreferences);
      desktopMq.removeEventListener("change", syncPreferences);
    };
  }, [drawFrame]);

  // GSAP ScrollTrigger choreography: single-smoothed Lenis + scrub:true 1:1 follow (zero rubber-band stall)
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const handleThresholdCrossings = (progress: number) => {
          const isOpen = progress >= 0.82;
          if (isOpen !== rackReadyRef.current) {
            rackReadyRef.current = isOpen;
            setIsRackReady(isOpen);
            if (!isOpen) setHoveredId(null);
          }

          const heroActive = progress <= 0.14;
          if (heroActive !== heroInteractiveRef.current) {
            heroInteractiveRef.current = heroActive;
            setIsHeroInteractive(heroActive);
          }
        };

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "+=3200",
            pin: true,
            scrub: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => handleThresholdCrossings(self.progress),
            onRefresh: (self) => handleThresholdCrossings(self.progress),
          },
        });

        stRef.current = tl.scrollTrigger ?? null;

        // 1. Wall-Stick Scroll Physics: headline + arrow travel horizontally leftward with basalt wall
        tl.to(
          ".hero-wall-copy",
          {
            xPercent: -120,
            opacity: 0,
            duration: 0.22,
            ease: "power1.inOut",
          },
          0
        );

        // 2. Bottom-right scroll cue fades out immediately once scrolling begins
        tl.to(
          ".hero-scroll-cue",
          {
            opacity: 0,
            y: -8,
            duration: 0.06,
            ease: "power1.out",
          },
          0
        );

        // 3. Video Scrub (0.0 -> 0.84) across all 240 native 24fps WebP frames
        tl.to(
          scrollScrubObj.current,
          {
            index: TOTAL_FRAMES - 1,
            duration: 0.84,
            ease: "none",
            onUpdate: () => {
              drawFrame(Math.round(scrollScrubObj.current.index));
            },
          },
          0
        );

        // 4. Settle 12 luxury silhouettes onto the 3 brushed-aluminum shelves (0.78 -> 0.94)
        tl.from(
          ".aluminum-rack-shoe",
          {
            y: 12,
            opacity: 0,
            stagger: 0.006,
            duration: 0.09,
            ease: "power2.out",
          },
          0.78
        );
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set([".hero-wall-copy", ".hero-scroll-cue"], { autoAlpha: 0 });
        gsap.set(".aluminum-rack-shoe", { y: 0, opacity: 1 });
        scrollScrubObj.current.index = TOTAL_FRAMES - 1;
        drawFrame(TOTAL_FRAMES - 1);
        rackReadyRef.current = true;
        heroInteractiveRef.current = false;
        setIsRackReady(true);
        setIsHeroInteractive(false);
      });
    },
    { scope: containerRef }
  );

  const handleOpenSilhouette = useCallback(
    (silhouette: Silhouette, triggerEl?: HTMLButtonElement | null) => {
      if (triggerEl) lastTriggerRef.current = triggerEl;
      setHoveredId(null);
      setSelectedSilhouette(silhouette);
    },
    []
  );

  const handleCloseStage = useCallback(() => {
    setSelectedSilhouette(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  const handleEnterShowroom = useCallback(() => {
    const endY = stRef.current ? stRef.current.end : 3200;
    if (lenis) {
      lenis.scrollTo(endY, { duration: 3.1 });
    } else {
      window.scrollTo({ top: endY, behavior: "smooth" });
    }
  }, [lenis]);

  const handleReturnToEntrance = useCallback(() => {
    setHoveredId(null);
    setSelectedSilhouette(null);
    if (lenis) {
      lenis.scrollTo(0, { duration: 2.0 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [lenis]);

  const mobileItems =
    showroomMode === "garments" ? GARMENT_SILHOUETTES : RACK_SILHOUETTES;

  const handleSwitchMode = useCallback((mode: "footwear" | "garments") => {
    setShowroomMode(mode);
    setHoveredId(null);
    setActiveMobileIndex(0);
    if (railRef.current) {
      railRef.current.scrollTo({ left: 0, behavior: "auto" });
    }
  }, []);

  const handleRailScroll = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const slotWidth = rail.clientWidth * 0.78;
    if (slotWidth <= 0) return;
    const nextIndex = Math.round(rail.scrollLeft / slotWidth);
    const maxLen =
      showroomMode === "garments"
        ? GARMENT_SILHOUETTES.length
        : RACK_SILHOUETTES.length;
    setActiveMobileIndex(Math.max(0, Math.min(maxLen - 1, nextIndex)));
  }, [showroomMode]);

  const scrollToMobileSlot = useCallback(
    (index: number) => {
      const rail = railRef.current;
      if (!rail) return;
      const maxLen =
        showroomMode === "garments"
          ? GARMENT_SILHOUETTES.length
          : RACK_SILHOUETTES.length;
      const clamped = Math.max(0, Math.min(maxLen - 1, index));
      const child = rail.children[clamped] as HTMLElement | undefined;
      child?.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
      setActiveMobileIndex(clamped);
    },
    [showroomMode]
  );

  return (
    <LayoutGroup>
      <TopNav
        currentRoute="home"
        showReturnToEntrance={isRackReady && !reducedMotion}
        onReturnToEntrance={handleReturnToEntrance}
        onEnterShowroom={handleEnterShowroom}
        onSelectSilhouette={(item) => handleOpenSilhouette(item, null)}
      />

      <div className="relative w-full">
        <section
          ref={containerRef}
          aria-label="Kinetic Atelier Season 26 Architectural Showroom"
          className="relative h-dvh w-full overflow-hidden bg-[#0c0c0c]"
        >
        {/* ============================================================
            LAYER 1: RAZOR-SHARP 24FPS CANVAS VIDEO SCRUBBER (z-0)
           ============================================================ */}
        <canvas
          ref={canvasRef}
          className="pointer-events-none absolute inset-0 z-0 h-full w-full will-change-transform"
          aria-hidden="true"
        />

        {/* Subtle Top Header Scrim for Micro-Navigation Legibility */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-28 bg-gradient-to-b from-black/45 to-transparent"
          aria-hidden="true"
        />

        {/* ============================================================
            LAYER 2: WALL-ANCHORED BASALT HERO TYPOGRAPHY (z-20)
           ============================================================ */}
        <div
          className={`absolute inset-0 z-20 ${
            isHeroInteractive ? "pointer-events-auto" : "pointer-events-none"
          }`}
          aria-hidden={!isHeroInteractive}
        >
          {/* Desktop Wall-Anchored Placement inside Projected Frame (x ~ 9%, y ~ 38%) */}
          <div
            className="hidden md:block absolute pointer-events-none"
            style={{
              left: `${projectedRect.left}px`,
              top: `${projectedRect.top}px`,
              width: `${projectedRect.width}px`,
              height: `${projectedRect.height}px`,
            }}
          >
            <div
              className="hero-wall-copy will-change-transform absolute left-[9%] top-[34%] pointer-events-auto"
            >
              <h1 className="font-light tracking-[-0.03em] leading-[1.08] text-[clamp(2.8rem,5.2vw,5rem)] text-[#f5f3ef] drop-shadow-[0_2px_18px_rgba(0,0,0,0.45)]">
                <span className="block">Form.</span>
                <span className="block">Craft.</span>
                <span className="block">Motion.</span>
              </h1>

              <button
                type="button"
                onClick={handleEnterShowroom}
                tabIndex={isHeroInteractive ? 0 : -1}
                aria-label="Enter showroom"
                className="group mt-7 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-black/15 text-[#f5f3ef] backdrop-blur-sm transition-all duration-300 hover:border-[#f5f3ef] hover:bg-[#f5f3ef] hover:text-[#0c0c0c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5f3ef]"
              >
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          {/* Mobile Basalt Hero Placement */}
          <div className="md:hidden hero-wall-copy will-change-transform absolute left-6 top-[32%] pointer-events-auto">
            <h1 className="font-light tracking-[-0.03em] leading-[1.08] text-[clamp(2.8rem,11vw,4rem)] text-[#f5f3ef] drop-shadow-[0_2px_18px_rgba(0,0,0,0.55)]">
              <span className="block">Form.</span>
              <span className="block">Craft.</span>
              <span className="block">Motion.</span>
            </h1>

            <button
              type="button"
              onClick={handleEnterShowroom}
              tabIndex={isHeroInteractive ? 0 : -1}
              aria-label="Enter showroom"
              className="group mt-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-black/25 text-[#f5f3ef] backdrop-blur-sm transition-all hover:bg-[#f5f3ef] hover:text-[#0c0c0c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5f3ef]"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Bottom-Right Minimal Scroll Cue */}
          <div
            className="hero-scroll-cue pointer-events-none absolute bottom-7 right-6 sm:right-10 flex flex-col items-center gap-2.5"
            aria-hidden="true"
          >
            <span className="font-display text-[11px] tracking-[0.26em] text-[#f5f3ef]/80">
              SCROLL
            </span>
            <span className="h-7 w-[1px] bg-[#f5f3ef]/45" />
          </div>
        </div>

        {/* ============================================================
            LAYER 3: 3 BRUSHED-ALUMINUM FLOATING SHELVES (z-10)
           ============================================================ */}
        <div
          className={`absolute inset-0 z-10 ${
            isRackReady ? "pointer-events-auto" : "pointer-events-none"
          }`}
          aria-hidden={!isRackReady}
        >
          {/* Desktop (>= 768px): 12 Silhouettes Seated on 3 Wide Aluminum Shelves */}
          <div
            className={`pointer-events-none hidden md:block absolute overflow-visible transition-opacity duration-500 ${
              showroomMode === "footwear" ? "opacity-100" : "opacity-0"
            }`}
            style={{
              left: `${projectedRect.left}px`,
              top: `${projectedRect.top}px`,
              width: `${projectedRect.width}px`,
              height: `${projectedRect.height}px`,
            }}
            aria-hidden={showroomMode !== "footwear"}
          >
            {RACK_SILHOUETTES.map((silhouette, idx) => {
              const slot = ALUMINUM_SLOTS[idx];
              if (!slot) return null;
              const isHovered =
                showroomMode === "footwear" &&
                canHover &&
                hoveredId === silhouette.id;
              const isDimmed =
                showroomMode === "footwear" &&
                canHover &&
                hoveredId !== null &&
                hoveredId !== silhouette.id;

              return (
                <div
                  key={silhouette.id}
                  style={{
                    left: `${slot.leftPct}%`,
                    top: `${slot.shelfTopPct}%`,
                    width: "11.5%",
                    height: "11.4%",
                    zIndex: isHovered ? 30 : 10,
                  }}
                  className={`aluminum-rack-shoe will-change-transform absolute -translate-x-1/2 -translate-y-full ${
                    isRackReady && showroomMode === "footwear"
                      ? "pointer-events-auto"
                      : "pointer-events-none"
                  }`}
                >
                  <motion.button
                    type="button"
                    tabIndex={
                      isRackReady && showroomMode === "footwear" ? 0 : -1
                    }
                    aria-label={`Inspect ${silhouette.code} ${silhouette.name}, $${silhouette.price}`}
                    onClick={(e) =>
                      handleOpenSilhouette(silhouette, e.currentTarget)
                    }
                    onMouseEnter={() => {
                      if (isRackReady && canHover) setHoveredId(silhouette.id);
                    }}
                    onMouseLeave={() => {
                      if (canHover) {
                        setHoveredId((prev) =>
                          prev === silhouette.id ? null : prev
                        );
                      }
                    }}
                    animate={{
                      opacity: isDimmed ? 0.6 : 1,
                    }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="group relative flex h-full w-full flex-col items-center justify-end bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-[#f5f3ef]"
                  >
                    {/* Shoe Silhouette + Museum Lighting + Microcement Wall Depth Shadow */}
                    <motion.div
                      animate={{
                        y: isHovered ? -8 : 0,
                        scale: isHovered ? slot.rowScale * 1.06 : slot.rowScale,
                      }}
                      transition={{
                        duration: reducedMotion ? 0.01 : 0.32,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`relative z-10 flex h-full w-full items-end justify-center transition-[filter] duration-300 ${
                        isHovered
                          ? "drop-shadow-[0_12px_16px_rgba(0,0,0,0.52)]"
                          : "drop-shadow-[5px_8px_8px_rgba(0,0,0,0.4)]"
                      }`}
                    >
                      <div
                        className={`relative flex h-full w-full items-end justify-center ${
                          slot.mirrorInward ? "-scale-x-100" : ""
                        }`}
                      >
                        <motion.img
                          layoutId={
                            !reducedMotion && isDesktop
                              ? `shoe-image-${silhouette.id}`
                              : undefined
                          }
                          src={withBasePath(silhouette.imageUrl)}
                          alt={`${silhouette.code} ${silhouette.name}`}
                          className={`h-full w-full object-contain object-bottom select-none transition-[filter] duration-300 ${
                            isHovered
                              ? "brightness-100 contrast-100 sepia-0"
                              : "brightness-[0.95] contrast-[0.97] sepia-[0.06]"
                          }`}
                          draggable={false}
                        />
                      </div>
                    </motion.div>

                    {/* Layer 1: Tight Sole Contact Occlusion on Top Aluminum Plane */}
                    <motion.div
                      animate={{
                        scaleX: isHovered ? 0.72 : 1,
                        opacity: isHovered ? 0.25 : 0.95,
                      }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="pointer-events-none absolute -bottom-[1px] left-1/2 z-[6] h-[3px] w-[78%] -translate-x-1/2 rounded-full bg-black/95 blur-[1px]"
                      aria-hidden="true"
                    />

                    {/* Layer 2: Soft Horizontal Elliptical Cast Shadow Across Aluminum Surface */}
                    <motion.div
                      animate={{
                        scaleX: isHovered ? 0.88 : 1,
                        opacity: isHovered ? 0.28 : 0.78,
                      }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="pointer-events-none absolute -bottom-[4px] left-1/2 z-[4] h-[9px] w-[90%] -translate-x-1/2 rounded-full bg-black/45 blur-[4px]"
                      aria-hidden="true"
                    />

                    {/* Subtle Metallic Reflection Across Top Aluminum Surface */}
                    <motion.div
                      animate={{
                        opacity: isHovered ? 0.04 : 0.12,
                      }}
                      transition={{ duration: 0.3 }}
                      className="pointer-events-none absolute top-[100%] left-0 z-[2] h-[30%] w-full overflow-hidden"
                      style={{
                        maskImage:
                          "linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.3) 45%, transparent 82%)",
                        WebkitMaskImage:
                          "linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.3) 45%, transparent 82%)",
                      }}
                      aria-hidden="true"
                    >
                      <img
                        src={withBasePath(silhouette.imageUrl)}
                        alt=""
                        className={`h-[330%] w-full object-contain object-top brightness-[0.94] contrast-[0.96] sepia-[0.08] blur-[2px] select-none ${
                          slot.mirrorInward
                            ? "scale-x-[-1] -scale-y-100"
                            : "-scale-y-100"
                        }`}
                        draggable={false}
                      />
                    </motion.div>

                    {/* Minimal Hairline Hover Tag Just Below Aluminum Shelf Front Edge */}
                    <div
                      className={`pointer-events-none absolute -bottom-10 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#f5f3ef]/22 bg-[#0c0c0c]/82 px-2.5 py-0.5 backdrop-blur-md font-display text-[11px] tracking-[0.18em] text-[#f5f3ef] tabular-nums transition-all duration-300 ${
                        isHovered
                          ? "translate-y-0 opacity-100"
                          : "translate-y-1.5 opacity-0"
                      }`}
                    >
                      {silhouette.code}
                      {" // "}${silhouette.price}
                    </div>
                  </motion.button>
                </div>
              );
            })}
          </div>

          {/* Desktop (>= 768px): Architectural Brushed-Aluminum Hanging Garment Rail (GA-01..GA-04) */}
          <div
            className={`hidden md:block absolute inset-0 transition-opacity duration-500 ${
              isRackReady && showroomMode === "garments"
                ? "opacity-100 pointer-events-auto"
                : "opacity-0 pointer-events-none"
            }`}
            aria-hidden={!isRackReady || showroomMode !== "garments"}
          >
            {/* Subtle Receding Microcement Wall Scrim Behind Hanging Rail */}
            <div
              className="pointer-events-none absolute inset-0 bg-[#181410]/45 backdrop-blur-[3px]"
              aria-hidden="true"
            />

            <div
              className="pointer-events-none absolute overflow-visible"
              style={{
                left: `${projectedRect.left}px`,
                top: `${projectedRect.top}px`,
                width: `${projectedRect.width}px`,
                height: `${projectedRect.height}px`,
              }}
            >
              {/* Machined Brushed-Aluminum Horizontal Hanging Rail + End Wall Brackets */}
              <div
                className="pointer-events-none absolute left-[18%] right-[18%] top-[21.8%] z-[8] flex items-center"
                aria-hidden="true"
              >
                <span className="h-4 w-1.5 rounded-sm bg-gradient-to-b from-[#d6d3d1] via-[#78716c] to-[#292524] shadow-[0_6px_12px_rgba(0,0,0,0.65)]" />
                <div className="relative h-[7px] flex-1 bg-gradient-to-b from-[#e7e5e4] via-[#a8a29e] to-[#57534e] shadow-[0_8px_18px_rgba(0,0,0,0.65)]">
                  <span className="absolute inset-x-0 top-0 h-[1px] bg-[#f5f3ef]/80" />
                </div>
                <span className="h-4 w-1.5 rounded-sm bg-gradient-to-b from-[#d6d3d1] via-[#78716c] to-[#292524] shadow-[0_6px_12px_rgba(0,0,0,0.65)]" />
              </div>

              {/* 4 Luxury Dresses on Matte-Black Hangers Hooked Directly onto the Rail */}
              {GARMENT_SILHOUETTES.map((garment, idx) => {
                const leftPct = GARMENT_COLUMNS[idx] ?? 50;
                const isHovered =
                  showroomMode === "garments" &&
                  canHover &&
                  hoveredId === garment.id;
                const isDimmed =
                  showroomMode === "garments" &&
                  canHover &&
                  hoveredId !== null &&
                  hoveredId !== garment.id;

                return (
                  <div
                    key={garment.id}
                    style={{
                      left: `${leftPct}%`,
                      top: "20.2%",
                      width: "15.8%",
                      height: "57.5%",
                      zIndex: isHovered ? 30 : 12,
                    }}
                    className={`absolute -translate-x-1/2 ${
                      isRackReady && showroomMode === "garments"
                        ? "pointer-events-auto"
                        : "pointer-events-none"
                    }`}
                  >
                    <motion.button
                      type="button"
                      tabIndex={
                        isRackReady && showroomMode === "garments" ? 0 : -1
                      }
                      aria-label={`Inspect ${garment.code} ${garment.name}, $${garment.price}`}
                      onClick={(e) =>
                        handleOpenSilhouette(garment, e.currentTarget)
                      }
                      onMouseEnter={() => {
                        if (
                          isRackReady &&
                          showroomMode === "garments" &&
                          canHover
                        ) {
                          setHoveredId(garment.id);
                        }
                      }}
                      onMouseLeave={() => {
                        if (canHover) {
                          setHoveredId((prev) =>
                            prev === garment.id ? null : prev
                          );
                        }
                      }}
                      animate={{
                        opacity: isDimmed ? 0.55 : 1,
                      }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="group relative flex h-full w-full flex-col items-center justify-start bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-[#f5f3ef]"
                    >
                      <motion.div
                        animate={{
                          y: isHovered ? -6 : 0,
                          scale: isHovered ? 1.04 : 1,
                        }}
                        transition={{
                          duration: reducedMotion ? 0.01 : 0.34,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        style={{ transformOrigin: "50% 4%" }}
                        className={`relative flex h-full w-full items-start justify-center transition-[filter] duration-300 ${
                          isHovered
                            ? "drop-shadow-[0_18px_24px_rgba(0,0,0,0.62)]"
                            : "drop-shadow-[10px_14px_14px_rgba(0,0,0,0.48)]"
                        }`}
                      >
                        <motion.img
                          layoutId={
                            !reducedMotion &&
                            isDesktop &&
                            showroomMode === "garments"
                              ? `shoe-image-${garment.id}`
                              : undefined
                          }
                          src={withBasePath(garment.imageUrl)}
                          alt={`${garment.code} ${garment.name}`}
                          className={`h-full w-full object-contain object-top select-none transition-[filter] duration-300 ${
                            isHovered
                              ? "brightness-100 contrast-100 sepia-0"
                              : "brightness-[0.95] contrast-[0.97] sepia-[0.05]"
                          }`}
                          draggable={false}
                        />
                      </motion.div>

                      {/* Hairline Garment Price Tag Below Hem */}
                      <div
                        className={`pointer-events-none absolute -bottom-7 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#f5f3ef]/22 bg-[#0c0c0c]/84 px-2.5 py-0.5 backdrop-blur-md font-display text-[11px] tracking-[0.18em] text-[#f5f3ef] tabular-nums transition-all duration-300 ${
                          isHovered
                            ? "translate-y-0 opacity-100"
                            : "translate-y-1.5 opacity-0"
                        }`}
                      >
                        {garment.code}
                        {" // "}${garment.price}
                      </div>
                    </motion.button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile (< 768px): Centered Horizontal Snap Shelf / Garment Rail */}
          <div
            style={{
              top:
                showroomMode === "garments"
                  ? "16%"
                  : `${Math.max(
                      76,
                      projectedRect.top +
                        projectedRect.height * ALUMINUM_SHELVES[1] * 0.01 -
                        170
                    )}px`,
            }}
            className={`md:hidden absolute inset-x-0 z-10 transition-opacity duration-300 ${
              isRackReady
                ? "opacity-100 pointer-events-auto"
                : "opacity-0 pointer-events-none"
            }`}
          >
            {showroomMode === "garments" && (
              <div
                className="pointer-events-none mx-8 mb-[-10px] flex items-center"
                aria-hidden="true"
              >
                <span className="h-3.5 w-1 rounded-sm bg-[#a8a29e]" />
                <div className="h-[5px] flex-1 bg-gradient-to-b from-[#e7e5e4] via-[#a8a29e] to-[#57534e] shadow-[0_6px_12px_rgba(0,0,0,0.6)]" />
                <span className="h-3.5 w-1 rounded-sm bg-[#a8a29e]" />
              </div>
            )}

            <div
              ref={railRef}
              onScroll={handleRailScroll}
              className="flex snap-x snap-mandatory overflow-x-auto px-[11vw] no-scrollbar"
            >
              {mobileItems.map((silhouette) => (
                <div
                  key={silhouette.id}
                  className="aluminum-rack-shoe will-change-transform w-[78vw] shrink-0 snap-center px-3"
                >
                  <button
                    type="button"
                    tabIndex={isRackReady ? 0 : -1}
                    aria-label={`Inspect ${silhouette.code} ${silhouette.name}, $${silhouette.price}`}
                    onClick={(e) =>
                      handleOpenSilhouette(silhouette, e.currentTarget)
                    }
                    className="relative flex w-full flex-col items-center bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5f3ef]"
                  >
                    <div
                      className={`relative flex w-full justify-center ${
                        showroomMode === "garments"
                          ? "h-[360px] items-start"
                          : "h-[170px] items-end"
                      }`}
                    >
                      <motion.img
                        layoutId={
                          !reducedMotion && !isDesktop
                            ? `shoe-image-${silhouette.id}`
                            : undefined
                        }
                        src={withBasePath(silhouette.imageUrl)}
                        alt={`${silhouette.code} ${silhouette.name}`}
                        className={`h-full w-full object-contain brightness-[0.95] contrast-[0.97] sepia-[0.06] select-none ${
                          showroomMode === "garments"
                            ? "object-top drop-shadow-[8px_14px_16px_rgba(0,0,0,0.55)]"
                            : "object-bottom drop-shadow-[5px_8px_8px_rgba(0,0,0,0.4)]"
                        }`}
                        draggable={false}
                      />
                    </div>
                    {showroomMode === "footwear" && (
                      <>
                        <div
                          className="-mt-[1px] h-[3px] w-40 rounded-full bg-black/95 blur-[1px]"
                          aria-hidden="true"
                        />
                        <div
                          className="-mt-[2px] h-[9px] w-48 rounded-full bg-black/45 blur-[4px]"
                          aria-hidden="true"
                        />
                      </>
                    )}
                    <div className="mt-4 inline-flex items-center gap-3 rounded-full border border-[#f5f3ef]/22 bg-[#0c0c0c]/78 px-3.5 py-1 backdrop-blur-md font-display text-[11px] tracking-[0.2em] text-[#f5f3ef] tabular-nums">
                      <span>{silhouette.code}</span>
                      <span className="text-[#f5f3ef]/45">{"//"}</span>
                      <span>${silhouette.price}</span>
                    </div>
                  </button>
                </div>
              ))}
            </div>

            {/* Compact Index Indicator & Prev/Next Controls */}
            <div className="mt-3 flex items-center justify-center gap-3">
              <button
                type="button"
                tabIndex={isRackReady ? 0 : -1}
                onClick={() => scrollToMobileSlot(activeMobileIndex - 1)}
                disabled={activeMobileIndex === 0}
                aria-label="Previous rack silhouette"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#f5f3ef]/25 bg-[#0c0c0c]/68 text-[#f5f3ef] backdrop-blur-md disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5f3ef]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="rounded-full border border-[#f5f3ef]/22 bg-[#0c0c0c]/68 px-3.5 py-1 font-display text-[11px] tracking-[0.2em] text-[#f5f3ef] backdrop-blur-md tabular-nums">
                {String(activeMobileIndex + 1).padStart(2, "0")} /{" "}
                {String(mobileItems.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                tabIndex={isRackReady ? 0 : -1}
                onClick={() => scrollToMobileSlot(activeMobileIndex + 1)}
                disabled={activeMobileIndex === mobileItems.length - 1}
                aria-label="Next rack silhouette"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#f5f3ef]/25 bg-[#0c0c0c]/68 text-[#f5f3ef] backdrop-blur-md disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5f3ef]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Floating Gallery Mode Switcher + Archive Pill Below Bottom Shelf */}
          <div
            className={`fixed bottom-6 sm:bottom-7 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2.5 transition-all duration-500 ${
              isRackReady
                ? "translate-y-0 opacity-100 pointer-events-auto"
                : "translate-y-3 opacity-0 pointer-events-none"
            }`}
          >
            <div
              role="group"
              aria-label="Showroom installation mode"
              className="inline-flex items-center rounded-full border border-[#f5f3ef]/24 bg-[#0c0c0c]/78 p-1 backdrop-blur-xl shadow-[0_14px_34px_rgba(0,0,0,0.65)]"
            >
              <button
                type="button"
                tabIndex={isRackReady ? 0 : -1}
                onClick={() => handleSwitchMode("footwear")}
                aria-pressed={showroomMode === "footwear"}
                className={`whitespace-nowrap rounded-full px-3.5 sm:px-4 py-2 font-display text-[11px] tracking-[0.18em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5f3ef] tabular-nums ${
                  showroomMode === "footwear"
                    ? "bg-[#f5f3ef] text-[#0c0c0c] font-semibold"
                    : "text-[#f5f3ef]/75 hover:text-[#f5f3ef]"
                }`}
              >
                FOOTWEAR
              </button>
              <button
                type="button"
                tabIndex={isRackReady ? 0 : -1}
                onClick={() => handleSwitchMode("garments")}
                aria-pressed={showroomMode === "garments"}
                className={`whitespace-nowrap rounded-full px-3.5 sm:px-4 py-2 font-display text-[11px] tracking-[0.18em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5f3ef] tabular-nums ${
                  showroomMode === "garments"
                    ? "bg-[#f5f3ef] text-[#0c0c0c] font-semibold"
                    : "text-[#f5f3ef]/75 hover:text-[#f5f3ef]"
                }`}
              >
                GARMENTS ({GARMENT_SILHOUETTES.length})
              </button>
            </div>

            <Link
              href="/archive"
              tabIndex={isRackReady ? 0 : -1}
              className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[#f5f3ef]/28 bg-[#0c0c0c]/78 px-4 sm:px-5 py-2.5 sm:py-3 backdrop-blur-xl font-display text-[11px] sm:text-xs font-medium tracking-[0.18em] text-[#f5f3ef] shadow-[0_14px_34px_rgba(0,0,0,0.65)] transition-all hover:border-[#f5f3ef] hover:bg-[#f5f3ef] hover:text-[#0c0c0c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5f3ef] tabular-nums"
            >
              <span className="hidden sm:inline">
                FULL ARCHIVE ({SILHOUETTES.length})
              </span>
              <span className="sm:hidden">ARCHIVE ({SILHOUETTES.length})</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
        </section>
      </div>

      {/* ============================================================
          LAYER 4: SHARED WOBBLE-FREE INSPECTION STAGE (z-50)
         ============================================================ */}
      <AnimatePresence>
        {selectedSilhouette && (
          <InspectionStage
            key={selectedSilhouette.id}
            silhouette={selectedSilhouette}
            onClose={handleCloseStage}
            reducedMotion={reducedMotion}
            returnLabel={
              showroomMode === "garments" ? "RETURN TO RAIL" : "RETURN TO SHELF"
            }
          />
        )}
      </AnimatePresence>
    </LayoutGroup>
  );
}
