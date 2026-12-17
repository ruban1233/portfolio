"use client";

interface ScrollProgressProps {
  /** Normalized scroll progress [0..1] */
  progress: number;
  onJumpToScene: (targetProgress: number) => void;
}

const CHAPTERS = [
  { label: "01", title: "Hero", target: 0 },
  { label: "02", title: "Lab", target: 0.48 },
  { label: "03", title: "Portal", target: 0.96 },
];

export function ScrollProgress({
  progress,
  onJumpToScene,
}: ScrollProgressProps) {
  const pct = Math.round(Math.max(0, Math.min(1, progress)) * 100);

  return (
    <aside
      aria-label="Scene timeline progress"
      className="fixed bottom-4 left-1/2 z-30 hidden -translate-x-1/2 items-center gap-3 rounded-full border border-[#164659]/55 bg-[#030609]/75 px-3.5 py-1.5 backdrop-blur-sm lg:flex"
    >
      <div className="flex items-center gap-2.5">
        {CHAPTERS.map((ch, idx) => {
          const isCurrent =
            (idx === 0 && progress < 0.25) ||
            (idx === 1 && progress >= 0.25 && progress < 0.78) ||
            (idx === 2 && progress >= 0.78);
          return (
            <button
              key={ch.label}
              type="button"
              onClick={() => onJumpToScene(ch.target)}
              className={`font-mono text-[11px] tracking-wider transition-colors ${
                isCurrent
                  ? "text-[#FF3045]"
                  : "text-[#8293A1] hover:text-[#F5F7FA]"
              }`}
            >
              {ch.label} {ch.title}
            </button>
          );
        })}
      </div>

      <div className="h-1 w-24 overflow-hidden rounded-full bg-[#071B29]">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#FF172C] to-[#FF6975] transition-[width] duration-100"
          style={{ width: `${pct}%` }}
        />
      </div>

      <span className="w-8 text-right font-mono text-[11px] text-[#B9C7D3]">
        {pct}%
      </span>
    </aside>
  );
}
