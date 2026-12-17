"use client";

import type { SocialLinkConfig } from "@/config/portfolio";
import { audioEngine } from "@/lib/audioEngine";
import { SocialIcon } from "./SocialIcon";

interface SocialButtonsProps {
  links: SocialLinkConfig[];
  onUnconfiguredClick: () => void;
  size?: "md" | "lg";
}

export function SocialButtons({
  links,
  onUnconfiguredClick,
  size = "lg",
}: SocialButtonsProps) {
  const sizeClass =
    size === "lg"
      ? "h-11 w-11 rounded-md"
      : "h-10 w-10 min-[400px]:h-11 min-[400px]:w-11 sm:h-12 sm:w-12 rounded-lg";
  const baseClass = `flex shrink-0 ${sizeClass} items-center justify-center border border-[#76222D]/75 bg-[#080E15]/80 text-[#F5F7FA] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF3045] hover:text-[#FF3045] hover:shadow-[0_0_16px_rgba(255,23,44,0.28)]`;

  return (
    <>
      {links.map((social) => {
        if (social.href) {
          const isExternal = !social.href.startsWith("mailto:");
          return (
            <a
              key={social.id}
              href={social.href}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              onClick={() => audioEngine.playPulse(560)}
              aria-label={social.label}
              title={social.displayValue}
              className={baseClass}
            >
              <SocialIcon id={social.id} />
            </a>
          );
        }

        return (
          <button
            key={social.id}
            type="button"
            onClick={() => {
              audioEngine.playPulse(560);
              onUnconfiguredClick();
            }}
            aria-label={social.label}
            title={social.displayValue}
            className={baseClass}
          >
            <SocialIcon id={social.id} />
          </button>
        );
      })}
    </>
  );
}
