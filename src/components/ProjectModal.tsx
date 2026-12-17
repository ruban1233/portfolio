"use client";

import { useEffect } from "react";
import Image from "next/image";
import { ArrowUpRight, Code2, X } from "lucide-react";
import type { ProjectConfig } from "@/config/portfolio";

interface ProjectModalProps {
  project: ProjectConfig | null;
  onClose: () => void;
  onRequestContact: () => void;
}

export function ProjectModal({
  project,
  onClose,
  onRequestContact,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#030609]/85 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl overflow-hidden rounded-xl border border-[#76222D] bg-[#080E15] shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Preview Header */}
        <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#164659]/60 bg-[#030609]">
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 672px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080E15] via-transparent to-[#030609]/40" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-md border border-[#164659]/80 bg-[#030609]/80 text-[#F5F7FA] transition-colors hover:border-[#FF172C] hover:text-[#FF3045]"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="absolute bottom-4 left-5 right-5">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#39D8FF]">
              {project.category}
            </span>
            <h2
              id="project-modal-title"
              className="mt-1 text-2xl font-bold text-[#F5F7FA]"
            >
              {project.title}
            </h2>
          </div>
        </div>

        {/* Body */}
        <div className="space-y-5 p-6">
          <p className="text-[15px] leading-relaxed text-[#B9C7D3]">
            {project.summary}
          </p>

          <div>
            <h3 className="mb-2 font-mono text-xs uppercase tracking-[0.14em] text-[#8293A1]">
              Architecture & Capabilities
            </h3>
            <ul className="space-y-1.5 text-sm text-[#B9C7D3]">
              {project.architecture.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF172C]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded border border-[#164659] bg-[#071B29] px-2.5 py-1 font-mono text-xs text-[#39D8FF]"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#164659]/50 pt-4">
            <div className="flex flex-wrap items-center gap-2.5">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#FF172C] px-4 py-2 text-sm font-semibold text-[#F5F7FA] transition-colors hover:bg-[#FF3045]"
                >
                  <span>Live Preview</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onRequestContact();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#FF172C] px-4 py-2 text-sm font-semibold text-[#F5F7FA] shadow-[0_0_16px_rgba(255,23,44,0.35)] transition-colors hover:bg-[#FF3045]"
                >
                  <span>Request Demo</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              )}

              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#164659] bg-[#071B29] px-4 py-2 text-sm font-medium text-[#B9C7D3] transition-colors hover:border-[#00B9ED] hover:text-[#F5F7FA]"
                >
                  <Code2 className="h-4 w-4" />
                  <span>Source</span>
                </a>
              ) : (
                <span className="font-mono text-[11px] text-[#8293A1]">
                  Configurable in src/config/portfolio.ts
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
