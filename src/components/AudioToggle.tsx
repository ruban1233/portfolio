"use client";

import { useAudio } from "@/context/AudioContext";

const BAR_HEIGHTS = [8, 16, 12, 20, 14, 18, 10, 15, 9];

export function AudioToggle() {
  const { isAudible, soundEnabled, autoplayBlocked, toggleSound } = useAudio();

  const label = isAudible
    ? "Turn AI assistant sound off"
    : soundEnabled && autoplayBlocked
      ? "Unmute AI assistant sound"
      : "Turn AI assistant sound on";

  return (
    <button
      type="button"
      data-audio-toggle="true"
      onClick={toggleSound}
      aria-pressed={isAudible}
      aria-label={label}
      title={label}
      className={`group relative flex h-9 items-center gap-0.5 rounded-md border px-2.5 transition-colors duration-200 ${
        isAudible
          ? "border-[#76222D] bg-[#080E15]/90 text-[#FF3045] shadow-[0_0_14px_rgba(255,23,44,0.28)]"
          : "border-[#164659]/50 bg-[#030609]/60 text-[#B9C7D3] hover:border-[#39D8FF]/60 hover:text-[#F5F7FA]"
      }`}
    >
      <span className="flex h-5 items-center gap-[2px]" aria-hidden="true">
        {BAR_HEIGHTS.map((height, idx) => (
          <span
            key={idx}
            className={`w-[2px] rounded-full transition-all duration-300 ${
              isAudible
                ? "animate-wave-bar bg-[#FF3045]"
                : "bg-current opacity-65 group-hover:opacity-100"
            }`}
            style={{
              height: `${isAudible ? height : Math.max(4, Math.round(height * 0.55))}px`,
              animationDelay: `${idx * 90}ms`,
            }}
          />
        ))}
      </span>
      <span className="sr-only">
        {isAudible ? "AI assistant sound enabled" : "AI assistant sound muted"}
      </span>
    </button>
  );
}
