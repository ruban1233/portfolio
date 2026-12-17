"use client";

import Image from "next/image";
import type { ProjectConfig } from "@/config/portfolio";

interface ProjectCardProps {
  project: ProjectConfig;
  onSelect: (project: ProjectConfig) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      className="group relative flex w-full flex-col overflow-hidden rounded-md border border-[#76222D] bg-[#080E15]/95 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF3045] hover:shadow-[0_0_20px_rgba(255,23,44,0.3)]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#030609]">
        <Image
          src={project.thumbnail}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 80vw, 240px"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030609] via-transparent to-transparent opacity-80" />
      </div>

      <div className="flex items-center justify-between gap-1.5 px-2 py-2">
        <span className="truncate text-[11px] font-medium text-[#F5F7FA] xl:text-[12.5px]">
          {project.title}
        </span>
      </div>
    </button>
  );
}
