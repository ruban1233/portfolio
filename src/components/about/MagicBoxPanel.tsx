"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Activity,
  Award,
  BarChart3,
  Bot,
  Briefcase,
  CandlestickChart,
  Check,
  Code2,
  Coins,
  Copy,
  ExternalLink,
  GitBranch,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Phone,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  User,
  X,
} from "lucide-react";
import {
  resumeData,
  type MagicBoxId,
  type MagicBoxMeta,
  type SkillTechId,
} from "@/data/resume";
import { SocialIcon } from "@/components/SocialIcon";

interface MagicBoxPanelProps {
  box: MagicBoxMeta | null;
  onClose: () => void;
  onReturnFocus?: () => void;
}

function TechSkillIcon({ techId }: { techId: SkillTechId }) {
  switch (techId) {
    case "python":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <path
            d="M12 3c-3.2 0-3 1.4-3 1.4v2h6v1H7.5S4 7.1 4 11s2.6 4 2.6 4H9v-2.2s-.1-2.3 2.2-2.3h4.2s2.1.1 2.1-2V5.1S17.8 3 12 3Z"
            fill="#38BDF8"
          />
          <path
            d="M12 21c3.2 0 3-1.4 3-1.4v-2H9v-1h7.5s3.5.3 3.5-3.6-2.6-4-2.6-4H15v2.2s.1 2.3-2.2 2.3H8.6s-2.1-.1-2.1 2v3.4S6.2 21 12 21Z"
            fill="#FACC15"
          />
        </svg>
      );
    case "javascript":
      return (
        <span className="flex h-5 w-5 items-center justify-center rounded bg-[#F7DF1E] font-mono text-[10px] font-extrabold text-[#05080D]">
          JS
        </span>
      );
    case "html":
      return (
        <span className="flex h-5 w-5 items-center justify-center rounded bg-[#E34F26] font-mono text-[9px] font-extrabold text-[#F8FAFC]">
          H5
        </span>
      );
    case "css":
      return (
        <span className="flex h-5 w-5 items-center justify-center rounded bg-[#1572B6] font-mono text-[9px] font-extrabold text-[#F8FAFC]">
          CSS
        </span>
      );
    case "react":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#00D9FF]" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="currentColor" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.8"
            stroke="currentColor"
            strokeWidth="1.4"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.8"
            stroke="currentColor"
            strokeWidth="1.4"
            transform="rotate(120 12 12)"
          />
        </svg>
      );
    case "powerbi":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#F2C811]" fill="currentColor" aria-hidden="true">
          <rect x="4" y="13" width="3.5" height="7" rx="1" opacity="0.7" />
          <rect x="9.5" y="9" width="3.5" height="11" rx="1" opacity="0.88" />
          <rect x="15" y="4" width="3.8" height="16" rx="1" />
        </svg>
      );
    case "git":
      return <GitBranch className="h-4 w-4 text-[#F05032]" aria-hidden="true" />;
    case "github":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#F8FAFC]" fill="currentColor" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.56 9.56 0 0 1 12 6.84c.85 0 1.71.11 2.51.33 1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
        </svg>
      );
    case "dsa":
    case "algorithms":
      return <Layers className="h-4 w-4 text-[#00D9FF]" aria-hidden="true" />;
    case "options":
      return <CandlestickChart className="h-4 w-4 text-[#00D9FF]" aria-hidden="true" />;
    case "crypto":
      return <Coins className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />;
    case "risk":
      return <ShieldCheck className="h-4 w-4 text-[#FF1744]" aria-hidden="true" />;
  }
}

function PanelHeaderIcon({ id }: { id: MagicBoxId }) {
  const map: Record<MagicBoxId, typeof User> = {
    about: User,
    skills: Code2,
    experience: Briefcase,
    interests: TrendingUp,
    education: GraduationCap,
    projects: Layers,
    ncc: Award,
    contact: Mail,
  };
  const Icon = map[id];
  return <Icon className="h-5 w-5" aria-hidden="true" />;
}

export function MagicBoxPanel({
  box,
  onClose,
  onReturnFocus,
}: MagicBoxPanelProps) {
  const [closing, setClosing] = useState(false);
  const [copiedField, setCopiedField] = useState<
    "email" | "phone" | "instagram" | null
  >(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  const requestClose = useCallback(() => {
    if (closing) return;
    setClosing(true);
    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null;
      setClosing(false);
      onClose();
      onReturnFocus?.();
    }, 260);
  }, [closing, onClose, onReturnFocus]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!box) return;
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 60);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        requestClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [box, requestClose]);

  if (!box) return null;

  const isRed = box.theme === "red";

  const copyValue = async (
    field: "email" | "phone" | "instagram",
    val: string
  ) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedField(field);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedField(null);
      }, 1800);
    } catch {
      // Fallback ignored if clipboard permissions disabled
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="magic-box-panel-title"
      onClick={requestClose}
      className={`fixed inset-0 z-50 flex items-end justify-center bg-[#05080D]/45 backdrop-blur-[2px] transition-opacity duration-300 md:items-center md:p-6 ${
        closing ? "opacity-0" : "opacity-100"
      }`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative max-h-[90svh] w-full overflow-y-auto border bg-[#101820]/96 text-[#F8FAFC] shadow-[0_28px_90px_rgba(0,0,0,0.88)] transition-all duration-300 md:max-h-[90vh] md:max-w-[740px] md:rounded-2xl ${
          closing
            ? "translate-y-6 scale-95 opacity-0"
            : "animate-magic-adaptive rounded-t-2xl"
        } ${
          isRed
            ? "border-[#FF1744]/60 shadow-[0_0_48px_rgba(255,23,68,0.22)]"
            : "border-[#00D9FF]/60 shadow-[0_0_48px_rgba(0,217,255,0.22)]"
        }`}
      >
        {/* Mobile sheet drag handle indicator */}
        <div className="flex justify-center pt-2.5 md:hidden" aria-hidden="true">
          <span className="h-1 w-10 rounded-full bg-[#94A3B8]/40" />
        </div>

        {/* Top luminous border accent */}
        <div
          aria-hidden="true"
          className={`h-[2px] w-full ${
            isRed
              ? "bg-gradient-to-r from-transparent via-[#FF1744] to-transparent"
              : "bg-gradient-to-r from-transparent via-[#00D9FF] to-transparent"
          }`}
        />

        {/* Panel Header */}
        <div className="flex items-center justify-between border-b border-[#94A3B8]/15 px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-lg border ${
                isRed
                  ? "border-[#FF1744]/55 bg-[#FF1744]/15 text-[#FF1744]"
                  : "border-[#00D9FF]/55 bg-[#00D9FF]/15 text-[#00D9FF]"
              }`}
            >
              <PanelHeaderIcon id={box.id} />
            </span>
            <div>
              <p
                className={`font-mono text-[10px] uppercase tracking-[0.18em] ${
                  isRed ? "text-[#FF1744]" : "text-[#00D9FF]"
                }`}
              >
                {box.shortSubtitle}
              </p>
              <h2
                id="magic-box-panel-title"
                className="font-display text-lg font-bold tracking-tight text-[#F8FAFC] sm:text-xl"
              >
                {box.title}
              </h2>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={requestClose}
            aria-label={`Close ${box.title} panel`}
            className={`flex h-9 w-9 items-center justify-center rounded-lg border border-[#94A3B8]/25 bg-[#05080D]/80 text-[#94A3B8] transition-colors hover:text-[#F8FAFC] ${
              isRed ? "hover:border-[#FF1744]" : "hover:border-[#00D9FF]"
            }`}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Dynamic Module Content */}
        <div className="safe-bottom p-5 sm:p-6">
          {box.id === "about" && (
            <div className="space-y-4">
              <div>
                <p className="font-display text-xl font-extrabold tracking-wide text-[#F8FAFC]">
                  {resumeData.identity.name}
                </p>
                <p className="mt-1 text-sm font-medium text-[#FF1744]">
                  {resumeData.identity.aboutDesignation}
                </p>
              </div>
              <div className="relative overflow-hidden rounded-xl border border-[#FF1744]/35 bg-[#05080D]/80 p-4 sm:p-5">
                <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#94A3B8]">
                  Career Objective
                </p>
                <p className="text-sm leading-relaxed text-[#F8FAFC]/95 sm:text-[15px]">
                  {resumeData.about.careerObjective}
                </p>
              </div>
            </div>
          )}

          {box.id === "skills" && (
            <div className="space-y-4">
              {resumeData.skills.map((group, groupIdx) => (
                <div key={group.category} className="space-y-2">
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#94A3B8]">
                    {group.category}
                  </h3>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3">
                    {group.items.map((item, itemIdx) => {
                      const delayMs = (groupIdx * 3 + itemIdx) * 24;
                      return (
                        <div
                          key={item.name}
                          style={{ animationDelay: `${delayMs}ms` }}
                          className="animate-skill-card flex items-center gap-2.5 rounded-lg border border-[#FF1744]/30 bg-[#05080D]/85 px-3 py-2.5 transition-colors hover:border-[#FF1744]/80"
                        >
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#101820]">
                            <TechSkillIcon techId={item.techId} />
                          </span>
                          <span className="text-[13px] font-medium leading-tight text-[#F8FAFC]">
                            {item.name}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {box.id === "education" && (
            <ol className="relative space-y-5 border-l border-[#00D9FF]/35 pl-5">
              {resumeData.education.map((edu) => (
                <li key={`${edu.institution}-${edu.degreeOrLevel}`} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border border-[#00D9FF] bg-[#05080D] shadow-[0_0_10px_#00D9FF]"
                  />
                  <div className="rounded-xl border border-[#00D9FF]/25 bg-[#05080D]/80 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-base font-bold text-[#F8FAFC]">
                        {edu.institution}
                      </h3>
                      <span
                        className={`rounded border px-2 py-0.5 font-mono text-xs font-semibold ${
                          edu.highlightYear
                            ? "border-[#00D9FF]/60 bg-[#00D9FF]/15 text-[#00D9FF]"
                            : "border-[#94A3B8]/25 bg-[#101820] text-[#94A3B8]"
                        }`}
                      >
                        {edu.durationOrYear}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[#94A3B8]">{edu.degreeOrLevel}</p>
                    <p className="mt-2 font-mono text-xs uppercase tracking-[0.1em] text-[#94A3B8]">
                      {edu.metricLabel}:{" "}
                      <span
                        className={
                          edu.highlightMetric
                            ? "text-sm font-bold text-[#00D9FF]"
                            : "font-semibold text-[#F8FAFC]"
                        }
                      >
                        {edu.metricValue}
                      </span>
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          )}

          {box.id === "experience" && (
            <div className="space-y-4">
              {resumeData.experiences.map((exp, idx) => (
                <article
                  key={exp.id}
                  style={{ animationDelay: `${idx * 45}ms` }}
                  className={`animate-skill-card relative overflow-hidden rounded-xl border bg-[#05080D]/85 p-4 sm:p-5 ${
                    exp.isCurrent
                      ? "border-[#FF1744]/55 shadow-[0_0_24px_rgba(255,23,68,0.12)]"
                      : "border-[#FF1744]/30"
                  }`}
                >
                  {idx === 0 && (
                    <svg
                      viewBox="0 0 180 120"
                      className="pointer-events-none absolute -bottom-2 -right-2 h-28 w-40 text-[#FF1744] opacity-[0.06]"
                      fill="none"
                      aria-hidden="true"
                    >
                      <rect x="20" y="34" width="60" height="72" rx="8" stroke="currentColor" strokeWidth="2.5" />
                      <circle cx="50" cy="60" r="14" stroke="currentColor" strokeWidth="2" />
                      <path d="M80 70h42v36H80z" stroke="currentColor" strokeWidth="2" />
                      <path d="M122 50h36v56h-36z" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  )}

                  <div className="relative z-10 flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                          exp.isCurrent
                            ? "border-[#00D9FF]/50 bg-[#00D9FF]/12 text-[#00D9FF]"
                            : "border-[#FF1744]/45 bg-[#FF1744]/12 text-[#FF1744]"
                        }`}
                      >
                        <Briefcase className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-display text-base font-bold text-[#F8FAFC] sm:text-lg">
                          {exp.position}
                        </h3>
                        <p className="mt-0.5 text-sm font-medium text-[#FF1744]">
                          {exp.company} ·{" "}
                          <span className="text-[#F8FAFC]/80">
                            {exp.employmentType}
                          </span>
                        </p>
                      </div>
                    </div>

                    {exp.isCurrent && (
                      <span className="shrink-0 rounded-full border border-[#00D9FF]/55 bg-[#00D9FF]/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#00D9FF]">
                        Present
                      </span>
                    )}
                  </div>

                  <div className="relative z-10 mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-[#94A3B8]">
                    <span>{exp.duration}</span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#94A3B8]" />
                      <span>{exp.location}</span>
                    </span>
                  </div>

                  {exp.responsibilities && exp.responsibilities.length > 0 && (
                    <div className="relative z-10 mt-3.5 border-t border-[#94A3B8]/15 pt-3">
                      <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#94A3B8]">
                        Responsibilities
                      </p>
                      <ul className="space-y-1.5 text-xs leading-relaxed text-[#F8FAFC]/90 sm:text-sm">
                        {exp.responsibilities.map((resp) => (
                          <li key={resp} className="flex items-start gap-2.5">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF1744]" />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {exp.skills.length > 0 && (
                    <div className="relative z-10 mt-3.5 flex flex-wrap gap-1.5">
                      {exp.skills.map((skillLabel) => (
                        <span
                          key={skillLabel}
                          className="rounded-md border border-[#FF1744]/25 bg-[#101820] px-2.5 py-1 font-mono text-[11px] text-[#F8FAFC]/90"
                        >
                          {skillLabel}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}

          {box.id === "projects" && (
            <div className="space-y-4">
              {resumeData.projects.map((proj) => {
                const isBot = proj.iconType === "chatbot";
                return (
                  <article
                    key={proj.code}
                    className="rounded-xl border border-[#00D9FF]/30 bg-[#05080D]/85 p-4 sm:p-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#00D9FF]/45 bg-[#00D9FF]/12 text-[#00D9FF]">
                          {isBot ? (
                            <Bot className="h-5 w-5" />
                          ) : (
                            <ShieldAlert className="h-5 w-5" />
                          )}
                        </span>
                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#00D9FF]">
                            {proj.code}
                          </span>
                          <h3 className="font-display text-base font-bold text-[#F8FAFC] sm:text-lg">
                            {proj.title}
                          </h3>
                        </div>
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                      {proj.description}
                    </p>

                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {proj.features.map((feat) => (
                        <span
                          key={feat}
                          className="rounded-md border border-[#00D9FF]/25 bg-[#101820] px-2.5 py-1 text-xs text-[#F8FAFC]/90"
                        >
                          {feat}
                        </span>
                      ))}
                    </div>

                    {(proj.githubUrl || proj.liveUrl) && (
                      <div className="mt-4 flex flex-wrap gap-2.5">
                        {proj.githubUrl && (
                          <a
                            href={proj.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-md border border-[#00D9FF]/45 px-3 py-1.5 text-xs font-semibold text-[#F8FAFC]"
                          >
                            <ExternalLink className="h-3.5 w-3.5 text-[#00D9FF]" />
                            <span>GitHub</span>
                          </a>
                        )}
                        {proj.liveUrl && (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-md bg-[#00D9FF] px-3 py-1.5 text-xs font-semibold text-[#05080D]"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>Live Demo</span>
                          </a>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}

          {box.id === "interests" && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {resumeData.interests.map((interest, idx) => {
                const icons = {
                  python: Code2,
                  risk: ShieldAlert,
                  bi: BarChart3,
                  finance: Activity,
                } as const;
                const Icon = icons[interest.kind];
                return (
                  <div
                    key={interest.title}
                    className="flex flex-col justify-between rounded-xl border border-[#FF1744]/30 bg-[#05080D]/85 p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#FF1744]/40 bg-[#FF1744]/12 text-[#FF1744]">
                        <Icon className="h-4 w-4" />
                      </span>
                      {/* Minimal animated micro-chart bars */}
                      <div className="flex h-5 items-end gap-1" aria-hidden="true">
                        {[0.5, 0.85, 0.65, 1].map((scale, barIdx) => (
                          <span
                            key={barIdx}
                            style={{
                              height: `${Math.round(scale * 16)}px`,
                              animationDelay: `${(idx * 4 + barIdx) * 140}ms`,
                            }}
                            className="animate-chart-rise w-1 rounded-sm bg-[#FF1744]/70"
                          />
                        ))}
                      </div>
                    </div>
                    <p className="mt-3 text-sm font-medium leading-snug text-[#F8FAFC]">
                      {interest.title}
                    </p>
                  </div>
                );
              })}
            </div>
          )}

          {box.id === "ncc" && (
            <div className="relative overflow-hidden rounded-xl border border-[#00D9FF]/45 bg-gradient-to-br from-[#05080D] via-[#101820] to-[#05080D] p-5 sm:p-6">
              {/* Subtle Air Wing aircraft SVG silhouette */}
              <svg
                viewBox="0 0 200 120"
                className="pointer-events-none absolute -bottom-2 -right-3 h-32 w-48 text-[#00D9FF] opacity-[0.12]"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M182 32l-58 24-38-34-12 5 24 39-44 16-20-12-10 4 17 20-8 14 14-6 18 14 6-14 42-16 14 26 12-5-7-30 48-20c8-3 14-10 11-16-2-6-9-6-17-1Z" />
              </svg>

              <div className="relative z-10 flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#FBBF24]/55 bg-[#FBBF24]/15 text-[#FBBF24] shadow-[0_0_24px_rgba(251,191,36,0.22)]">
                  <Award className="h-6 w-6" />
                </span>
                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-[#FBBF24]/45 bg-[#FBBF24]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FBBF24]">
                    <Sparkles className="h-3 w-3" />
                    <span>{resumeData.ncc.activity}</span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#F8FAFC]">
                    Republic Day Camp Training 2
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                    {resumeData.ncc.achievement}
                  </p>
                </div>
              </div>
            </div>
          )}

          {box.id === "contact" && (
            <div className="space-y-4">
              <div className="rounded-xl border border-[#00D9FF]/30 bg-[#05080D]/85 p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#00D9FF]">
                  Direct Profile Contact
                </p>
                <p className="mt-1 font-display text-lg font-bold text-[#F8FAFC]">
                  {resumeData.contact.name}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex flex-col justify-between rounded-xl border border-[#00D9FF]/30 bg-[#05080D]/85 p-4">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#94A3B8]">
                      Email
                    </span>
                    <p className="mt-1 break-all text-sm font-semibold text-[#F8FAFC]">
                      {resumeData.contact.email}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <a
                      href={resumeData.contact.emailHref}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#FF1744] px-3 py-2 text-xs font-semibold text-[#F8FAFC] transition-colors hover:bg-[#ff2b54]"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Send Email</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => void copyValue("email", resumeData.contact.email)}
                      aria-label="Copy Email"
                      className="inline-flex items-center gap-1 rounded-lg border border-[#00D9FF]/45 bg-[#101820] px-3 py-2 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#00D9FF]"
                    >
                      {copiedField === "email" ? (
                        <Check className="h-3.5 w-3.5 text-[#00D9FF]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5 text-[#00D9FF]" />
                      )}
                      <span>{copiedField === "email" ? "Copied" : "Copy Email"}</span>
                    </button>
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-xl border border-[#00D9FF]/30 bg-[#05080D]/85 p-4">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#94A3B8]">
                      Phone
                    </span>
                    <p className="mt-1 text-sm font-semibold text-[#F8FAFC]">
                      {resumeData.contact.phone}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <a
                      href={resumeData.contact.phoneHref}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#00D9FF] px-3 py-2 text-xs font-semibold text-[#05080D] transition-colors hover:bg-[#38e2ff]"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      <span>Call Me</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => void copyValue("phone", resumeData.contact.phone)}
                      aria-label="Copy Phone Number"
                      className="inline-flex items-center gap-1 rounded-lg border border-[#00D9FF]/45 bg-[#101820] px-3 py-2 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#00D9FF]"
                    >
                      {copiedField === "phone" ? (
                        <Check className="h-3.5 w-3.5 text-[#00D9FF]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5 text-[#00D9FF]" />
                      )}
                      <span>
                        {copiedField === "phone" ? "Copied" : "Copy Phone Number"}
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between gap-3 rounded-xl border border-[#FF1744]/35 bg-[#05080D]/85 p-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#FF1744]/45 bg-[#FF1744]/12 text-[#FF1744]">
                    <SocialIcon id="instagram" className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#94A3B8]">
                      Instagram
                    </span>
                    <p className="mt-0.5 text-sm font-semibold text-[#F8FAFC]">
                      @{resumeData.contact.instagramHandle}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={resumeData.contact.instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#FF1744] px-3.5 py-2 text-xs font-semibold text-[#F8FAFC] transition-colors hover:bg-[#ff2b54] sm:flex-initial"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Open Instagram</span>
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      void copyValue(
                        "instagram",
                        resumeData.contact.instagramHref
                      )
                    }
                    aria-label="Copy Instagram Link"
                    className="inline-flex items-center gap-1 rounded-lg border border-[#FF1744]/45 bg-[#101820] px-3 py-2 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#FF1744]"
                  >
                    {copiedField === "instagram" ? (
                      <Check className="h-3.5 w-3.5 text-[#00D9FF]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 text-[#FF1744]" />
                    )}
                    <span>
                      {copiedField === "instagram" ? "Copied" : "Copy Link"}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
