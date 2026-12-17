"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, Volume2, VolumeX } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { useAudio } from "@/context/AudioContext";
import { audioEngine } from "@/lib/audioEngine";

interface AutoIntroOverlayProps {
  isMobile: boolean;
  onComplete: () => void;
}

function isNotAllowedPlaybackError(err: unknown): boolean {
  if (!err || typeof err !== "object") return false;
  const name = (err as { name?: unknown }).name;
  return name === "NotAllowedError";
}

export function AutoIntroOverlay({
  isMobile,
  onComplete,
}: AutoIntroOverlayProps) {
  const {
    soundEnabled,
    isAudible,
    autoplayBlocked,
    setUserSoundPreference,
    setAutoplayBlocked,
    acquireVideoChannel,
  } = useAudio();

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const voiceButtonRef = useRef<HTMLButtonElement | null>(null);
  const skipButtonRef = useRef<HTMLButtonElement | null>(null);
  const soundEnabledRef = useRef(soundEnabled);
  const autoplayBlockedRef = useRef(autoplayBlocked);
  const prevSoundEnabledRef = useRef<boolean | null>(null);
  const unlockStartedRef = useRef(false);
  const cleanupGestureRef = useRef<(() => void) | null>(null);
  const onCompleteRef = useRef(onComplete);

  const [exiting, setExiting] = useState(false);
  const [progressPct, setProgressPct] = useState(0);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    autoplayBlockedRef.current = autoplayBlocked;
  }, [autoplayBlocked]);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const videoSrc = isMobile
    ? portfolioConfig.assets.videos.mobile
    : portfolioConfig.assets.videos.desktop;
  const posterSrc = isMobile
    ? portfolioConfig.assets.videos.posterMobile
    : portfolioConfig.assets.videos.posterDesktop;

  const dismiss = useCallback(() => {
    if (exiting) return;
    setExiting(true);
    const vid = videoRef.current;
    if (vid) vid.pause();
    cleanupGestureRef.current?.();
    cleanupGestureRef.current = null;
    // Clicking Skip is a valid user activation: resume Web Audio immediately
    // and clear transient autoplay-block flag without altering saved preference.
    autoplayBlockedRef.current = false;
    setAutoplayBlocked(false);
    if (soundEnabledRef.current) {
      audioEngine.unlockInGesture();
    }
    window.setTimeout(() => {
      onCompleteRef.current();
    }, 300);
  }, [exiting, setAutoplayBlocked]);

  const dismissRef = useRef(dismiss);
  useEffect(() => {
    dismissRef.current = dismiss;
  }, [dismiss]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [dismiss]);

  // Register exclusive spoken video audio channel while overlay is mounted
  useEffect(() => {
    const release = acquireVideoChannel();
    return release;
  }, [acquireVideoChannel]);

  // Sync muted & defaultMuted strictly with user preference (never muting merely because autoplay blocked paused start)
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (prevSoundEnabledRef.current === soundEnabled) return;
    prevSoundEnabledRef.current = soundEnabled;
    vid.defaultMuted = !soundEnabled;
    vid.muted = !soundEnabled;
    if (soundEnabled) {
      vid.volume = 1;
    }
  }, [soundEnabled]);

  const handleVoiceClick = useCallback(() => {
    const vid = videoRef.current;
    if (soundEnabledRef.current && autoplayBlockedRef.current) {
      cleanupGestureRef.current?.();
      cleanupGestureRef.current = null;
      unlockStartedRef.current = true;
      autoplayBlockedRef.current = false;
      prevSoundEnabledRef.current = true;
      audioEngine.unlockInGesture();
      setAutoplayBlocked(false);
      if (vid) {
        vid.defaultMuted = false;
        vid.muted = false;
        vid.volume = 1;
        vid.currentTime = 0;
        setProgressPct(0);
        void vid.play().catch(() => {
          unlockStartedRef.current = false;
        });
      }
      return;
    }

    const nextEnabled = !soundEnabledRef.current;
    prevSoundEnabledRef.current = nextEnabled;
    if (nextEnabled) {
      audioEngine.unlockInGesture();
    }
    if (vid) {
      vid.defaultMuted = !nextEnabled;
      vid.muted = !nextEnabled;
      if (nextEnabled) {
        vid.volume = 1;
        if (vid.paused && !vid.ended) {
          void vid.play();
        }
      }
    }
    setUserSoundPreference(nextEnabled);
  }, [setAutoplayBlocked, setUserSoundPreference]);

  // Initialize playback once per source mount respecting user's saved preference
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    let cancelled = false;
    unlockStartedRef.current = false;

    const attachVoiceUnlock = () => {
      const unlockAndStartWithVoice = (ev: Event) => {
        if (ev instanceof KeyboardEvent) {
          if (
            ev.key === "Escape" ||
            ev.key === "Tab" ||
            ev.metaKey ||
            ev.ctrlKey ||
            ev.altKey
          ) {
            return;
          }
        }
        const target = ev.target as Node | null;
        if (
          target &&
          (voiceButtonRef.current?.contains(target) ||
            skipButtonRef.current?.contains(target))
        ) {
          return;
        }
        // Only start audible playback if user's saved preference is ON
        if (!soundEnabledRef.current) return;
        const el = videoRef.current;
        if (!el) return;
        // Avoid double-invocation across touchend + click for the same physical tap
        if (unlockStartedRef.current && !el.paused && !el.muted) return;

        unlockStartedRef.current = true;
        autoplayBlockedRef.current = false;
        prevSoundEnabledRef.current = true;
        audioEngine.unlockInGesture();
        el.defaultMuted = false;
        el.muted = false;
        el.volume = 1;
        el.currentTime = 0;
        setProgressPct(0);
        setAutoplayBlocked(false);

        const p = el.play();
        if (p && typeof p.then === "function") {
          p.then(() => {
            cleanupGestureRef.current?.();
            cleanupGestureRef.current = null;
          }).catch(() => {
            unlockStartedRef.current = false;
            autoplayBlockedRef.current = true;
            setAutoplayBlocked(true);
          });
        } else {
          cleanupGestureRef.current?.();
          cleanupGestureRef.current = null;
        }
      };

      window.addEventListener("click", unlockAndStartWithVoice, {
        capture: true,
        passive: true,
      });
      window.addEventListener("touchend", unlockAndStartWithVoice, {
        capture: true,
        passive: true,
      });
      window.addEventListener("keydown", unlockAndStartWithVoice, {
        capture: true,
        passive: true,
      });
      cleanupGestureRef.current = () => {
        window.removeEventListener("click", unlockAndStartWithVoice, {
          capture: true,
        });
        window.removeEventListener("touchend", unlockAndStartWithVoice, {
          capture: true,
        });
        window.removeEventListener("keydown", unlockAndStartWithVoice, {
          capture: true,
        });
      };
    };

    const startPlayback = async () => {
      vid.currentTime = 0;
      setProgressPct(0);

      // If user explicitly saved sound OFF, play silently without unmuting
      if (!soundEnabledRef.current) {
        prevSoundEnabledRef.current = false;
        vid.defaultMuted = true;
        vid.muted = true;
        setAutoplayBlocked(false);
        try {
          await vid.play();
        } catch {
          if (!cancelled) dismissRef.current();
        }
        return;
      }

      // User preference is ON -> enforce audible configuration BEFORE calling play()
      prevSoundEnabledRef.current = true;
      vid.defaultMuted = false;
      vid.muted = false;
      vid.volume = 1;

      try {
        await vid.play();
        if (!cancelled) {
          autoplayBlockedRef.current = false;
          setAutoplayBlocked(false);
        }
      } catch (err) {
        if (cancelled) return;
        // Identify genuine autoplay policy block (or conservative WebKit/Gecko block)
        // and hold paused on opening frame 0:00 instead of silently playing dialogue!
        if (isNotAllowedPlaybackError(err) || err instanceof DOMException) {
          vid.pause();
          vid.currentTime = 0;
          vid.defaultMuted = false;
          vid.muted = false;
          vid.volume = 1;
          setProgressPct(0);
          autoplayBlockedRef.current = true;
          setAutoplayBlocked(true);
          attachVoiceUnlock();
        } else {
          dismissRef.current();
        }
      }
    };

    void startPlayback();

    return () => {
      cancelled = true;
      cleanupGestureRef.current?.();
      cleanupGestureRef.current = null;
    };
  }, [videoSrc, setAutoplayBlocked]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Cinematic Intro Video"
      className={`fixed inset-0 z-50 flex flex-col justify-between overflow-hidden bg-[#030609] transition-opacity duration-300 ${
        exiting ? "pointer-events-none opacity-0" : "opacity-100"
      } ${soundEnabled && autoplayBlocked ? "cursor-pointer" : ""}`}
    >
      {/* Crisp blur-free video layer */}
      <video
        ref={videoRef}
        src={videoSrc}
        poster={posterSrc}
        playsInline
        preload="auto"
        onEnded={dismiss}
        onTimeUpdate={(e) => {
          const v = e.currentTarget;
          if (v.duration > 0) {
            setProgressPct(Math.min(100, (v.currentTime / v.duration) * 100));
          }
        }}
        className={`absolute inset-0 h-full w-full object-center ${
          isMobile ? "object-contain" : "object-cover"
        }`}
      />

      {/* Top Bar: Brand + Skip Intro Button */}
      <div className="safe-top relative z-10 flex items-center justify-between px-5 pt-4 sm:px-8 sm:pt-6">
        <span className="font-sans text-base font-bold tracking-tight text-[#F5F7FA] sm:text-lg">
          <span className="text-[#FF172C]">&lt;</span>
          {portfolioConfig.brand.name}
          <span className="text-[#FF172C]">/&gt;</span>
        </span>

        <button
          ref={skipButtonRef}
          data-skip-intro="true"
          type="button"
          onClick={dismiss}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[#76222D] bg-[#080E15]/90 px-4 py-2 text-sm font-semibold text-[#F5F7FA] shadow-[0_0_20px_rgba(255,23,44,0.28)] transition-all hover:border-[#FF3045] hover:bg-[#FF172C]"
        >
          <span>Skip Intro</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {/* Clear prompt only when sound preference is ON and browser held autoplay on opening frame */}
      {soundEnabled && autoplayBlocked && (
        <div className="pointer-events-none relative z-10 mb-3 mt-auto flex justify-center px-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FF3045] bg-[#080E15]/90 px-4 py-2 text-xs font-semibold text-[#F5F7FA] shadow-[0_0_24px_rgba(255,23,44,0.55)]">
            <Volume2 className="h-4 w-4 text-[#FF3045]" />
            <span>Tap anywhere to play with voice</span>
          </div>
        </div>
      )}

      {/* Bottom Bar: Centralized Speaker Toggle + Timeline Progress */}
      <div className="safe-bottom relative z-10 px-5 pb-6 sm:px-8 sm:pb-8">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4">
          <button
            ref={voiceButtonRef}
            data-audio-toggle="true"
            type="button"
            onClick={handleVoiceClick}
            aria-label={
              isAudible
                ? "Turn AI assistant voice off"
                : "Turn AI assistant voice on"
            }
            aria-pressed={isAudible}
            className={`inline-flex min-h-[40px] items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
              isAudible
                ? "border-[#164659] bg-[#080E15]/85 text-[#39D8FF]"
                : "border-[#FF3045] bg-[#FF172C]/90 text-[#F5F7FA] shadow-[0_0_18px_rgba(255,23,44,0.55)]"
            }`}
          >
            {isAudible ? (
              <>
                <Volume2 className="h-4 w-4" />
                <span>Voice On</span>
              </>
            ) : (
              <>
                <VolumeX className="h-4 w-4" />
                <span>
                  {soundEnabled && autoplayBlocked
                    ? "Tap for Voice"
                    : "Voice Off"}
                </span>
              </>
            )}
          </button>

          <div className="h-1 flex-1 overflow-hidden rounded-full bg-[#071B29]/90">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#FF172C] to-[#FF6975] transition-[width] duration-150"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <span className="font-mono text-[11px] text-[#B9C7D3]">8s</span>
        </div>
      </div>
    </div>
  );
}
