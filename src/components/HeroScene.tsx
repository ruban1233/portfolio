"use client";

import Link from "next/link";
import { ArrowUpRight, ChevronDown, Play } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { audioEngine } from "@/lib/audioEngine";

interface HeroSceneProps {
  /** Opacity controlled by scroll timeline [0..1] */
  opacity: number;
  /** Horizontal slide during scroll transition out */
  offsetX: number;
  onScrollNext: () => void;
  onWatchIntro: () => void;
}

export function HeroScene({
  opacity,
  offsetX,
  onScrollNext,
  onWatchIntro,
}: HeroSceneProps) {
  const isInteractive = opacity > 0.25;

  return (
    <section
      aria-label="Hero Introduction"
      className="pointer-events-none absolute inset-0 z-20 flex items-center"
      style={{
        opacity,
        transform: `translate3d(${offsetX}px, 0, 0)`,
        visibility: opacity <= 0.01 ? "hidden" : "visible",
      }}
    >
      {/* Left 30% hero text column */}
      <div className="w-full px-6 sm:px-10 lg:px-[4.5vw]">
        <div
          className={`max-w-[390px] xl:max-w-[440px] min-[2400px]:max-w-[780px] ${
            isInteractive ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <p className="animate-hero-enter text-[24px] font-normal leading-snug tracking-tight text-[#B9C7D3] lg:text-[28px] 2xl:text-[34px] min-[2400px]:text-[44px]">
            {portfolioConfig.hero.greeting}
          </p>

          <h1
            className="animate-hero-enter mt-1 text-[48px] font-extrabold leading-[1.03] tracking-[-0.03em] text-[#F5F7FA] lg:text-[60px] xl:text-[66px] 2xl:text-[76px] min-[2400px]:text-[112px]"
            style={{ animationDelay: "70ms" }}
          >
            {portfolioConfig.hero.name}
          </h1>

          <p
            className="animate-hero-enter mt-2 font-mono text-[12px] font-medium tracking-[0.04em] text-[#39D8FF] lg:text-[13px] xl:text-[14px] 2xl:text-[16px] min-[2400px]:text-[24px]"
            style={{ animationDelay: "105ms" }}
          >
            {portfolioConfig.hero.credential}
          </p>

          <p
            className="animate-hero-enter mt-2 text-[24px] font-bold leading-tight tracking-[-0.02em] text-[#FF3045] drop-shadow-[0_0_16px_rgba(255,23,44,0.35)] lg:text-[28px] 2xl:text-[32px] min-[2400px]:text-[46px]"
            style={{ animationDelay: "145ms" }}
          >
            {portfolioConfig.hero.role}
          </p>

          <p
            className="animate-hero-enter mt-3.5 max-w-[360px] text-[16px] leading-relaxed text-[#B9C7D3] lg:text-[18px] 2xl:text-[20px] min-[2400px]:max-w-[620px] min-[2400px]:text-[28px]"
            style={{ animationDelay: "195ms" }}
          >
            {portfolioConfig.hero.tagline}
          </p>

          <div
            className="animate-hero-enter mt-6 flex flex-wrap items-center gap-3.5"
            style={{ animationDelay: "245ms" }}
          >
            <Link
              href="/about"
              onClick={() => audioEngine.playPulse(540)}
              className="group inline-flex items-center gap-2 rounded-md bg-[#FF172C] px-5 py-3 text-[15px] font-semibold text-[#F5F7FA] shadow-[0_0_24px_rgba(255,23,44,0.48)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FF3045] hover:shadow-[0_0_32px_rgba(255,48,69,0.65)]"
            >
              <span>{portfolioConfig.hero.primaryCta}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>

            <button
              type="button"
              onClick={onWatchIntro}
              className="inline-flex items-center gap-2 rounded-md border border-[#8293A1]/50 bg-[#080E15]/80 px-5 py-3 text-[15px] font-semibold text-[#F5F7FA] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00B9ED] hover:bg-[#071B29]/90"
            >
              <span>{portfolioConfig.hero.secondaryCta}</span>
              <Play className="h-3.5 w-3.5 text-[#F5F7FA]" />
            </button>
          </div>
        </div>
      </div>

      {/* Right-edge vertical scroll indicator */}
      <button
        type="button"
        onClick={onScrollNext}
        aria-label="Scroll down to next scene"
        className={`absolute bottom-10 right-6 flex flex-col items-center gap-2 text-[#B9C7D3] transition-opacity duration-300 hover:text-[#F5F7FA] lg:right-10 ${
          isInteractive ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div className="flex h-10 w-6 justify-center rounded-full border border-[#B9C7D3]/60 bg-[#030609]/60 p-1.5">
          <span className="animate-scroll-bob h-2 w-1 rounded-full bg-[#F5F7FA]" />
        </div>
        <span className="font-mono text-[11px] tracking-[0.18em] text-[#B9C7D3]">
          Scroll
        </span>
        <div className="flex flex-col -space-y-2 text-[#8293A1]">
          <ChevronDown className="h-3.5 w-3.5" />
          <ChevronDown className="h-3.5 w-3.5 text-[#FF3045]" />
        </div>
      </button>
    </section>
  );
}
