"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Check, RotateCcw, X } from "lucide-react";
import { useLenis } from "lenis/react";
import type { Colorway, Reservation, Silhouette } from "@/data/shoes";
import { withBasePath } from "@/lib/paths";

interface InspectionStageProps {
  silhouette: Silhouette;
  onClose: () => void;
  reducedMotion: boolean;
  returnLabel?: string;
}

function createAllocationCode(
  silhouetteCode: string,
  size: number | string,
  colorwayId: string
): string {
  const hash = colorwayId
    .split("")
    .reduce((acc, ch) => (acc * 31 + ch.charCodeAt(0)) % 4096, 173);
  const suffix = hash.toString(16).toUpperCase().padStart(3, "0");
  return `KA26-${silhouetteCode.replace(/^(KA|GA)-/, "")}-${size}-${suffix}`;
}

export default function InspectionStage({
  silhouette,
  onClose,
  reducedMotion,
  returnLabel = "RETURN TO SHOWROOM",
}: InspectionStageProps) {
  const isGarment = silhouette.kind === "garment";
  const formatSize = (size: number | string) =>
    isGarment ? `SIZE ${size}` : `EU ${size}`;

  const [selectedColorway, setSelectedColorway] = useState<Colorway>(
    silhouette.colorways[0]
  );
  const [selectedSize, setSelectedSize] = useState<number | string>(
    silhouette.sizes.includes(42)
      ? 42
      : silhouette.sizes.includes("M")
        ? "M"
        : silhouette.sizes[0]
  );
  const [reservation, setReservation] = useState<Reservation | null>(null);

  const lenis = useLenis();

  // Pause Lenis background scroll while Inspection Stage is open
  useEffect(() => {
    if (!lenis) return;
    lenis.stop();
    return () => {
      lenis.start();
    };
  }, [lenis]);

  // Esc key dismissal
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const handleReserve = () => {
    setReservation({
      allocationCode: createAllocationCode(
        silhouette.code,
        selectedSize,
        selectedColorway.id
      ),
      silhouetteCode: silhouette.code,
      silhouetteName: silhouette.name,
      colorway: selectedColorway,
      size: selectedSize,
      price: silhouette.price,
      timestamp: "SEASON 26 ATELIER ALLOCATION",
    });
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="inspection-stage-title"
      className="fixed inset-0 z-50 overflow-x-hidden overflow-y-auto bg-black/75 backdrop-blur-2xl"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reducedMotion ? 0.01 : 0.28 }}
    >
      {/* Soft Breathing Colorway Glow */}
      <motion.div
        animate={reducedMotion ? undefined : { opacity: [0.72, 1, 0.72] }}
        transition={
          reducedMotion
            ? undefined
            : { duration: 4.5, repeat: Infinity, ease: "easeInOut" }
        }
        className="pointer-events-none fixed inset-0 transition-colors duration-700"
        style={{
          background: `radial-gradient(circle at 32% 48%, ${selectedColorway.accentColor}2e 0%, ${selectedColorway.accentColor}0e 36%, transparent 70%)`,
        }}
        aria-hidden="true"
      />

      {/* Top Floating Inspection Bar */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between px-5 pt-5 sm:px-10 sm:pt-8">
        <div className="flex items-center gap-3 font-display text-[11px] tracking-[0.22em] text-[#f5f3ef]/70 tabular-nums">
          <span>{silhouette.code}</span>
          <span className="text-[#f5f3ef]/30">/</span>
          <span>{silhouette.category}</span>
          <span className="hidden sm:inline text-[#f5f3ef]/30">/</span>
          <span className="hidden sm:inline">{silhouette.edition}</span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close inspection stage"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#f5f3ef]/22 bg-[#0c0c0c]/60 text-[#f5f3ef] transition-colors hover:border-[#f5f3ef]/60 hover:bg-[#f5f3ef] hover:text-[#0c0c0c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5f3ef]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Seamless Borderless Two-Column Floating Stage */}
      <div className="relative z-10 mx-auto grid min-h-[calc(100dvh-88px)] w-full max-w-7xl grid-cols-1 items-center gap-6 px-5 py-4 sm:px-10 sm:py-6 lg:grid-cols-12 lg:gap-10">
        {/* Center-Left Pure Vertical Levitation (zero tilt wobble) */}
        <div className="relative flex flex-col items-center justify-center lg:col-span-7">
          <div className="relative flex w-full max-w-[580px] flex-col items-center justify-center py-4 sm:py-6">
            <motion.div
              animate={reducedMotion ? undefined : { y: [-6, 6, -6] }}
              transition={
                reducedMotion
                  ? undefined
                  : { duration: 4.5, repeat: Infinity, ease: "easeInOut" }
              }
              style={{ rotate: 0 }}
              className="relative flex w-full items-center justify-center"
            >
              <motion.img
                layoutId={
                  reducedMotion ? undefined : `shoe-image-${silhouette.id}`
                }
                src={withBasePath(silhouette.imageUrl)}
                alt={`${silhouette.name} in ${selectedColorway.name}`}
                className={`h-auto w-full object-contain drop-shadow-[0_30px_42px_rgba(0,0,0,0.85)] select-none ${
                  isGarment
                    ? "max-h-[380px] sm:max-h-[460px] lg:max-h-[520px]"
                    : "max-h-[250px] sm:max-h-[340px] lg:max-h-[390px]"
                }`}
                draggable={false}
              />
            </motion.div>

            {/* Grounded Breathing Plinth Shadow */}
            <motion.div
              animate={
                reducedMotion
                  ? undefined
                  : { scaleX: [0.92, 1.04, 0.92], opacity: [0.45, 0.72, 0.45] }
              }
              transition={
                reducedMotion
                  ? undefined
                  : { duration: 4.5, repeat: Infinity, ease: "easeInOut" }
              }
              className="mt-4 h-3.5 w-64 sm:w-80 rounded-full blur-lg"
              style={{
                background: `radial-gradient(ellipse at center, #0c0c0c 0%, ${selectedColorway.accentColor}4a 58%, transparent 100%)`,
              }}
              aria-hidden="true"
            />
          </div>

          {/* Pedestal Colorway Finish Readout */}
          <div className="mt-2 flex w-full max-w-[560px] items-baseline justify-between gap-6 border-t border-[#f5f3ef]/14 pt-4 text-xs">
            <span className="shrink-0 whitespace-nowrap font-display tracking-[0.16em] uppercase text-[#f5f3ef]">
              {selectedColorway.name}
            </span>
            <span className="max-w-[280px] text-right text-[11px] leading-snug text-[#f5f3ef]/68 text-balance">
              {selectedColorway.materialNote}
            </span>
          </div>
        </div>

        {/* Right Column Floating HUD Specs & Reservation Controls */}
        <div className="flex flex-col justify-center lg:col-span-5">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <motion.h2
              id="inspection-stage-title"
              layout={reducedMotion ? undefined : "position"}
              layoutId={
                reducedMotion ? undefined : `shoe-title-${silhouette.id}`
              }
              className="font-display text-3xl sm:text-4xl font-light tracking-[-0.02em] text-[#f5f3ef]"
            >
              {silhouette.name}
            </motion.h2>
            <span className="font-display text-2xl sm:text-3xl font-light tabular-nums text-[#f5f3ef]">
              ${silhouette.price}
            </span>
          </div>

          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#f5f3ef]/78">
            {silhouette.description}
          </p>

          {/* Hairline Technical Specs Matrix */}
          <dl className="mt-5 grid grid-cols-2 gap-3.5 border-y border-[#f5f3ef]/14 py-4">
            {silhouette.specs.map((spec) => (
              <div key={spec.label}>
                <dt className="font-display text-[11px] tracking-[0.2em] text-[#f5f3ef]/64">
                  {spec.label}
                </dt>
                <dd className="mt-1 text-xs sm:text-sm font-medium text-[#f5f3ef]/92 tabular-nums">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>

          {reservation ? (
            /* Simulated Reservation Confirmation HUD */
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-5 border-b border-[#f5f3ef]/14 pb-5"
            >
              <div className="flex items-center gap-2.5">
                <span
                  className="flex h-6 w-6 items-center justify-center rounded-full text-[#0c0c0c]"
                  style={{ backgroundColor: reservation.colorway.accentColor }}
                >
                  <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                </span>
                <span className="font-display text-xs tracking-[0.2em] text-[#f5f3ef]">
                  RESERVATION CONFIRMED
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3.5 text-xs">
                <div>
                  <p className="font-display text-[11px] tracking-[0.18em] text-[#f5f3ef]/64">
                    ALLOCATION CODE
                  </p>
                  <p className="mt-1 font-display text-base font-semibold tabular-nums text-[#f5f3ef]">
                    {reservation.allocationCode}
                  </p>
                </div>
                <div>
                  <p className="font-display text-[11px] tracking-[0.18em] text-[#f5f3ef]/64">
                    SIZE / COLORWAY
                  </p>
                  <p className="mt-1 text-sm font-medium tabular-nums text-[#f5f3ef]">
                    {formatSize(reservation.size)} · {reservation.colorway.name}
                  </p>
                </div>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-[#f5f3ef]/64">
                Simulated gallery hold issued for {reservation.silhouetteCode}{" "}
                {reservation.silhouetteName}. No payment has been processed.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setReservation(null)}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#f5f3ef]/22 px-3.5 py-2.5 font-display text-[11px] tracking-[0.14em] text-[#f5f3ef]/85 transition-colors hover:border-[#f5f3ef]/55 hover:text-[#f5f3ef] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5f3ef]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  MODIFY SELECTION
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#f5f3ef] px-4 py-2.5 font-display text-[11px] font-semibold tracking-[0.14em] text-[#0c0c0c] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5f3ef]"
                >
                  {returnLabel}
                </button>
              </div>
            </motion.div>
          ) : (
            /* Colorway & EU Size HUD Controls */
            <div className="mt-6 space-y-6">
              <div>
                <span className="block font-display text-[11px] tracking-[0.2em] text-[#f5f3ef]/68">
                  COLORWAY
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {silhouette.colorways.map((colorway) => {
                    const active = colorway.id === selectedColorway.id;
                    return (
                      <button
                        key={colorway.id}
                        type="button"
                        onClick={() => setSelectedColorway(colorway)}
                        aria-pressed={active}
                        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5f3ef] ${
                          active
                            ? "border-[#f5f3ef] bg-[#f5f3ef]/14 text-[#f5f3ef]"
                            : "border-[#f5f3ef]/20 bg-transparent text-[#f5f3ef]/72 hover:border-[#f5f3ef]/45 hover:text-[#f5f3ef]"
                        }`}
                      >
                        <span
                          className="h-2.5 w-2.5 rounded-full border border-[#f5f3ef]/30"
                          style={{ backgroundColor: colorway.swatch }}
                          aria-hidden="true"
                        />
                        <span>{colorway.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <span className="font-display text-[11px] tracking-[0.2em] text-[#f5f3ef]/68">
                    {isGarment ? "SIZE (ATELIER)" : "SIZE (EU)"}
                  </span>
                  <span className="font-display text-[11px] tracking-[0.14em] tabular-nums text-[#f5f3ef]/64">
                    SELECTED: {formatSize(selectedSize)}
                  </span>
                </div>
                <div
                  className={`mt-2.5 grid gap-2 ${
                    isGarment ? "grid-cols-4" : "grid-cols-7"
                  }`}
                >
                  {silhouette.sizes.map((size) => {
                    const active = size === selectedSize;
                    return (
                      <button
                        key={String(size)}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        aria-pressed={active}
                        className={`rounded-lg border py-2.5 font-display text-xs font-medium tabular-nums transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5f3ef] ${
                          active
                            ? "border-[#f5f3ef] bg-[#f5f3ef] text-[#0c0c0c]"
                            : "border-[#f5f3ef]/18 bg-[#0c0c0c]/45 text-[#f5f3ef]/82 hover:border-[#f5f3ef]/48 hover:text-[#f5f3ef]"
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={handleReserve}
                className="group flex w-full items-center justify-between rounded-xl bg-[#f5f3ef] px-6 py-4 font-display text-xs sm:text-sm font-semibold tracking-[0.18em] text-[#0c0c0c] transition-opacity hover:opacity-92 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5f3ef]"
              >
                <span>
                  {isGarment ? "RESERVE GARMENT" : "RESERVE SILHOUETTE"}
                </span>
                <span className="inline-flex items-center gap-2 tabular-nums">
                  <span>{formatSize(selectedSize)}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
