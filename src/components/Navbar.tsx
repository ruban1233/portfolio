"use client";

import Link from "next/link";
import { useState } from "react";
import { Home, Menu, User } from "lucide-react";
import { portfolioConfig, type NavItemConfig, type NavSectionId } from "@/config/portfolio";
import { useAudio } from "@/context/AudioContext";
import { AudioToggle } from "./AudioToggle";
import { MobileNavigation } from "./MobileNavigation";

interface NavbarProps {
  items: NavItemConfig[];
  activeSection: NavSectionId;
  onNavigate?: (item: NavItemConfig) => void;
}

export function Navbar({
  items,
  activeSection,
  onNavigate,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { markHomepageIntroHandled } = useAudio();
  const isHomeRoute = Boolean(onNavigate);

  return (
    <>
      <header className="safe-top fixed inset-x-0 top-0 z-40 border-b border-[#164659]/30 bg-[#030609]/65 backdrop-blur-md">
        <div className="flex h-16 w-full items-center justify-between px-4 sm:px-8 lg:px-[4.5vw]">
          {/* Left brand logo */}
          {isHomeRoute ? (
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.(items[0]);
              }}
              className="inline-flex items-center font-sans text-[17px] font-bold tracking-tight text-[#F5F7FA] transition-opacity hover:opacity-90 sm:text-[18px]"
            >
              <span className="text-[#FF172C]">&lt;</span>
              <span>{portfolioConfig.brand.name}</span>
              <span className="text-[#FF172C]">/&gt;</span>
            </a>
          ) : (
            <Link
              href="/"
              onClick={() => markHomepageIntroHandled()}
              className="inline-flex items-center font-sans text-[17px] font-bold tracking-tight text-[#F5F7FA] transition-opacity hover:opacity-90 sm:text-[18px]"
            >
              <span className="text-[#FF172C]">&lt;</span>
              <span>{portfolioConfig.brand.name}</span>
              <span className="text-[#FF172C]">/&gt;</span>
            </Link>
          )}

          {/* Centered navigation links */}
          <nav aria-label="Primary Navigation" className="hidden md:block">
            <ul className="flex items-center gap-7 lg:gap-9">
              {items.map((item) => {
                const isActive = item.id === activeSection;
                const linkClassName = `relative py-2 text-[15px] font-medium tracking-wide transition-colors duration-200 ${
                  isActive
                    ? "text-[#FF3045]"
                    : "text-[#B9C7D3] hover:text-[#F5F7FA]"
                }`;
                const underline = (
                  <span
                    className={`absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#FF172C] shadow-[0_0_8px_#FF172C] transition-all duration-300 ${
                      isActive
                        ? "scale-x-100 opacity-100"
                        : "scale-x-0 opacity-0"
                    }`}
                    aria-hidden="true"
                  />
                );

                if (item.id === "about") {
                  return (
                    <li key={item.id}>
                      <Link
                        href="/about"
                        onClick={() => markHomepageIntroHandled()}
                        aria-current={isActive ? "page" : undefined}
                        className={linkClassName}
                      >
                        {item.label}
                        {underline}
                      </Link>
                    </li>
                  );
                }

                if (!isHomeRoute) {
                  const targetHref =
                    item.id === "home" ? "/" : `/#${item.id}`;
                  return (
                    <li key={item.id}>
                      <Link
                        href={targetHref}
                        onClick={() => markHomepageIntroHandled()}
                        aria-current={isActive ? "page" : undefined}
                        className={linkClassName}
                      >
                        {item.label}
                        {underline}
                      </Link>
                    </li>
                  );
                }

                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate?.(item);
                      }}
                      aria-current={isActive ? "page" : undefined}
                      className={linkClassName}
                    >
                      {item.label}
                      {underline}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right controls: Mobile Home & About quick icons + Audio waveform + mobile menu button */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            {/* Direct Mobile Home Icon */}
            {isHomeRoute ? (
              <button
                type="button"
                onClick={() => onNavigate?.(items[0])}
                aria-label="Home"
                aria-current={activeSection === "home" ? "page" : undefined}
                title="Home"
                className={`flex h-9 w-9 items-center justify-center rounded-md border transition-colors md:hidden ${
                  activeSection === "home"
                    ? "border-[#FF172C]/80 bg-[#FF172C]/15 text-[#FF3045] shadow-[0_0_12px_rgba(255,23,44,0.28)]"
                    : "border-[#164659]/60 bg-[#080E15]/80 text-[#B9C7D3] hover:border-[#39D8FF] hover:text-[#F5F7FA]"
                }`}
              >
                <Home className="h-4 w-4" />
              </button>
            ) : (
              <Link
                href="/"
                onClick={() => markHomepageIntroHandled()}
                aria-label="Home"
                title="Home"
                className="flex h-9 w-9 items-center justify-center rounded-md border border-[#164659]/60 bg-[#080E15]/80 text-[#B9C7D3] transition-colors hover:border-[#39D8FF] hover:text-[#F5F7FA] md:hidden"
              >
                <Home className="h-4 w-4" />
              </Link>
            )}

            {/* Direct Mobile About Icon */}
            <Link
              href="/about"
              onClick={() => markHomepageIntroHandled()}
              aria-label="About"
              aria-current={activeSection === "about" ? "page" : undefined}
              title="About"
              className={`flex h-9 w-9 items-center justify-center rounded-md border transition-colors md:hidden ${
                activeSection === "about"
                  ? "border-[#FF172C]/80 bg-[#FF172C]/15 text-[#FF3045] shadow-[0_0_12px_rgba(255,23,44,0.28)]"
                  : "border-[#164659]/60 bg-[#080E15]/80 text-[#B9C7D3] hover:border-[#39D8FF] hover:text-[#F5F7FA]"
              }`}
            >
              <User className="h-4 w-4" />
            </Link>

            <AudioToggle />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className="flex h-9 w-9 items-center justify-center rounded-md border border-[#164659]/60 bg-[#080E15]/80 text-[#F5F7FA] transition-colors hover:border-[#39D8FF] md:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <MobileNavigation
        isOpen={mobileMenuOpen}
        activeSection={activeSection}
        items={items}
        onClose={() => setMobileMenuOpen(false)}
        onNavigate={onNavigate}
      />
    </>
  );
}
