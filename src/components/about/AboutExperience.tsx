"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { portfolioConfig } from "@/config/portfolio";
import { useAudio } from "@/context/AudioContext";
import {
  resumeData,
  type MagicBoxId,
  type MagicBoxMeta,
} from "@/data/resume";
import { audioEngine } from "@/lib/audioEngine";
import { Navbar } from "@/components/Navbar";
import { AboutActions } from "./AboutActions";
import { MagicBox } from "./MagicBox";
import { ProfileHighlights } from "./ProfileHighlights";
import { ProfilePortrait } from "./ProfilePortrait";

const MagicBoxPanel = dynamic(
  () => import("./MagicBoxPanel").then((mod) => mod.MagicBoxPanel),
  { ssr: false }
);

const LEFT_BOXES = resumeData.magicBoxes.filter((b) => b.side === "left");
const RIGHT_BOXES = resumeData.magicBoxes.filter((b) => b.side === "right");

const AMBIENT_PARTICLES = [
  { left: "14%", top: "24%", delay: "0s", color: "bg-[#FF1744]" },
  { left: "26%", top: "74%", delay: "1.1s", color: "bg-[#FF1744]" },
  { left: "78%", top: "28%", delay: "0.7s", color: "bg-[#00D9FF]" },
  { left: "86%", top: "68%", delay: "1.9s", color: "bg-[#00D9FF]" },
  { left: "44%", top: "18%", delay: "2.4s", color: "bg-[#00D9FF]" },
  { left: "60%", top: "82%", delay: "1.4s", color: "bg-[#FF1744]" },
];

interface AboutExperienceProps {
  resumeAvailable: boolean;
}

export function AboutExperience({ resumeAvailable }: AboutExperienceProps) {
  const { soundEnabled, markHomepageIntroHandled } = useAudio();
  const [activeBoxId, setActiveBoxId] = useState<MagicBoxId | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    markHomepageIntroHandled();
  }, [markHomepageIntroHandled]);

  const handleOpenBox = useCallback(
    (id: MagicBoxId, buttonEl?: HTMLButtonElement | null) => {
      if (buttonEl) {
        triggerRef.current = buttonEl;
      }
      const meta = resumeData.magicBoxes.find((b) => b.id === id);
      if (soundEnabled && meta) {
        audioEngine.unlockInGesture();
        audioEngine.playMagicUnlock(meta.theme);
      }
      setActiveBoxId(id);
    },
    [soundEnabled]
  );

  const handleCloseBox = useCallback(() => {
    setActiveBoxId(null);
  }, []);

  const handleReturnFocus = useCallback(() => {
    triggerRef.current?.focus();
  }, []);

  const activeBoxMeta: MagicBoxMeta | null =
    resumeData.magicBoxes.find((b) => b.id === activeBoxId) ?? null;

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#05080D] text-[#F8FAFC]">
      <Navbar items={portfolioConfig.navigation} activeSection="about" />

      {/* Subtle cinematic floor grid & red/cyan dual studio lighting */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-24 top-1/4 h-[420px] w-[420px] rounded-full bg-[#FF1744]/12 blur-[120px]" />
        <div className="absolute -right-24 top-1/3 h-[420px] w-[420px] rounded-full bg-[#00D9FF]/12 blur-[120px]" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#030609] via-[#05080D]/80 to-transparent" />
        <div className="absolute inset-x-0 bottom-20 h-px bg-gradient-to-r from-[#FF1744]/40 via-[#94A3B8]/20 to-[#00D9FF]/40" />

        {AMBIENT_PARTICLES.map((p, idx) => (
          <span
            key={idx}
            style={{ left: p.left, top: p.top, animationDelay: p.delay }}
            className={`animate-about-float absolute h-1 w-1 rounded-full opacity-55 ${p.color}`}
          />
        ))}
      </div>

      {/* Main Responsive Stage */}
      <main className="animate-hero-enter relative z-10 mx-auto flex min-h-screen w-full max-w-[1440px] flex-col justify-between px-4 pb-10 pt-22 sm:px-8 sm:pt-24 lg:px-10">
        {/* Top Developer Identity Header */}
        <header className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FF1744]/35 bg-[#101820]/85 px-3 py-1 backdrop-blur-md">
            <span className="font-mono text-xs font-bold text-[#FF1744]">
              &lt;/&gt;
            </span>
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#94A3B8]">
              {resumeData.identity.profileLabel}
            </span>
          </div>

          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-4xl lg:text-[42px]">
            {resumeData.identity.name}
          </h1>

          <p className="mt-1.5 text-sm font-medium text-[#00D9FF] sm:text-base">
            {resumeData.identity.designation}
          </p>

          <p className="mt-2 text-xs text-[#94A3B8] sm:text-sm">
            {resumeData.identity.instruction}
          </p>
        </header>

        {/* Unified Responsive Stage: Mobile/Tablet Portrait-Top + 2-Col Grid -> Desktop Left 4 Red | Center Portrait | Right 4 Cyan */}
        <section
          aria-label="Interactive Developer Profile Stage"
          className="relative my-5 w-full lg:my-6"
        >
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5 lg:grid-cols-[minmax(250px,300px)_minmax(380px,1fr)_minmax(250px,300px)] lg:items-center lg:gap-6 xl:gap-10">
            <div className="col-span-2 mb-3 flex justify-center lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:mb-0">
              <ProfilePortrait />
            </div>

            <div className="col-span-2 grid grid-cols-2 gap-2.5 sm:gap-3.5 lg:col-span-1 lg:col-start-1 lg:row-start-1 lg:flex lg:flex-col lg:gap-4">
              {LEFT_BOXES.map((box, idx) => (
                <MagicBox
                  key={box.id}
                  box={box}
                  isActive={activeBoxId === box.id}
                  floatIndex={idx}
                  onOpen={handleOpenBox}
                />
              ))}
            </div>

            <div className="col-span-2 grid grid-cols-2 gap-2.5 sm:gap-3.5 lg:col-span-1 lg:col-start-3 lg:row-start-1 lg:flex lg:flex-col lg:gap-4">
              {RIGHT_BOXES.map((box, idx) => (
                <MagicBox
                  key={box.id}
                  box={box}
                  isActive={activeBoxId === box.id}
                  floatIndex={idx + 1}
                  onOpen={handleOpenBox}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Bottom Profile Highlights + Action Controls */}
        <section aria-label="Highlights and Actions" className="space-y-5 pt-2">
          <ProfileHighlights />
          <AboutActions
            resumeAvailable={resumeAvailable}
            onOpenContact={() => handleOpenBox("contact")}
          />
        </section>
      </main>

      {/* Subtle grounded closing footer line preserving existing dark theme */}
      <footer className="relative z-10 border-t border-[#164659]/30 bg-[#030609]/80 px-4 py-4 text-center">
        <p className="font-mono text-[11px] tracking-[0.1em] text-[#94A3B8]">
          &lt;{portfolioConfig.brand.name}/&gt; — {resumeData.identity.name}{" "}
          {"//"} {resumeData.identity.profileLabel}
        </p>
      </footer>

      {activeBoxMeta && (
        <MagicBoxPanel
          key={activeBoxMeta.id}
          box={activeBoxMeta}
          onClose={handleCloseBox}
          onReturnFocus={handleReturnFocus}
        />
      )}
    </div>
  );
}
