"use client";

import Image from "next/image";
import { resumeData } from "@/data/resume";
import { HolographicRing } from "./HolographicRing";

export function ProfilePortrait() {
  return (
    <div className="relative mx-auto flex w-full max-w-[275px] items-center justify-center sm:max-w-[320px] lg:max-w-[340px] xl:max-w-[380px]">
      {/* Exact transparent studio cutout rendered cleanly without lossy recompression */}
      <div className="relative aspect-[941/1672] w-full overflow-visible">
        <HolographicRing />

        <Image
          src={resumeData.identity.portraitSrc}
          alt={resumeData.identity.portraitAlt}
          width={941}
          height={1672}
          priority
          unoptimized
          sizes="(max-width: 640px) 275px, (max-width: 1024px) 320px, 380px"
          className="relative z-10 h-full w-full object-contain object-bottom drop-shadow-[0_18px_36px_rgba(0,0,0,0.85)] select-none"
        />
      </div>
    </div>
  );
}
