import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#0c0c0c] px-6 text-center text-[#f5f3ef]">
      <p className="font-display text-[11px] tracking-[0.26em] text-[#f5f3ef]/60">
        404 // NOT IN ARCHIVE
      </p>
      <h1 className="mt-4 font-light tracking-[-0.03em] text-4xl sm:text-5xl">
        Room not found.
      </h1>
      <p className="mt-3 max-w-md text-sm text-[#f5f3ef]/68">
        Return to the flagship showroom entrance or browse the Season 26
        archive.
      </p>
      <div className="mt-8 flex items-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-[#f5f3ef] px-6 py-2.5 font-display text-xs font-semibold tracking-[0.18em] text-[#0c0c0c] transition-opacity hover:opacity-90"
        >
          SHOWROOM
        </Link>
        <Link
          href="/archive"
          className="rounded-full border border-[#f5f3ef]/24 px-6 py-2.5 font-display text-xs tracking-[0.18em] text-[#f5f3ef] transition-colors hover:border-[#f5f3ef]"
        >
          ARCHIVE
        </Link>
      </div>
    </main>
  );
}
