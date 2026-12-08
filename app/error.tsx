"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Atelier runtime error:", error);
  }, [error]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#0c0c0c] px-6 text-center text-[#f5f3ef]">
      <p className="font-display text-[11px] tracking-[0.26em] text-[#f5f3ef]/60">
        KINETIC ATELIER // RECOVERY
      </p>
      <h1 className="mt-4 font-light tracking-[-0.03em] text-3xl sm:text-4xl">
        Showroom interrupted.
      </h1>
      <p className="mt-3 max-w-md text-sm text-[#f5f3ef]/68">
        An unexpected rendering error occurred. Reset the stage or return to the
        entrance.
      </p>
      <div className="mt-8 flex items-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="rounded-full bg-[#f5f3ef] px-6 py-2.5 font-display text-xs font-semibold tracking-[0.18em] text-[#0c0c0c] transition-opacity hover:opacity-90"
        >
          RELOAD STAGE
        </button>
        <Link
          href="/"
          className="rounded-full border border-[#f5f3ef]/24 px-6 py-2.5 font-display text-xs tracking-[0.18em] text-[#f5f3ef] transition-colors hover:border-[#f5f3ef]"
        >
          ENTRANCE
        </Link>
      </div>
    </main>
  );
}
