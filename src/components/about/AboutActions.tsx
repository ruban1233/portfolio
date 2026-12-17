"use client";

import Link from "next/link";
import { ArrowLeft, Download, Mail } from "lucide-react";
import { useAudio } from "@/context/AudioContext";
import { resumeData } from "@/data/resume";

interface AboutActionsProps {
  resumeAvailable: boolean;
  onOpenContact: () => void;
}

export function AboutActions({
  resumeAvailable,
  onOpenContact,
}: AboutActionsProps) {
  const { markHomepageIntroHandled } = useAudio();

  return (
    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
      {resumeAvailable ? (
        <a
          href={resumeData.resumePdfUrl}
          download="SHANTHASHRUBAN_T_Resume.pdf"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#00D9FF]/50 bg-[#101820]/90 px-5 py-2.5 text-sm font-semibold text-[#F8FAFC] shadow-[0_0_20px_rgba(0,217,255,0.16)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00D9FF] hover:shadow-[0_0_26px_rgba(0,217,255,0.32)]"
        >
          <Download className="h-4 w-4 text-[#00D9FF]" />
          <span>Download Resume</span>
        </a>
      ) : null}

      <button
        type="button"
        onClick={onOpenContact}
        className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#FF1744] px-5 py-2.5 text-sm font-semibold text-[#F8FAFC] shadow-[0_0_24px_rgba(255,23,68,0.42)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ff2b54] hover:shadow-[0_0_30px_rgba(255,23,68,0.62)]"
      >
        <Mail className="h-4 w-4" />
        <span>Contact Me</span>
      </button>

      <Link
        href="/"
        onClick={() => markHomepageIntroHandled()}
        className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#94A3B8]/35 bg-[#101820]/85 px-5 py-2.5 text-sm font-semibold text-[#F8FAFC] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F8FAFC]/65 hover:bg-[#101820]"
      >
        <ArrowLeft className="h-4 w-4 text-[#94A3B8]" />
        <span>Back to Home</span>
      </Link>
    </div>
  );
}
