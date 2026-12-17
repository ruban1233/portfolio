"use client";

export function HolographicRing() {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-[37.5%] flex -translate-y-1/2 items-center justify-center overflow-hidden"
      aria-hidden="true"
    >
      {/* Ambient left-red and right-cyan studio glow aligned strictly behind ring center */}
      <div className="relative flex aspect-square w-[74%] max-w-[360px] items-center justify-center">
        <div className="absolute inset-0 -translate-x-5 rounded-full bg-[#FF1744]/16 blur-[52px]" />
        <div className="absolute inset-0 translate-x-5 rounded-full bg-[#00D9FF]/16 blur-[52px]" />

        {/* Outer rotating segmented dual-tone ring matching artwork ring radius */}
        <svg
          viewBox="0 0 400 400"
          className="animate-about-ring-slow h-full w-full opacity-60"
          fill="none"
        >
          <defs>
            <linearGradient id="aboutRingGrad" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#FF1744" stopOpacity="0.9" />
              <stop offset="46%" stopColor="#FF1744" stopOpacity="0.15" />
              <stop offset="54%" stopColor="#00D9FF" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#00D9FF" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          <circle
            cx="200"
            cy="200"
            r="172"
            stroke="url(#aboutRingGrad)"
            strokeWidth="1.4"
            strokeDasharray="40 18 14 22"
          />
          <circle
            cx="200"
            cy="200"
            r="186"
            stroke="#94A3B8"
            strokeOpacity="0.14"
            strokeWidth="1"
            strokeDasharray="3 11"
          />
        </svg>

        {/* Inner counter-rotating subtle tick halo */}
        <svg
          viewBox="0 0 400 400"
          className="animate-about-ring-reverse absolute h-[84%] w-[84%] opacity-50"
          fill="none"
        >
          <circle
            cx="200"
            cy="200"
            r="164"
            stroke="#FF1744"
            strokeOpacity="0.3"
            strokeWidth="1.4"
            strokeDasharray="56 220"
          />
          <circle
            cx="200"
            cy="200"
            r="164"
            stroke="#00D9FF"
            strokeOpacity="0.3"
            strokeWidth="1.4"
            strokeDasharray="56 220"
            strokeDashoffset="140"
          />
        </svg>
      </div>
    </div>
  );
}
