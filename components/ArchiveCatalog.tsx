"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  SILHOUETTES,
  type Silhouette,
  type SilhouetteCategory,
} from "@/data/shoes";
import InspectionStage from "@/components/InspectionStage";
import TopNav from "@/components/TopNav";
import { withBasePath } from "@/lib/paths";

type FilterOption = "ALL" | SilhouetteCategory;

const FILTER_TABS: FilterOption[] = [
  "ALL",
  "COLLECTOR",
  "ATELIER LOWS",
  "TAILORED FOOTWEAR",
  "ATELIER GARMENTS",
];

export default function ArchiveCatalog() {
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const [activeCategory, setActiveCategory] = useState<FilterOption>("ALL");
  const [selectedSilhouette, setSelectedSilhouette] =
    useState<Silhouette | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const filteredSilhouettes = useMemo(() => {
    if (activeCategory === "ALL") return SILHOUETTES;
    return SILHOUETTES.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const countsByCategory = useMemo(() => {
    return {
      ALL: SILHOUETTES.length,
      COLLECTOR: SILHOUETTES.filter((s) => s.category === "COLLECTOR").length,
      "ATELIER LOWS": SILHOUETTES.filter(
        (s) => s.category === "ATELIER LOWS"
      ).length,
      "TAILORED FOOTWEAR": SILHOUETTES.filter(
        (s) => s.category === "TAILORED FOOTWEAR"
      ).length,
      "ATELIER GARMENTS": SILHOUETTES.filter(
        (s) => s.category === "ATELIER GARMENTS"
      ).length,
    };
  }, []);

  const handleOpenSilhouette = useCallback(
    (silhouette: Silhouette, triggerEl?: HTMLButtonElement | null) => {
      if (triggerEl) lastTriggerRef.current = triggerEl;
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

  return (
    <LayoutGroup>
      <div className="min-h-screen bg-[#0c0c0c] text-[#f5f3ef]">
        {/* Shared Minimal Architectural Top Navigation */}
        <TopNav
          currentRoute="archive"
          onSelectSilhouette={(item) => handleOpenSilhouette(item, null)}
        />

        {/* Subtle Top Backdrop Gradient Behind Fixed TopNav */}
        <div
          className="pointer-events-none fixed inset-x-0 top-0 z-30 h-24 bg-gradient-to-b from-[#0c0c0c] via-[#0c0c0c]/80 to-transparent"
          aria-hidden="true"
        />

        {/* Editorial Lookbook Gallery */}
        <main className="mx-auto max-w-[1440px] px-6 pb-28 pt-28 sm:px-10 sm:pt-32">
          <div className="flex flex-col justify-between gap-8 border-b border-[#f5f3ef]/12 pb-10 lg:flex-row lg:items-end">
            <div>
              <Link
                href="/"
                className="inline-flex items-center gap-2 font-display text-[11px] tracking-[0.22em] text-[#f5f3ef]/64 transition-colors hover:text-[#f5f3ef] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5f3ef]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>BACK TO SHOWROOM</span>
              </Link>

              <h1 className="mt-5 font-light tracking-[-0.03em] leading-[1.02] text-[clamp(2.6rem,5.5vw,4.75rem)] text-[#f5f3ef]">
                Season 26 Archive.
              </h1>
              <p className="mt-4 max-w-lg text-sm sm:text-base leading-relaxed text-[#f5f3ef]/70">
                Twenty luxury silhouettes and tailored garments crafted in
                Italian calfskin, split suede, heavy matte silk, virgin wool,
                and Belgian flax.
              </p>
            </div>

            {/* Minimal Category Filter Bar */}
            <div className="flex flex-col items-start lg:items-end gap-4">
              <nav
                aria-label="Archive category filter"
                className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 no-scrollbar"
              >
                {FILTER_TABS.map((tab) => {
                  const active = tab === activeCategory;
                  const count = countsByCategory[tab];
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveCategory(tab)}
                      aria-pressed={active}
                      className={`relative whitespace-nowrap rounded-full px-3.5 py-1.5 font-display text-[11px] tracking-[0.18em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5f3ef] tabular-nums ${
                        active
                          ? "text-[#0c0c0c]"
                          : "border border-[#f5f3ef]/14 text-[#f5f3ef]/70 hover:border-[#f5f3ef]/35 hover:text-[#f5f3ef]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId={
                            reducedMotion ? undefined : "archive-filter-pill"
                          }
                          transition={{
                            duration: reducedMotion ? 0.01 : 0.28,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="absolute inset-0 rounded-full bg-[#f5f3ef]"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">
                        {tab} ({count})
                      </span>
                    </button>
                  );
                })}
              </nav>

              <p className="font-display text-[11px] tracking-[0.2em] text-[#f5f3ef]/64 tabular-nums">
                SHOWING {String(filteredSilhouettes.length).padStart(2, "0")} OF{" "}
                {String(SILHOUETTES.length).padStart(2, "0")} SILHOUETTES
              </p>
            </div>
          </div>

          {/* Lookbook Grid with Generous Negative Space */}
          <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredSilhouettes.map((silhouette, index) => (
              <motion.button
                key={silhouette.id}
                type="button"
                layout={!reducedMotion}
                aria-label={`Inspect ${silhouette.code} ${silhouette.name}, $${silhouette.price}`}
                onClick={(e) =>
                  handleOpenSilhouette(silhouette, e.currentTarget)
                }
                className="group relative flex flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5f3ef]"
              >
                {/* Museum Gallery Cutout Stage */}
                <div className="relative flex h-60 w-full flex-col items-center justify-end overflow-visible pb-4">
                  <div
                    className="pointer-events-none absolute inset-3 rounded-full opacity-20 blur-xl transition-opacity duration-500 group-hover:opacity-75"
                    style={{
                      background: `radial-gradient(circle at 50% 50%, ${silhouette.accentColor}38 0%, transparent 72%)`,
                    }}
                    aria-hidden="true"
                  />

                  <motion.div
                    animate={reducedMotion ? undefined : { y: [0, -5, 0] }}
                    transition={
                      reducedMotion
                        ? undefined
                        : {
                            duration: silhouette.floatDuration,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: (index % 4) * 0.25,
                          }
                    }
                    className="relative z-10 w-full px-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2 group-hover:scale-[1.05]"
                  >
                    <motion.img
                      layoutId={
                        reducedMotion
                          ? undefined
                          : `shoe-image-${silhouette.id}`
                      }
                      src={withBasePath(silhouette.imageUrl)}
                      alt={`${silhouette.code} ${silhouette.name}`}
                      className={`w-full object-contain drop-shadow-[0_18px_24px_rgba(0,0,0,0.8)] select-none ${
                        silhouette.kind === "garment"
                          ? "h-52 object-center"
                          : "h-44 object-bottom"
                      }`}
                      draggable={false}
                    />
                  </motion.div>

                  {/* Grounded Shelf Contact Line */}
                  <div
                    className={`-mt-[1px] h-[4px] rounded-full bg-black/90 blur-[3px] transition-all duration-500 group-hover:opacity-45 ${
                      silhouette.kind === "garment"
                        ? "w-28 opacity-45 group-hover:w-24"
                        : "w-44 group-hover:w-36"
                    }`}
                    aria-hidden="true"
                  />
                </div>

                {/* Hairline Lookbook Metadata Footer */}
                <div className="mt-2 w-full border-t border-[#f5f3ef]/12 pt-4 transition-colors duration-300 group-hover:border-[#f5f3ef]/40">
                  <div className="flex items-center justify-between font-display text-[11px] tracking-[0.2em] text-[#f5f3ef]/64 tabular-nums">
                    <span>{silhouette.code}</span>
                    <span>{silhouette.category}</span>
                  </div>

                  <div className="mt-2 flex items-baseline justify-between gap-3">
                    <motion.h2
                      layout={reducedMotion ? undefined : "position"}
                      layoutId={
                        reducedMotion
                          ? undefined
                          : `shoe-title-${silhouette.id}`
                      }
                      className="font-display text-lg font-light tracking-[-0.015em] text-[#f5f3ef]"
                    >
                      {silhouette.name}
                    </motion.h2>
                    <span className="font-display text-sm font-light tabular-nums text-[#f5f3ef]/90">
                      ${silhouette.price}
                    </span>
                  </div>

                  <div className="mt-2 flex items-center justify-between text-xs text-[#f5f3ef]/64">
                    <span>{silhouette.colorways.length} Colorways</span>
                    <span className="inline-flex items-center gap-1 font-display text-[11px] tracking-[0.18em] text-[#f5f3ef]/85 transition-transform duration-200 group-hover:translate-x-0.5">
                      INSPECT
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </main>

        {/* Shared Wobble-Free Inspection Stage */}
        <AnimatePresence>
          {selectedSilhouette && (
            <InspectionStage
              key={selectedSilhouette.id}
              silhouette={selectedSilhouette}
              onClose={handleCloseStage}
              reducedMotion={reducedMotion}
              returnLabel="RETURN TO ARCHIVE"
            />
          )}
        </AnimatePresence>
      </div>
    </LayoutGroup>
  );
}
