"use client";

import { portfolioConfig } from "@/config/portfolio";

interface HologramCharacterProps {
  /** Normalized scroll progress [0..1] */
  progress: number;
  mouseOffset: { x: number; y: number };
}

/**
 * Subtle hardware-accelerated holographic scanlines, ceiling projection ring
 * illumination, and vertical beam continuity anchored over the AI character.
 */
export function HologramCharacter({
  progress,
  mouseOffset,
}: HologramCharacterProps) {
  // Visible across Scene 1 and Scene 2, fading gracefully into Scene 3 portal
  const visibility = Math.max(0, Math.min(1, 1 - (progress - 0.64) / 0.16));
  const shiftRight = Math.max(0, Math.min(1, (progress - 0.15) / 0.22));
  const leftPercent = 56 + shiftRight * 14;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 z-[6] overflow-hidden transition-opacity duration-200"
      style={{
        left: `${leftPercent}%`,
        width: "36%",
        opacity: visibility * 0.72,
        transform: `translate3d(${mouseOffset.x * 10}px, ${mouseOffset.y * 6}px, 0)`,
      }}
    >
      {/* Top ceiling projector rim aura */}
      <div className="animate-ring-pulse absolute left-1/2 top-[3%] h-24 w-[86%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,48,69,0.34)_0%,rgba(255,23,44,0.12)_52%,transparent_75%)]" />

      {/* Vertical holographic projection scanlines */}
      <div
        className="animate-scanlines absolute inset-x-[8%] inset-y-[-10%] opacity-40 mix-blend-screen"
        style={{
          backgroundImage: `url(${portfolioConfig.assets.desktop.scanlinePattern})`,
          backgroundRepeat: "repeat",
        }}
      />

      {/* Subtle vertical red laser beam highlights */}
      <div
        className="absolute inset-x-[12%] inset-y-0 opacity-35"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(255,23,44,0.16) 15%, transparent 34%, rgba(255,105,117,0.18) 54%, transparent 72%, rgba(255,23,44,0.14) 88%, transparent 100%)",
        }}
      />
    </div>
  );
}
