"use client";

import { Code2, Cpu, Database, TrendingUp } from "lucide-react";
import type { SkillIconKey, SkillModuleConfig } from "@/config/portfolio";

interface SkillCardProps {
  skill: SkillModuleConfig;
  activated: boolean;
  selected: boolean;
  onSelect: (skill: SkillModuleConfig) => void;
}

const ICONS: Record<SkillIconKey, typeof Code2> = {
  code: Code2,
  cpu: Cpu,
  database: Database,
  trending: TrendingUp,
};

export function SkillCard({
  skill,
  activated,
  selected,
  onSelect,
}: SkillCardProps) {
  const Icon = ICONS[skill.icon];

  return (
    <button
      type="button"
      onClick={() => onSelect(skill)}
      aria-expanded={selected}
      className={`group relative flex flex-col items-center justify-center gap-2 rounded-md border bg-[#091C29]/90 px-2.5 py-3.5 text-center transition-all duration-300 lg:py-4 ${
        selected
          ? "border-[#39D8FF] shadow-[0_0_22px_rgba(57,216,255,0.35),inset_0_0_14px_rgba(0,185,237,0.18)]"
          : activated
            ? "border-[#00B9ED]/75 opacity-100 shadow-[0_0_16px_rgba(0,185,237,0.22),inset_0_0_12px_rgba(0,185,237,0.08)] hover:-translate-y-0.5 hover:border-[#39D8FF]"
            : "border-[#164659]/55 opacity-45 hover:border-[#00B9ED]/65 hover:opacity-85"
      }`}
    >
      <Icon
        className={`h-6 w-6 transition-transform duration-200 group-hover:scale-105 lg:h-7 lg:w-7 ${
          activated || selected
            ? "text-[#39D8FF] drop-shadow-[0_0_8px_rgba(0,185,237,0.55)]"
            : "text-[#00B9ED]/70"
        }`}
        strokeWidth={1.75}
      />
      <span className="text-[11px] font-medium leading-tight tracking-tight text-[#F5F7FA] sm:text-[12px] lg:text-[13px]">
        {skill.title}
      </span>
    </button>
  );
}
