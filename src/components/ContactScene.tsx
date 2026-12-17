"use client";

import { ArrowUpRight, Check } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { audioEngine } from "@/lib/audioEngine";
import { SocialButtons } from "./SocialButtons";

interface ContactSceneProps {
  /** Normalized scroll progress [0..1] */
  progress: number;
  /** Scene 3 visibility opacity [0..1] */
  opacity: number;
  onOpenContact: () => void;
}

export function ContactScene({
  progress,
  opacity,
  onOpenContact,
}: ContactSceneProps) {
  const isInteractive = opacity > 0.25;
  const slideOffset = (1 - opacity) * 20;

  return (
    <section
      aria-label="Contact and Closing"
      className="pointer-events-none absolute inset-0 z-20 flex items-center"
      style={{
        opacity,
        visibility: opacity <= 0.01 ? "hidden" : "visible",
      }}
    >
      <div className="flex w-full items-center justify-between px-6 sm:px-10 lg:px-[4.5vw]">
        {/* Left copy + buttons */}
        <div
          className={`max-w-[540px] xl:max-w-[600px] min-[2400px]:max-w-[920px] ${
            isInteractive ? "pointer-events-auto" : "pointer-events-none"
          }`}
          style={{ transform: `translate3d(0, ${slideOffset}px, 0)` }}
        >
          <h2 className="text-[44px] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#F5F7FA] lg:text-[52px] xl:text-[60px] min-[2400px]:text-[92px]">
            <span className="block">
              {portfolioConfig.contact.headlinePrefix}
            </span>
            <span className="block lg:whitespace-nowrap">
              {portfolioConfig.contact.headlineBreak}{" "}
              <span className="text-[#FF3045] drop-shadow-[0_0_16px_rgba(255,23,44,0.35)]">
                {portfolioConfig.contact.headlineHighlight}
              </span>
            </span>
          </h2>

          <p className="mt-4 max-w-[380px] text-[16px] leading-relaxed text-[#B9C7D3] lg:text-[18px] min-[2400px]:max-w-[620px] min-[2400px]:text-[28px]">
            {portfolioConfig.contact.subtitle}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                audioEngine.playPulse(600);
                onOpenContact();
              }}
              className="group inline-flex items-center gap-2 rounded-md bg-[#FF172C] px-5 py-3 text-[15px] font-semibold text-[#F5F7FA] shadow-[0_0_24px_rgba(255,23,44,0.48)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FF3045] hover:shadow-[0_0_32px_rgba(255,48,69,0.65)]"
            >
              <span>{portfolioConfig.contact.primaryCta}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </button>

            <SocialButtons
              links={portfolioConfig.contact.socialLinks}
              onUnconfiguredClick={onOpenContact}
              size="lg"
            />
          </div>
        </div>

        {/* Right sequential process checklist */}
        <ul
          aria-label="Engineering workflow"
          className={`flex flex-col gap-5 pr-2 lg:gap-6 lg:pr-6 ${
            isInteractive ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          {portfolioConfig.contact.processChecklist.map((step, idx) => {
            const threshold = 0.85 + idx * 0.032;
            const checked = progress >= threshold;
            return (
              <li
                key={step}
                className="flex items-center justify-end gap-5 transition-all duration-300"
                style={{
                  opacity: checked ? 1 : 0.35,
                  transform: `translate3d(${checked ? 0 : 14}px, 0, 0)`,
                }}
              >
                <span className="text-[19px] font-medium tracking-wide text-[#D4E1EC] lg:text-[22px] min-[2400px]:text-[34px]">
                  {step}
                </span>
                <span
                  aria-hidden="true"
                  className={`transition-all duration-300 ${
                    checked
                      ? "scale-100 text-[#FF172C] drop-shadow-[0_0_10px_rgba(255,23,44,0.85)]"
                      : "scale-75 text-[#76222D]/50"
                  }`}
                >
                  <Check className="h-5 w-5" strokeWidth={2.5} />
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
