"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, RotateCcw, X } from "lucide-react";
import { useLenis } from "lenis/react";
import { SILHOUETTES, type Silhouette } from "@/data/shoes";

interface TopNavProps {
  currentRoute: "home" | "archive";
  showReturnToEntrance?: boolean;
  onReturnToEntrance?: () => void;
  onEnterShowroom?: () => void;
  onSelectSilhouette?: (silhouette: Silhouette) => void;
}

export default function TopNav({
  currentRoute,
  showReturnToEntrance = false,
  onReturnToEntrance,
  onEnterShowroom,
  onSelectSilhouette,
}: TopNavProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const lenis = useLenis();

  // Pause Lenis scroll while luxury index drawer is open
  useEffect(() => {
    if (!lenis) return;
    if (drawerOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
    return () => {
      lenis.start();
    };
  }, [drawerOpen, lenis]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerOpen]);

  return (
    <div className="relative z-40">
      <header className="fixed top-0 inset-x-0 z-40 pointer-events-none">
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 py-5 sm:px-10 sm:py-6">
          {/* Left: Minimal Geometric Brand Monogram */}
          <Link
            href="/"
            onClick={() => {
              if (currentRoute === "home" && onReturnToEntrance) {
                onReturnToEntrance();
              }
            }}
            aria-label="Kinetic Atelier Home"
            className="pointer-events-auto inline-flex items-center text-[#f5f3ef] transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5f3ef]"
          >
            <svg
              width="26"
              height="22"
              viewBox="0 0 24 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="shrink-0"
            >
              <path
                d="M2 2V18M2 10L10 2M2 10L10 18M14 18L19 2L22 18"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="square"
              />
            </svg>
          </Link>

          {/* Center: Micro-Uppercase Navigation Links */}
          <nav
            aria-label="Primary atelier navigation"
            className="pointer-events-auto hidden md:flex items-center gap-8 font-display text-[11px] tracking-[0.22em] text-[#f5f3ef]/80"
          >
            {currentRoute === "home" && onEnterShowroom ? (
              <button
                type="button"
                onClick={onEnterShowroom}
                className="uppercase transition-colors hover:text-[#f5f3ef] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5f3ef]"
              >
                SHOWROOM
              </button>
            ) : (
              <Link
                href="/"
                className="uppercase transition-colors hover:text-[#f5f3ef] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5f3ef]"
              >
                SHOWROOM
              </Link>
            )}

            <Link
              href="/archive"
              className={`uppercase transition-colors hover:text-[#f5f3ef] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5f3ef] ${
                currentRoute === "archive" ? "text-[#f5f3ef]" : ""
              }`}
            >
              ARCHIVE
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="uppercase transition-colors hover:text-[#f5f3ef] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5f3ef]"
            >
              ATELIER
            </button>

            <button
              type="button"
              onClick={() => {
                if (onSelectSilhouette) {
                  onSelectSilhouette(SILHOUETTES[0]);
                } else {
                  setDrawerOpen(true);
                }
              }}
              className="uppercase transition-colors hover:text-[#f5f3ef] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5f3ef]"
            >
              RESERVE
            </button>
          </nav>

          {/* Right: Return to Entrance (when inside showroom) + Minimal Two-Line Architectural Menu Icon */}
          <div className="pointer-events-auto flex items-center gap-3">
            {showReturnToEntrance && onReturnToEntrance && (
              <button
                type="button"
                onClick={onReturnToEntrance}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#f5f3ef]/25 bg-[#0c0c0c]/55 px-3 py-1.5 backdrop-blur-md font-display text-[11px] tracking-[0.16em] text-[#f5f3ef]/90 transition-colors hover:border-[#f5f3ef]/60 hover:bg-[#0c0c0c]/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5f3ef]"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span className="hidden sm:inline">RETURN TO ENTRANCE</span>
                <span className="sm:hidden">ENTRANCE</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open atelier index"
              aria-expanded={drawerOpen}
              className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full border border-[#f5f3ef]/20 bg-[#0c0c0c]/45 text-[#f5f3ef] backdrop-blur-md transition-colors hover:border-[#f5f3ef]/55 hover:bg-[#0c0c0c]/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5f3ef]"
            >
              <span className="h-[1px] w-4 bg-current" aria-hidden="true" />
              <span className="h-[1px] w-4 bg-current" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-Over Luxury Index Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Kinetic Atelier Directory"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-md"
            onClick={() => setDrawerOpen(false)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-md flex-col justify-between overflow-y-auto border-l border-[#f5f3ef]/14 bg-[#0e0e0e]/96 p-7 sm:p-10 text-[#f5f3ef]"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#f5f3ef]/12 pb-5">
                  <span className="font-display text-[11px] tracking-[0.26em] text-[#f5f3ef]/75">
                    KINETIC ATELIER // INDEX
                  </span>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Close atelier index"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#f5f3ef]/20 text-[#f5f3ef] transition-colors hover:bg-[#f5f3ef] hover:text-[#0c0c0c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5f3ef]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Primary Routes */}
                <div className="mt-8 space-y-4">
                  <Link
                    href="/"
                    onClick={() => {
                      setDrawerOpen(false);
                      if (currentRoute === "home" && onReturnToEntrance) {
                        onReturnToEntrance();
                      }
                    }}
                    className="flex items-center justify-between border-b border-[#f5f3ef]/10 pb-3 font-display text-2xl font-light tracking-[-0.02em] transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5f3ef]"
                  >
                    <span>Flagship Showroom</span>
                    <ArrowUpRight className="h-4 w-4 text-[#f5f3ef]/60" />
                  </Link>
                  <Link
                    href="/archive"
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-center justify-between border-b border-[#f5f3ef]/10 pb-3 font-display text-2xl font-light tracking-[-0.02em] transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5f3ef]"
                  >
                    <span>Full Archive ({SILHOUETTES.length})</span>
                    <ArrowUpRight className="h-4 w-4 text-[#f5f3ef]/60" />
                  </Link>
                </div>

                {/* Quick Silhouette Index */}
                <div className="mt-10">
                  <p className="font-display text-[11px] tracking-[0.22em] text-[#f5f3ef]/60">
                    SEASON 26 SILHOUETTES
                  </p>
                  <div className="mt-4 space-y-2">
                    {SILHOUETTES.slice(0, 6).map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setDrawerOpen(false);
                          if (onSelectSilhouette) {
                            onSelectSilhouette(item);
                          }
                        }}
                        className="flex w-full items-center justify-between py-2 text-left text-xs transition-colors hover:text-[#f5f3ef] text-[#f5f3ef]/78 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5f3ef]"
                      >
                        <span className="font-display tracking-[0.14em] tabular-nums">
                          {item.code} — {item.name}
                        </span>
                        <span className="font-display tabular-nums text-[#f5f3ef]/60">
                          ${item.price}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-10 border-t border-[#f5f3ef]/12 pt-5 text-[11px] font-display tracking-[0.2em] text-[#f5f3ef]/55">
                <p>MILAN · TOKYO · PARIS</p>
                <p className="mt-1">ARCHITECTURAL FOOTWEAR GALLERY</p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
