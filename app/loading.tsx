export default function Loading() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading Kinetic Atelier"
      className="flex min-h-screen items-center justify-center bg-[#0c0c0c] text-[#f5f3ef]"
    >
      <div className="flex flex-col items-center gap-3">
        <span className="h-6 w-[1px] animate-pulse bg-[#f5f3ef]/45" />
        <span className="font-display text-[11px] tracking-[0.26em] text-[#f5f3ef]/60">
          KINETIC ATELIER
        </span>
      </div>
    </main>
  );
}
