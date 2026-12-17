"use client";

export function HolographicRing() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-visible"
      aria-hidden="true"
    >
      {/* Dual-hemisphere ambient glow centered behind shoulders/chest */}
      <div className="absolute inset-x-0 top-[33%] flex -translate-y-1/2 items-center justify-center">
        <div className="relative flex aspect-square w-[114%] max-w-[420px] items-center justify-center">
          {/* Deep red & electric cyan studio halo */}
          <div className="absolute inset-2 -translate-x-8 rounded-full bg-[#FF1744]/26 blur-[58px]" />
          <div className="absolute inset-2 translate-x-8 rounded-full bg-[#00D9FF]/26 blur-[58px]" />

          {/* Stationary hemisphere red-left / cyan-right main glowing arcs + gentle pulse */}
          <svg
            viewBox="0 0 400 400"
            className="animate-ring-pulse h-full w-full"
            fill="none"
          >
            <defs>
              <filter id="neonGlowRed" x="-25%" y="-25%" width="150%" height="150%">
                <feGaussianBlur stdDeviation="4.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <filter id="neonGlowCyan" x="-25%" y="-25%" width="150%" height="150%">
                <feGaussianBlur stdDeviation="4.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Thick segmented neon red arc strictly on left side */}
            <path
              d="M 186 28 A 172 172 0 0 0 186 372"
              stroke="#FF1744"
              strokeWidth="6.5"
              strokeLinecap="round"
              strokeDasharray="96 24 54 22 76 42"
              filter="url(#neonGlowRed)"
            />

            {/* Thick segmented neon cyan arc strictly on right side */}
            <path
              d="M 214 28 A 172 172 0 0 1 214 372"
              stroke="#00D9FF"
              strokeWidth="6.5"
              strokeLinecap="round"
              strokeDasharray="90 24 58 20 74 42"
              filter="url(#neonGlowCyan)"
            />
          </svg>

          {/* Subtle rotating cyber tick track */}
          <svg
            viewBox="0 0 400 400"
            className="animate-about-ring-slow absolute h-full w-full opacity-70"
            fill="none"
          >
            <circle
              cx="200"
              cy="200"
              r="186"
              stroke="#94A3B8"
              strokeOpacity="0.2"
              strokeWidth="1.2"
              strokeDasharray="4 10"
            />
          </svg>

          {/* Counter-rotating inner precision reticle */}
          <svg
            viewBox="0 0 400 400"
            className="animate-about-ring-reverse absolute h-[76%] w-[76%] opacity-80"
            fill="none"
          >
            <circle
              cx="200"
              cy="200"
              r="158"
              stroke="#FF1744"
              strokeOpacity="0.45"
              strokeWidth="2"
              strokeDasharray="42 220"
            />
            <circle
              cx="200"
              cy="200"
              r="158"
              stroke="#00D9FF"
              strokeOpacity="0.45"
              strokeWidth="2"
              strokeDasharray="42 220"
              strokeDashoffset="132"
            />
            <circle
              cx="200"
              cy="200"
              r="142"
              stroke="#F8FAFC"
              strokeOpacity="0.14"
              strokeWidth="1"
              strokeDasharray="2 8"
            />
          </svg>
        </div>
      </div>

      {/* Subtle glowing red/cyan reflective floor light pillars at base */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32">
        <div className="absolute bottom-4 left-[18%] h-14 w-24 rounded-full bg-[#FF1744]/24 blur-[28px]" />
        <div className="absolute bottom-4 right-[18%] h-14 w-24 rounded-full bg-[#00D9FF]/24 blur-[28px]" />
        <div className="absolute inset-x-6 bottom-6 h-px bg-gradient-to-r from-transparent via-[#FF1744]/55 via-40% to-transparent" />
        <div className="absolute inset-x-6 bottom-6 h-px bg-gradient-to-r from-transparent via-[#00D9FF]/55 via-60% to-transparent" />
      </div>
    </div>
  );
}
