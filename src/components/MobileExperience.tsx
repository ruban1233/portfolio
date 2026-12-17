"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Play, X } from "lucide-react";
import {
  portfolioConfig,
  type ProjectConfig,
  type SkillModuleConfig,
} from "@/config/portfolio";
import { audioEngine } from "@/lib/audioEngine";
import { ProjectCard } from "./ProjectCard";
import { SkillCard } from "./SkillCard";
import { SocialButtons } from "./SocialButtons";
import { SystemSync } from "./SystemSync";

interface MobileExperienceProps {
  onWatchIntro: () => void;
  onSelectProject: (project: ProjectConfig) => void;
  onOpenContact: () => void;
  attachIds?: boolean;
}

export function MobileExperience({
  onWatchIntro,
  onSelectProject,
  onOpenContact,
  attachIds = true,
}: MobileExperienceProps) {
  const [selectedSkill, setSelectedSkill] = useState<SkillModuleConfig | null>(
    null
  );

  return (
    <div className="lg:hidden">
      {/* MOBILE SCENE 1: HERO */}
      <section
        id={attachIds ? "home" : undefined}
        className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-[#030609] pb-10 pt-20"
      >
        <div className="absolute inset-0">
          <Image
            src={portfolioConfig.assets.mobile.scene1}
            alt="Santhas standing opposite the crimson holographic AI assistant inside a futuristic laboratory"
            fill
            priority
            sizes="100vw"
            className="object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030609] via-[#030609]/65 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-xl px-5 sm:px-8">
          <p className="text-[20px] font-normal text-[#B9C7D3]">
            {portfolioConfig.hero.greeting}
          </p>
          <h1 className="mt-0.5 text-[42px] font-extrabold leading-[1.04] tracking-[-0.03em] text-[#F5F7FA] sm:text-[52px]">
            {portfolioConfig.hero.name}
          </h1>
          <p className="mt-1.5 font-mono text-[12px] font-medium tracking-[0.03em] text-[#39D8FF] sm:text-[13px]">
            {portfolioConfig.hero.credential}
          </p>
          <p className="mt-1.5 text-[22px] font-bold text-[#FF3045] sm:text-[26px]">
            {portfolioConfig.hero.role}
          </p>
          <p className="mt-2.5 max-w-md text-[15px] leading-relaxed text-[#B9C7D3] sm:text-[17px]">
            {portfolioConfig.hero.tagline}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link
              href="/about"
              onClick={() => audioEngine.playPulse(540)}
              className="inline-flex items-center gap-2 rounded-md bg-[#FF172C] px-5 py-2.5 text-sm font-semibold text-[#F5F7FA] shadow-[0_0_20px_rgba(255,23,44,0.45)] transition-colors hover:bg-[#FF3045]"
            >
              <span>{portfolioConfig.hero.primaryCta}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={onWatchIntro}
              className="inline-flex items-center gap-2 rounded-md border border-[#8293A1]/50 bg-[#080E15]/85 px-4 py-2.5 text-sm font-semibold text-[#F5F7FA] transition-colors hover:border-[#00B9ED]"
            >
              <span>{portfolioConfig.hero.secondaryCta}</span>
              <Play className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* MOBILE SCENE 2: ABOUT, SKILLS & PROJECTS */}
      <section
        id={attachIds ? "about" : undefined}
        className="relative scroll-mt-16 overflow-hidden border-t border-[#164659]/35 bg-[#030609] pb-14 pt-16"
      >
        {/* Portrait laboratory visual header */}
        <div className="relative h-[265px] w-full overflow-hidden sm:h-[360px]">
          <Image
            src={portfolioConfig.assets.mobile.scene2}
            alt="Santhas facing the holographic AI assistant across the dark laboratory interface"
            fill
            sizes="100vw"
            className="object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030609] via-transparent to-[#030609]/40" />
        </div>

        <div
          id={attachIds ? "skills" : undefined}
          className="relative z-10 mx-auto mt-1 w-full max-w-xl scroll-mt-20 space-y-6 px-5 sm:px-8"
        >
          <SystemSync percent={100} />

          {/* Two-column compact skill cards on mobile */}
          <div className="grid grid-cols-2 gap-3">
            {portfolioConfig.skills.map((skill) => (
              <SkillCard
                key={skill.id}
                skill={skill}
                activated
                selected={selectedSkill?.id === skill.id}
                onSelect={(item) => {
                  audioEngine.playPulse(660);
                  setSelectedSkill((prev) =>
                    prev?.id === item.id ? null : item
                  );
                }}
              />
            ))}
          </div>

          {selectedSkill && (
            <div className="rounded-md border border-[#00B9ED]/70 bg-[#080E15]/95 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#39D8FF]">
                    {selectedSkill.subtitle}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#B9C7D3]">
                    {selectedSkill.summary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedSkill(null)}
                  aria-label="Close skill details"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded border border-[#164659] text-[#B9C7D3]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {selectedSkill.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-[#164659] bg-[#071B29] px-2 py-0.5 font-mono text-[10px] text-[#39D8FF]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Swipeable horizontal project cards */}
          <div id={attachIds ? "projects" : undefined} className="pt-2">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-lg font-bold text-[#F5F7FA]">
                <span className="text-[#FF172C]">/</span>
                <span>{portfolioConfig.projectsHeading}</span>
              </h2>
              <span className="font-mono text-[11px] text-[#8293A1]">
                Swipe &rarr;
              </span>
            </div>

            <div className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8">
              {portfolioConfig.projects.map((project) => (
                <div
                  key={project.id}
                  className="w-[78%] shrink-0 snap-start sm:w-[48%]"
                >
                  <ProjectCard
                    project={project}
                    onSelect={(item) => {
                      audioEngine.playPulse(580);
                      onSelectProject(item);
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MOBILE SCENE 3: PORTAL & CONTACT (Matched to Portrait Reference) */}
      <section
        id={attachIds ? "contact" : undefined}
        className="safe-bottom relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#030609] pb-7 pt-20"
      >
        {/* Upper Block: Scene Badge, Label, Heading, Description (strictly 7% horizontal padding) */}
        <div className="relative z-10 w-full px-[7%]">
          <span className="inline-block rounded border border-[#76222D] bg-[#2D080D]/85 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.06em] text-[#E8AEB4] sm:text-[11px]">
            SCENE 3 – LAST PAGE
          </span>
          <p className="mt-1.5 text-[13px] font-medium tracking-wide text-[#D9E2EC] sm:text-[14px]">
            Contact / Closing
          </p>

          <h2 className="mt-3.5 text-[28px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#F5F7FA] min-[390px]:text-[31px] min-[420px]:text-[34px] sm:mt-4 sm:text-[42px]">
            <span className="block">
              {portfolioConfig.contact.headlinePrefix}
            </span>
            <span className="block whitespace-nowrap">
              {portfolioConfig.contact.headlineBreak}{" "}
              <span className="text-[#FF172C] drop-shadow-[0_0_16px_rgba(255,23,44,0.4)]">
                {portfolioConfig.contact.headlineHighlight}
              </span>
            </span>
          </h2>

          <p className="mt-2.5 max-w-[270px] text-[14px] leading-snug text-[#C8D3DC] sm:max-w-sm sm:text-[16px]">
            {portfolioConfig.contact.subtitle}
          </p>
        </div>

        {/* Center Portal & Characters Stage (unobstructed full-body proportions + floor reflections) */}
        <div className="relative z-0 mx-auto my-1 aspect-[9/10] w-full max-w-[540px] shrink-0 overflow-hidden sm:aspect-[9/10]">
          <Image
            src={portfolioConfig.assets.mobile.scene3}
            alt="Santhas and the holographic AI standing before the glowing red circular portal"
            fill
            sizes="(max-width: 640px) 100vw, 540px"
            className="object-cover object-[50%_66%]"
          />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#030609] to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#030609] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-12 bg-gradient-to-r from-[#030609] to-transparent sm:block" />
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-12 bg-gradient-to-l from-[#030609] to-transparent sm:block" />
        </div>

        {/* Bottom Block: Clean 2x2 Process Checklist + Single-Row Contact & Social Buttons */}
        <div className="relative z-10 w-full px-[7%] pt-1">
          <ul
            aria-label="Engineering workflow"
            className="mb-4 grid w-full max-w-[320px] grid-cols-2 gap-x-6 gap-y-2 sm:mb-5 sm:max-w-[380px] sm:gap-y-2.5"
          >
            {portfolioConfig.contact.processChecklist.map((step) => (
              <li
                key={step}
                className="flex items-center gap-2.5 text-[15px] font-medium text-[#C8D3DC] sm:text-[17px]"
              >
                <span>{step}</span>
                <Check
                  className="h-4 w-4 shrink-0 text-[#FF172C] drop-shadow-[0_0_8px_rgba(255,23,44,0.85)]"
                  strokeWidth={2.5}
                />
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => {
                audioEngine.playPulse(600);
                onOpenContact();
              }}
              className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-lg bg-[#FF172C] px-3.5 text-[13px] font-semibold text-[#F5F7FA] shadow-[0_0_20px_rgba(255,23,44,0.48)] transition-colors hover:bg-[#FF3045] min-[400px]:h-11 min-[400px]:px-4 min-[400px]:text-[14px] sm:h-12 sm:px-5 sm:text-[15px]"
            >
              <span>{portfolioConfig.contact.primaryCta}</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>

            <SocialButtons
              links={portfolioConfig.contact.socialLinks}
              onUnconfiguredClick={onOpenContact}
              size="md"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
