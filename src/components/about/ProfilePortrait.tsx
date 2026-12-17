"use client";

import Image from "next/image";
import { resumeData } from "@/data/resume";
import { HolographicRing } from "./HolographicRing";

export function ProfilePortrait() {
  return (
    <div className="relative mx-auto flex w-full max-w-[330px] items-center justify-center sm:max-w-[390px] lg:max-w-[460px] xl:max-w-[500px]">
      {/* Center Transparent Cutout Portrait over Animated Red & Cyan Holographic Ring */}
      <div className="relative aspect-[835/944] w-full overflow-visible">
        <HolographicRing />

        <Image
          src={resumeData.identity.portraitSrc}
          alt={resumeData.identity.portraitAlt}
          width={835}
          height={944}
          priority
          quality={95}
          sizes="(max-width: 640px) 330px, (max-width: 1024px) 390px, 500px"
          className="relative z-10 h-full w-full object-contain object-bottom drop-shadow-[0_18px_36px_rgba(0,0,0,0.85)] select-none"
        />
      </div>
    </div>
  );
}
