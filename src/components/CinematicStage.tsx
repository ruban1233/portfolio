"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  portfolioConfig,
  type NavItemConfig,
  type NavSectionId,
  type ProjectConfig,
} from "@/config/portfolio";
import { useAudio } from "@/context/AudioContext";
import { AutoIntroOverlay } from "./AutoIntroOverlay";
import { ContactModal } from "./ContactModal";
import { ContactScene } from "./ContactScene";
import { HeroScene } from "./HeroScene";
import { HologramCharacter } from "./HologramCharacter";
import { IntroModal, type IntroModalHandle } from "./IntroModal";
import { MobileExperience } from "./MobileExperience";
import { Navbar } from "./Navbar";
import { PortalScene } from "./PortalScene";
import { ProjectModal } from "./ProjectModal";
import { ScrollProgress } from "./ScrollProgress";
import { SkillsScene } from "./SkillsScene";

const HologramCanvas = dynamic(
  () => import("./HologramCanvas").then((mod) => mod.HologramCanvas),
  { ssr: false }
);

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

export function CinematicStage() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const introModalRef = useRef<IntroModalHandle | null>(null);

  const [progress, setProgress] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);
  const [activeSection, setActiveSection] = useState<NavSectionId>("home");
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  const {
    preferencesLoaded,
    homepageIntroHandled,
    markHomepageIntroHandled,
  } = useAudio();
  const [autoIntroVisible, setAutoIntroVisible] = useState(
    () => !homepageIntroHandled
  );
  const [introOpen, setIntroOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectConfig | null>(
    null
  );
  const [contactOpen, setContactOpen] = useState(false);

  const handleAutoIntroComplete = useCallback(() => {
    markHomepageIntroHandled();
    setAutoIntroVisible(false);
  }, [markHomepageIntroHandled]);
  const handleCloseIntroModal = useCallback(() => setIntroOpen(false), []);
  const handleWatchIntro = useCallback(() => {
    markHomepageIntroHandled();
    setAutoIntroVisible(false);
    // Invoke synchronously inside this click event before React opens the modal
    introModalRef.current?.startFromUserGesture();
    setIntroOpen(true);
  }, [markHomepageIntroHandled]);

  // Track viewport size & reduced motion preference
  useEffect(() => {
    const mqDesktop = window.matchMedia("(min-width: 1024px)");
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncEnv = () => {
      setIsDesktop(mqDesktop.matches);
      setReducedMotion(mqMotion.matches);
      setMounted(true);
    };
    syncEnv();

    mqDesktop.addEventListener("change", syncEnv);
    mqMotion.addEventListener("change", syncEnv);
    return () => {
      mqDesktop.removeEventListener("change", syncEnv);
      mqMotion.removeEventListener("change", syncEnv);
    };
  }, []);

  // Scroll smoothly to requested section when arriving via client-side hash link (e.g. from /about -> /#skills)
  useEffect(() => {
    if (!mounted) return;
    const rawHash = window.location.hash.replace("#", "") as NavSectionId;
    if (!rawHash || rawHash === "home") return;
    const targetItem = portfolioConfig.navigation.find((n) => n.id === rawHash);
    if (!targetItem) return;

    const raf = window.requestAnimationFrame(() => {
      if (isDesktop && !reducedMotion) {
        const st = triggerRef.current;
        if (st) {
          const y = st.start + (st.end - st.start) * targetItem.desktopProgress;
          window.scrollTo({ top: y, behavior: "smooth" });
        } else {
          const maxScroll =
            document.documentElement.scrollHeight - window.innerHeight;
          window.scrollTo({
            top: maxScroll * targetItem.desktopProgress,
            behavior: "smooth",
          });
        }
      } else {
        document
          .getElementById(targetItem.id)
          ?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
      }
    });

    return () => window.cancelAnimationFrame(raf);
  }, [mounted, isDesktop, reducedMotion]);

  // Subtle mouse-controlled parallax on desktop
  useEffect(() => {
    if (!isDesktop || reducedMotion) return;
    let rafId = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMove = (e: PointerEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          setMouseOffset({ x: targetX, y: targetY });
          rafId = 0;
        });
      }
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handleMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isDesktop, reducedMotion]);

  // Progressive asset preloading for Scene 2, Scene 3, turn sequence, and intro poster
  useEffect(() => {
    const preload = (src: string) => {
      const img = new window.Image();
      img.decoding = "async";
      img.src = src;
    };
    const timer = window.setTimeout(() => {
      preload(portfolioConfig.assets.desktop.scene2);
      preload(portfolioConfig.assets.desktop.scene3);
      preload(portfolioConfig.assets.desktop.introLastFrame);
      portfolioConfig.assets.turnSequence.forEach(preload);
    }, 400);
    return () => window.clearTimeout(timer);
  }, []);

  // GSAP ScrollTrigger pinned desktop timeline
  useEffect(() => {
    if (!isDesktop || reducedMotion || !trackRef.current) {
      triggerRef.current?.kill();
      triggerRef.current = null;
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const st = ScrollTrigger.create({
        trigger: trackRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.65,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          setProgress(p);

          if (p < 0.24) {
            setActiveSection("home");
          } else if (p < 0.38) {
            setActiveSection("about");
          } else if (p < 0.53) {
            setActiveSection("skills");
          } else if (p < 0.78) {
            setActiveSection("projects");
          } else {
            setActiveSection("contact");
          }
        },
      });
      triggerRef.current = st;
    }, trackRef);

    return () => {
      ctx.revert();
      triggerRef.current = null;
    };
  }, [isDesktop, reducedMotion]);

  // Mobile/reduced-motion active section observer
  useEffect(() => {
    if (isDesktop && !reducedMotion) return;
    const ids: NavSectionId[] = [
      "home",
      "about",
      "skills",
      "projects",
      "contact",
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id as NavSectionId);
          }
        });
      },
      { threshold: 0.35 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [isDesktop, reducedMotion]);

  const jumpToDesktopProgress = useCallback((targetProgress: number) => {
    const st = triggerRef.current;
    if (st) {
      const targetScroll = st.start + (st.end - st.start) * targetProgress;
      window.scrollTo({ top: targetScroll, behavior: "smooth" });
      return;
    }
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({
      top: maxScroll * targetProgress,
      behavior: "smooth",
    });
  }, []);

  const handleNavigate = useCallback(
    (item: NavItemConfig) => {
      if (isDesktop && !reducedMotion) {
        jumpToDesktopProgress(item.desktopProgress);
      } else {
        const el = document.getElementById(item.id);
        el?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
      }
    },
    [isDesktop, reducedMotion, jumpToDesktopProgress]
  );

  const handleJumpToExplore = useCallback(() => {
    if (isDesktop && !reducedMotion) {
      jumpToDesktopProgress(0.47);
    } else {
      document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" });
    }
  }, [isDesktop, reducedMotion, jumpToDesktopProgress]);

  // Compute synchronized cinematic layer opacities & video-style turn sequence
  const t12 = clamp01((progress - 0.15) / 0.2);
  const t23 = clamp01((progress - 0.65) / 0.2);

  // Smooth HD turn sequence scrubs cleanly across 0.14 -> 0.28 before settling into Scene 2
  const turnT = clamp01((progress - 0.14) / 0.14);
  const seqCount = portfolioConfig.assets.turnSequence.length;
  const seqPos = turnT * (seqCount - 1);
  const activeSeqIdx = Math.min(seqCount - 1, Math.floor(seqPos));
  const nextSeqIdx = Math.min(seqCount - 1, activeSeqIdx + 1);
  const seqBlend = seqPos - activeSeqIdx;
  const turnLayerIn = smoothstep(0.13, 0.17, progress);
  const turnLayerOut = 1 - smoothstep(0.25, 0.34, progress);
  const turnLayerOpacity = clamp01(Math.min(turnLayerIn, turnLayerOut));

  const scene1Opacity = clamp01(1 - smoothstep(0.14, 0.24, progress));
  const scene1Scale = 1 + clamp01(progress / 0.15) * 0.02 + t12 * 0.05;

  const scene2In = smoothstep(0.24, 0.34, progress);
  const scene2Out = 1 - smoothstep(0.15, 0.92, t23);
  const scene2Opacity = clamp01(Math.min(scene2In, scene2Out));
  const scene2Scale = 1.05 - scene2In * 0.05 - t23 * 0.05;

  const scene3Opacity = smoothstep(0.12, 0.86, t23);
  const scene3Scale = 1.08 - scene3Opacity * 0.08;

  const heroOpacity = clamp01(1 - (progress - 0.11) / 0.08);
  const heroOffsetX = -clamp01((progress - 0.11) / 0.08) * 38;

  const skillsIn = smoothstep(0.27, 0.35, progress);
  const skillsOut = clamp01(1 - t23 * 2.2);
  const skillsOpacity = clamp01(Math.min(skillsIn, skillsOut));

  const contactOpacity = smoothstep(0.8, 0.9, progress);

  return (
    <div className="relative min-h-screen bg-[#030609] text-[#F5F7FA]">
      <Navbar
        items={portfolioConfig.navigation}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      <main className="relative">
      {/* DESKTOP PINNED CINEMATIC SCROLL STAGE */}
      {isDesktop && !reducedMotion ? (
        <div
          ref={trackRef}
          className="relative hidden h-[5200px] lg:block"
          aria-label="Cinematic Portfolio Experience"
        >
          {/* Accessibility anchor targets positioned proportionally */}
          <div id="home" className="absolute top-0 h-1 w-1" aria-hidden="true" />
          <div
            id="about"
            className="absolute top-[34%] h-1 w-1"
            aria-hidden="true"
          />
          <div
            id="skills"
            className="absolute top-[47%] h-1 w-1"
            aria-hidden="true"
          />
          <div
            id="projects"
            className="absolute top-[62%] h-1 w-1"
            aria-hidden="true"
          />
          <div
            id="contact"
            className="absolute bottom-0 h-1 w-1"
            aria-hidden="true"
          />

          <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#030609]">
            {/* SCENE 1 BACKGROUND LAYER */}
            <div
              className="pointer-events-none absolute inset-0 will-change-transform"
              style={{
                opacity: scene1Opacity,
                transform: `scale(${scene1Scale}) translate3d(${mouseOffset.x * -6}px, ${mouseOffset.y * -4}px, 0)`,
                visibility: scene1Opacity <= 0.005 ? "hidden" : "visible",
              }}
            >
              <Image
                src={portfolioConfig.assets.desktop.scene1}
                alt="Santhas standing in a dark futuristic laboratory facing a crimson holographic AI character"
                fill
                priority
                quality={92}
                sizes="100vw"
                className="object-cover object-center"
              />
              {/* Subtle left dark contrast gradient for hero typography legibility */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#030609]/85 via-[#030609]/25 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030609]/70 via-transparent to-[#030609]/45" />
            </div>

            {/* HD VIDEO-STYLE SCROLL TURN SEQUENCE (Santhas turns toward camera) */}
            {turnLayerOpacity > 0.005 && (
              <div
                className="pointer-events-none absolute inset-0 will-change-transform"
                style={{
                  opacity: turnLayerOpacity,
                  transform: `scale(${1.015 + turnT * 0.03}) translate3d(${mouseOffset.x * -5}px, ${mouseOffset.y * -3}px, 0)`,
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={portfolioConfig.assets.turnSequence[activeSeqIdx]}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />
                {nextSeqIdx !== activeSeqIdx && seqBlend > 0.02 && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={portfolioConfig.assets.turnSequence[nextSeqIdx]}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full object-cover object-center"
                    style={{ opacity: seqBlend }}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#030609]/65 via-transparent to-[#030609]/45" />
              </div>
            )}

            {/* SCENE 2 BACKGROUND LAYER */}
            <div
              className="pointer-events-none absolute inset-0 will-change-transform"
              style={{
                opacity: scene2Opacity,
                transform: `scale(${scene2Scale}) translate3d(${mouseOffset.x * -5}px, ${mouseOffset.y * -3}px, 0)`,
                visibility: scene2Opacity <= 0.005 ? "hidden" : "visible",
              }}
            >
              <Image
                src={portfolioConfig.assets.desktop.scene2}
                alt="Close-up laboratory view with Santhas on the left and the crimson holographic AI on the right"
                fill
                quality={92}
                sizes="100vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030609]/65 via-transparent to-[#030609]/45" />
            </div>

            {/* SCENE 3 PORTAL BACKGROUND LAYER */}
            <div
              className="pointer-events-none absolute inset-0 will-change-transform"
              style={{
                opacity: scene3Opacity,
                transform: `scale(${scene3Scale}) translate3d(${mouseOffset.x * -5}px, ${mouseOffset.y * -3}px, 0)`,
                visibility: scene3Opacity <= 0.005 ? "hidden" : "visible",
              }}
            >
              <Image
                src={portfolioConfig.assets.desktop.scene3}
                alt="Santhas and the holographic AI standing in front of an illuminated circular red portal in a futuristic corridor"
                fill
                quality={92}
                sizes="100vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#030609]/70 via-transparent to-[#030609]/55" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030609]/60 via-transparent to-[#030609]/45" />
            </div>

            {/* DYNAMICALLY LOADED HOLOGRAM EFFECTS & WEBGL PARTICLES */}
            <HologramCharacter progress={progress} mouseOffset={mouseOffset} />
            <PortalScene opacity={scene3Opacity} mouseOffset={mouseOffset} />
            <HologramCanvas progress={progress} />

            {/* INTERACTIVE HTML/CSS FOREGROUND SCENES */}
            <HeroScene
              opacity={heroOpacity}
              offsetX={heroOffsetX}
              onExplore={() => jumpToDesktopProgress(0.47)}
              onWatchIntro={handleWatchIntro}
            />

            <SkillsScene
              progress={progress}
              opacity={skillsOpacity}
              onSelectProject={setSelectedProject}
            />

            <ContactScene
              progress={progress}
              opacity={contactOpacity}
              onOpenContact={() => setContactOpen(true)}
            />

            <ScrollProgress
              progress={progress}
              onJumpToScene={jumpToDesktopProgress}
            />
          </div>
        </div>
      ) : null}

      {/* REDUCED MOTION DESKTOP FALLBACK (when user prefers-reduced-motion) */}
      {isDesktop && reducedMotion && (
        <div className="hidden lg:block">
          <div id="home" className="relative h-screen w-full overflow-hidden">
            <Image
              src={portfolioConfig.assets.desktop.scene1}
              alt="Santhas Hero Scene"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#030609]/85 via-[#030609]/25 to-transparent" />
            <HeroScene
              opacity={1}
              offsetX={0}
              onExplore={() =>
                document
                  .getElementById("skills")
                  ?.scrollIntoView({ behavior: "auto" })
              }
              onWatchIntro={handleWatchIntro}
            />
          </div>

          <div
            id="skills"
            className="relative h-screen w-full overflow-hidden border-t border-[#164659]/40"
          >
            <div id="about" className="absolute top-0" />
            <div id="projects" className="absolute top-1/2" />
            <Image
              src={portfolioConfig.assets.desktop.scene2}
              alt="Santhas Skills and Projects Laboratory"
              fill
              sizes="100vw"
              className="object-cover"
            />
            <SkillsScene
              progress={0.62}
              opacity={1}
              onSelectProject={setSelectedProject}
            />
          </div>

          <div
            id="contact"
            className="relative h-screen w-full overflow-hidden border-t border-[#76222D]/40"
          >
            <Image
              src={portfolioConfig.assets.desktop.scene3}
              alt="Santhas Contact Portal Scene"
              fill
              sizes="100vw"
              className="object-cover"
            />
            <ContactScene
              progress={1}
              opacity={1}
              onOpenContact={() => setContactOpen(true)}
            />
          </div>
        </div>
      )}

      {/* DEDICATED MOBILE & PORTRAIT TABLET COMPOSITION */}
      {(!mounted || !isDesktop) && (
        <MobileExperience
          attachIds={mounted && !isDesktop}
          onWatchIntro={handleWatchIntro}
          onSelectProject={setSelectedProject}
          onOpenContact={() => setContactOpen(true)}
          onScrollToSection={(sectionId) =>
            document
              .getElementById(sectionId)
              ?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" })
          }
        />
      )}
      </main>

      {/* AUTO-PLAYING FULLSCREEN INTRO ON SITE LOAD (never replayed after SPA navigation from /about) */}
      {mounted &&
        preferencesLoaded &&
        autoIntroVisible &&
        !homepageIntroHandled &&
        !reducedMotion && (
        <AutoIntroOverlay
          isMobile={!isDesktop}
          onComplete={handleAutoIntroComplete}
        />
      )}

      {/* PRE-MOUNTED INTERACTIVE INTRO MODAL (video ready prior to Watch Intro click) */}
      <IntroModal
        ref={introModalRef}
        isOpen={introOpen}
        isMobile={mounted && !isDesktop}
        onClose={handleCloseIntroModal}
        onJumpToExplore={handleJumpToExplore}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestContact={() => setContactOpen(true)}
      />

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
