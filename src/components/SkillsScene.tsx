"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { portfolioConfig, type ProjectConfig, type SkillModuleConfig } from "@/config/portfolio";
import { audioEngine } from "@/lib/audioEngine";
import { ProjectCarousel } from "./ProjectCarousel";
import { SkillCard } from "./SkillCard";
import { SystemSync } from "./SystemSync";

interface SkillsSceneProps {
  /** Normalized scroll progress [0..1] */
  progress: number;
  /** Overall visibility opacity [0..1] */
  opacity: number;
  onSelectProject: (project: ProjectConfig) => void;
}

export function SkillsScene({
  progress,
  opacity,
  onSelectProject,
}: SkillsSceneProps) {
  const [selectedSkill, setSelectedSkill] = useState<SkillModuleConfig | null>(
    null
  );

  // System Sync bar animates 0% -> 100% across progress 0.31 -> 0.49
  const syncPercent = Math.max(
    0,
    Math.min(100, ((progress - 0.31) / 0.18) * 100)
  );

  // Projects section fades cleanly in across progress 0.48 -> 0.57
  const projectsOpacity = Math.max(
    0,
    Math.min(1, (progress - 0.47) / 0.1)
  );

  const isInteractive = opacity > 0.25;

  const handleToggleSkill = (skill: SkillModuleConfig) => {
    audioEngine.playPulse(660);
    setSelectedSkill((prev) => (prev?.id === skill.id ? null : skill));
  };

  return (
    <section
      aria-label="Skills and Projects"
      className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
      style={{
        opacity,
        visibility: opacity <= 0.01 ? "hidden" : "visible",
      }}
    >
      {/* Center futuristic console positioned cleanly between developer and AI */}
      <div
        className={`relative w-[41vw] min-w-[500px] max-w-[1520px] space-y-4 px-2 xl:space-y-5 min-[2400px]:space-y-8 ${
          isInteractive ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <SystemSync percent={syncPercent} />

        {/* Four horizontal cyan skill modules */}
        <div className="grid grid-cols-4 gap-2.5 lg:gap-3.5">
          {portfolioConfig.skills.map((skill, idx) => {
            const threshold = 0.35 + idx * 0.036;
            const activated = progress >= threshold;
            return (
              <SkillCard
                key={skill.id}
                skill={skill}
                activated={activated}
                selected={selectedSkill?.id === skill.id}
                onSelect={handleToggleSkill}
              />
            );
          })}
        </div>

        {/* Lightweight interactive detail panel for clicked skill module */}
        {selectedSkill && (
          <div
            role="region"
            aria-label={`${selectedSkill.title} details`}
            className="rounded-md border border-[#00B9ED]/70 bg-[#080E15]/95 p-3.5 shadow-[0_0_24px_rgba(0,185,237,0.2)]"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#39D8FF]">
                  {selectedSkill.subtitle}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#B9C7D3] lg:text-[13px]">
                  {selectedSkill.summary}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSkill(null)}
                aria-label="Close skill details"
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded border border-[#164659] text-[#B9C7D3] hover:border-[#39D8FF] hover:text-[#F5F7FA]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <ul className="mt-2 space-y-1 text-[11px] text-[#B9C7D3] lg:text-xs">
              {selectedSkill.capabilities.map((cap) => (
                <li key={cap} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-[#39D8FF]" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {selectedSkill.stack.map((item) => (
                <span
                  key={item}
                  className="rounded border border-[#164659] bg-[#071B29] px-2 py-0.5 font-mono text-[10px] text-[#39D8FF]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        )}

        <ProjectCarousel
          heading={portfolioConfig.projectsHeading}
          projects={portfolioConfig.projects}
          opacity={projectsOpacity}
          onSelectProject={(project) => {
            audioEngine.playPulse(580);
            onSelectProject(project);
          }}
        />
      </div>
    </section>
  );
}
