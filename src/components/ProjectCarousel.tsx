"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ProjectConfig } from "@/config/portfolio";
import { ProjectCard } from "./ProjectCard";

interface ProjectCarouselProps {
  heading: string;
  projects: ProjectConfig[];
  opacity: number;
  onSelectProject: (project: ProjectConfig) => void;
}

export function ProjectCarousel({
  heading,
  projects,
  opacity,
  onSelectProject,
}: ProjectCarouselProps) {
  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 3;
  const maxStart = Math.max(0, projects.length - visibleCount);

  const visibleProjects = Array.from(
    { length: Math.min(visibleCount, projects.length) },
    (_, i) => projects[(startIndex + i) % projects.length]
  );

  const handlePrev = () => {
    setStartIndex((prev) => (prev === 0 ? maxStart : prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev >= maxStart ? 0 : prev + 1));
  };

  return (
    <div
      className="w-full transition-opacity duration-200"
      style={{ opacity }}
    >
      <div className="mb-2.5 flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-[17px] font-bold tracking-tight text-[#F5F7FA] lg:text-[19px]">
          <span className="font-bold text-[#FF172C]" aria-hidden="true">
            /
          </span>
          <span>{heading}</span>
        </h2>

        {projects.length > visibleCount && (
          <span className="font-mono text-[11px] text-[#8293A1]">
            {startIndex + 1}–{Math.min(startIndex + visibleCount, projects.length)}{" "}
            / {projects.length}
          </span>
        )}
      </div>

      <div className="relative flex items-center gap-2">
        {projects.length > visibleCount && (
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous projects"
            className="flex h-8 w-7 shrink-0 items-center justify-center rounded border border-[#76222D]/60 bg-[#080E15]/80 text-[#FF3045] transition-colors hover:border-[#FF172C] hover:bg-[#FF172C]/15"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        )}

        <div className="grid flex-1 grid-cols-3 gap-2.5 lg:gap-3">
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={onSelectProject}
            />
          ))}
        </div>

        {projects.length > visibleCount && (
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next projects"
            className="flex h-8 w-7 shrink-0 items-center justify-center rounded border border-[#76222D]/60 bg-[#080E15]/80 text-[#FF3045] transition-colors hover:border-[#FF172C] hover:bg-[#FF172C]/15"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}
