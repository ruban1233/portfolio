"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Code2, Home, Layers, Mail, User, X } from "lucide-react";
import { portfolioConfig, type NavItemConfig, type NavSectionId } from "@/config/portfolio";
import { useAudio } from "@/context/AudioContext";

const NAV_ICONS: Record<NavSectionId, typeof Home> = {
  home: Home,
  about: User,
  skills: Code2,
  projects: Layers,
  contact: Mail,
};

interface MobileNavigationProps {
  isOpen: boolean;
  activeSection: NavSectionId;
  items: NavItemConfig[];
  onClose: () => void;
  onNavigate?: (item: NavItemConfig) => void;
}

export function MobileNavigation({
  isOpen,
  activeSection,
  items,
  onClose,
  onNavigate,
}: MobileNavigationProps) {
  const { markHomepageIntroHandled } = useAudio();
  const isHomeRoute = Boolean(onNavigate);
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 md:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      <div
        className="absolute inset-0 bg-[#030609]/85 backdrop-blur-sm"
        onClick={onClose}
      />
      <nav className="safe-top relative mx-4 mt-4 rounded-lg border border-[#164659] bg-[#080E15]/95 p-5 shadow-[0_16px_48px_rgba(0,0,0,0.75)]">
        <div className="mb-4 flex items-center justify-between border-b border-[#164659]/60 pb-3">
          <span className="font-sans text-base font-bold tracking-tight text-[#F5F7FA]">
            <span className="text-[#FF172C]">&lt;</span>
            {portfolioConfig.brand.name}
            <span className="text-[#FF172C]">/&gt;</span>
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="flex h-8 w-8 items-center justify-center rounded border border-[#164659]/80 text-[#B9C7D3] transition-colors hover:border-[#FF172C] hover:text-[#F5F7FA]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <ul className="flex flex-col gap-1">
          {items.map((item) => {
            const isActive = item.id === activeSection;
            const ItemIcon = NAV_ICONS[item.id];
            const itemClass = `flex w-full items-center justify-between rounded-md px-3 py-2.5 text-left text-[15px] font-medium transition-colors ${
              isActive
                ? "border border-[#76222D] bg-[#FF172C]/10 text-[#FF3045]"
                : "text-[#B9C7D3] hover:bg-[#071B29] hover:text-[#F5F7FA]"
            }`;
            const labelWithIcon = (
              <span className="flex items-center gap-2.5">
                <ItemIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </span>
            );
            const dot = isActive && (
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#FF172C] shadow-[0_0_8px_#FF172C]"
                aria-hidden="true"
              />
            );

            if (item.id === "about") {
              return (
                <li key={item.id}>
                  <Link
                    href="/about"
                    onClick={() => {
                      markHomepageIntroHandled();
                      onClose();
                    }}
                    className={itemClass}
                  >
                    {labelWithIcon}
                    {dot}
                  </Link>
                </li>
              );
            }

            if (!isHomeRoute) {
              return (
                <li key={item.id}>
                  <Link
                    href={item.id === "home" ? "/" : `/#${item.id}`}
                    onClick={() => {
                      markHomepageIntroHandled();
                      onClose();
                    }}
                    className={itemClass}
                  >
                    {labelWithIcon}
                    {dot}
                  </Link>
                </li>
              );
            }

            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate?.(item);
                    onClose();
                  }}
                  className={itemClass}
                >
                  {labelWithIcon}
                  {dot}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
