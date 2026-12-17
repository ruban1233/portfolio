"use client";

import type { CSSProperties } from "react";
import {
  Award,
  Briefcase,
  ChevronRight,
  Code2,
  GraduationCap,
  Layers,
  Mail,
  TrendingUp,
  User,
} from "lucide-react";
import type { MagicBoxId, MagicBoxMeta } from "@/data/resume";

interface MagicBoxProps {
  box: MagicBoxMeta;
  isActive: boolean;
  floatIndex: number;
  onOpen: (id: MagicBoxId, triggerEl: HTMLButtonElement) => void;
}

const BOX_ICONS: Record<MagicBoxId, typeof User> = {
  about: User,
  skills: Code2,
  experience: Briefcase,
  interests: TrendingUp,
  education: GraduationCap,
  projects: Layers,
  ncc: Award,
  contact: Mail,
};

const SPARK_VECTORS: { x: string; y: string }[] = [
  { x: "-26px", y: "-18px" },
  { x: "28px", y: "-22px" },
  { x: "-18px", y: "24px" },
  { x: "24px", y: "20px" },
  { x: "0px", y: "-30px" },
];

export function MagicBox({
  box,
  isActive,
  floatIndex,
  onOpen,
}: MagicBoxProps) {
  const Icon = BOX_ICONS[box.id];
  const isRed = box.theme === "red";
  const isRightSide = box.side === "right";

  return (
    <button
      type="button"
      data-magic-box={box.id}
      aria-expanded={isActive}
      aria-haspopup="dialog"
      onClick={(e) => onOpen(box.id, e.currentTarget)}
      className="group relative block w-full rounded-xl text-left focus-visible:outline-none"
    >
      <span
        style={{ animationDelay: `${floatIndex * 420}ms` }}
        className={`animate-about-float relative flex h-full min-h-[96px] w-full flex-col justify-between gap-2 overflow-hidden rounded-xl border p-3 backdrop-blur-md transition-all duration-300 sm:min-h-[68px] sm:flex-row sm:items-center sm:gap-3 sm:px-4 sm:py-3 ${
          isRed
            ? isActive
              ? "border-[#FF1744] bg-[#101820]/95 shadow-[0_0_28px_rgba(255,23,68,0.45),inset_0_0_18px_rgba(255,23,68,0.16)]"
              : "border-[#FF1744]/40 bg-[#101820]/80 shadow-[0_8px_24px_rgba(0,0,0,0.45)] group-hover:-translate-y-0.5 group-hover:border-[#FF1744]/90 group-hover:bg-[#101820]/95 group-hover:shadow-[0_0_24px_rgba(255,23,68,0.3)]"
            : isActive
              ? "border-[#00D9FF] bg-[#101820]/95 shadow-[0_0_28px_rgba(0,217,255,0.45),inset_0_0_18px_rgba(0,217,255,0.16)]"
              : "border-[#00D9FF]/40 bg-[#101820]/80 shadow-[0_8px_24px_rgba(0,0,0,0.45)] group-hover:-translate-y-0.5 group-hover:border-[#00D9FF]/90 group-hover:bg-[#101820]/95 group-hover:shadow-[0_0_24px_rgba(0,217,255,0.3)]"
        }`}
      >
        {/* Top chamfer accent corner line */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute top-0 h-[2px] w-12 transition-all duration-300 group-hover:w-20 ${
            isRightSide ? "right-3" : "left-3"
          } ${isRed ? "bg-[#FF1744]" : "bg-[#00D9FF]"}`}
        />

        {/* Luminous scan line sweeping across when selected/activated */}
        {isActive && (
          <span
            aria-hidden="true"
            className={`animate-scan-sweep pointer-events-none absolute inset-y-0 w-1/3 skew-x-12 ${
              isRed
                ? "bg-gradient-to-r from-transparent via-[#FF1744]/45 to-transparent"
                : "bg-gradient-to-r from-transparent via-[#00D9FF]/45 to-transparent"
            }`}
          />
        )}

        {/* Brief energy particles on open */}
        {isActive &&
          SPARK_VECTORS.map((vec, i) => (
            <span
              key={i}
              aria-hidden="true"
              style={
                {
                  "--spark-x": vec.x,
                  "--spark-y": vec.y,
                } as CSSProperties
              }
              className={`animate-energy-spark pointer-events-none absolute left-1/2 top-1/2 h-1.5 w-1.5 rounded-full ${
                isRed
                  ? "bg-[#FF1744] shadow-[0_0_8px_#FF1744]"
                  : "bg-[#00D9FF] shadow-[0_0_8px_#00D9FF]"
              }`}
            />
          ))}

        {/* Icon Badge (on mobile sits cleanly top-left with indicator on top-right) */}
        <span className="relative z-10 flex w-full items-center justify-between sm:w-auto">
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors sm:h-10 sm:w-10 ${
              isRed
                ? isActive
                  ? "border-[#FF1744] bg-[#FF1744]/20 text-[#FF1744]"
                  : "border-[#FF1744]/35 bg-[#05080D]/80 text-[#FF1744] group-hover:border-[#FF1744]/80"
                : isActive
                  ? "border-[#00D9FF] bg-[#00D9FF]/20 text-[#00D9FF]"
                  : "border-[#00D9FF]/35 bg-[#05080D]/80 text-[#00D9FF] group-hover:border-[#00D9FF]/80"
            }`}
          >
            <Icon className="h-[17px] w-[17px] sm:h-[18px] sm:w-[18px]" strokeWidth={1.9} />
          </span>

          <span className="flex items-center gap-1 sm:hidden">
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full ${
                isActive ? "opacity-100" : "opacity-70"
              } ${
                isRed
                  ? "bg-[#FF1744] shadow-[0_0_8px_#FF1744]"
                  : "bg-[#00D9FF] shadow-[0_0_8px_#00D9FF]"
              }`}
            />
            <ChevronRight className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
          </span>
        </span>

        {/* Title & micro-label (full width readable on mobile 2-col grid, no truncation) */}
        <span className="relative z-10 min-w-0 flex-1">
          <span className="block font-display text-[13px] font-semibold leading-snug tracking-wide text-[#F8FAFC] sm:truncate sm:text-[15px]">
            {box.title}
          </span>
          <span className="mt-0.5 block truncate font-mono text-[10px] tracking-[0.04em] text-[#94A3B8]">
            {box.shortSubtitle}
          </span>
        </span>

        {/* Desktop interactive indicator */}
        <span className="relative z-10 hidden items-center gap-1.5 sm:flex">
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full transition-transform duration-300 ${
              isActive ? "scale-125 opacity-100" : "opacity-65 group-hover:opacity-100"
            } ${
              isRed
                ? "bg-[#FF1744] shadow-[0_0_8px_#FF1744]"
                : "bg-[#00D9FF] shadow-[0_0_8px_#00D9FF]"
            }`}
          />
          <ChevronRight
            className={`h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 ${
              isActive
                ? isRed
                  ? "translate-x-0.5 text-[#FF1744]"
                  : "translate-x-0.5 text-[#00D9FF]"
                : "text-[#94A3B8]"
            }`}
            aria-hidden="true"
          />
        </span>
      </span>
    </button>
  );
}
