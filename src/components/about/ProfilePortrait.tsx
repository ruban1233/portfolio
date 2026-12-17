"use client";

import Image from "next/image";
import { resumeData } from "@/data/resume";
import { HolographicRing } from "./HolographicRing";

export function ProfilePortrait() {
  return (
    <div className="relative mx-auto flex w-full max-w-[270px] items-center justify-center sm:max-w-[310px] lg:max-w-[315px] xl:max-w-[345px]">
      {/* Center High-Resolution Cutout Portrait over Animated Red & Cyan Holographic Ring */}
      <div className="relative aspect-[941/1672] w-full overflow-visible">
        <HolographicRing />

        <Image
          src={resumeData.identity.portraitSrc}
          alt={resumeData.identity.portraitAlt}
          width={941}
          height={1672}
          priority
          quality={95}
          sizes="(max-width: 640px) 270px, (max-width: 1024px) 310px, 345px"
          className="relative z-10 h-full w-full object-contain object-bottom drop-shadow-[0_18px_36px_rgba(0,0,0,0.85)] select-none"
        />
      </div>
    </div>
  );
}
