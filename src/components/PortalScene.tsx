"use client";

interface PortalSceneProps {
  /** Normalized Scene 3 visibility [0..1] */
  opacity: number;
  mouseOffset: { x: number; y: number };
}

/**
 * Subtle hardware-accelerated crimson portal ring aura & cyan core shimmer
 * calibrated to align with the central portal geometry in scene-3-portal.
 */
export function PortalScene({ opacity, mouseOffset }: PortalSceneProps) {
  if (opacity <= 0.02) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[7] overflow-hidden"
      style={{ opacity }}
    >
      {/* Portal energy halo centered at (55.86%, 44.5%) matching reference geometry */}
      <div
        className="animate-ring-pulse absolute h-[58vh] w-[58vh] rounded-full"
        style={{
          left: "55.86%",
          top: "44.5%",
          transform: `translate3d(calc(-50% + ${mouseOffset.x * 8}px), calc(-50% + ${mouseOffset.y * 5}px), 0)`,
          background:
            "radial-gradient(closest-side, rgba(0,185,237,0.16) 0%, rgba(0,185,237,0.03) 56%, rgba(255,23,44,0.20) 76%, rgba(255,48,69,0.06) 88%, transparent 100%)",
        }}
      />

      {/* Subtle crimson floor reflection pulse */}
      <div
        className="absolute bottom-0 left-[38%] h-[22vh] w-[36%] opacity-55"
        style={{
          background:
            "radial-gradient(ellipse at center bottom, rgba(255,23,44,0.22) 0%, rgba(0,185,237,0.08) 48%, transparent 78%)",
        }}
      />
    </div>
  );
}
