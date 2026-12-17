"use client";

import { resumeData } from "@/data/resume";

export function ProfileHighlights() {
  return (
    <div
      aria-label="Profile highlights"
      className="mx-auto grid max-w-3xl grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3"
    >
      {resumeData.highlights.map((item) => {
        const isRed = item.accent === "red";
        return (
          <div
            key={`${item.label}-${item.sublabel}`}
            className={`group flex flex-col items-center justify-center rounded-lg border px-3 py-2 text-center backdrop-blur-md transition-colors ${
              isRed
                ? "border-[#FF1744]/35 bg-[#101820]/80 hover:border-[#FF1744]/75"
                : "border-[#00D9FF]/35 bg-[#101820]/80 hover:border-[#00D9FF]/75"
            }`}
          >
            <span
              className={`font-display text-sm font-bold tracking-tight sm:text-[15px] ${
                isRed ? "text-[#FF1744]" : "text-[#00D9FF]"
              }`}
            >
              {item.label}
            </span>
            <span className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#94A3B8]">
              {item.sublabel}
            </span>
          </div>
        );
      })}
    </div>
  );
}
