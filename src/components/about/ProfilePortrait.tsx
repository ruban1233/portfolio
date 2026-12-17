"use client";

import Image from "next/image";
import { resumeData } from "@/data/resume";
import { HolographicRing } from "./HolographicRing";

export function ProfilePortrait() {
  return (
    <div className="relative mx-auto flex w-full max-w-[330px] items-center justify-center sm:max-w-[390px] lg:max-w-[470px] xl:max-w-[520px]">
      {/* Center Portrait Container preserving original identity, ring, and reflective floor */}
      <div className="relative aspect-[935/1024] w-full overflow-hidden rounded-2xl">
        <HolographicRing />

        <Image
          src={resumeData.identity.portraitSrc}
          alt={resumeData.identity.portraitAlt}
          width={935}
          height={1024}
          priority
          quality={95}
          sizes="(max-width: 640px) 330px, (max-width: 1024px) 390px, 520px"
          className="relative z-10 h-full w-full object-cover object-top select-none"
        />

        {/* Smooth peripheral edge feathering so portrait blends effortlessly into #05080D with zero box seam */}
        <div
          className="pointer-events-none absolute inset-0 z-20"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse 64% 68% at 50% 46%, transparent 50%, rgba(5, 8, 13, 0.78) 82%, #05080D 98%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-16 bg-gradient-to-b from-[#05080D] via-[#05080D]/55 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-[#05080D] via-[#05080D]/60 to-transparent"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
