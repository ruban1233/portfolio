"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { Pause, Play, RotateCcw, Volume2, VolumeX, X } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { useAudio } from "@/context/AudioContext";
import { audioEngine } from "@/lib/audioEngine";

export interface IntroModalHandle {
  /** Must be invoked synchronously inside the trusted Watch Intro click handler */
  startFromUserGesture: () => void;
}

interface IntroModalProps {
  isOpen: boolean;
  isMobile?: boolean;
  onClose: () => void;
  onJumpToExplore: () => void;
}

const DURATION_FALLBACK = 8.0;

export const IntroModal = forwardRef<IntroModalHandle, IntroModalProps>(
  function IntroModal(
    { isOpen, isMobile = false, onClose, onJumpToExplore },
    ref
  ) {
    const {
      soundEnabled,
      isAudible,
      autoplayBlocked,
      toggleSound,
      setUserSoundPreference,
      setAutoplayBlocked,
      acquireVideoChannel,
    } = useAudio();

    const overlayRef = useRef<HTMLDivElement | null>(null);
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const soundEnabledRef = useRef(soundEnabled);
    const autoplayBlockedRef = useRef(autoplayBlocked);
    const onCloseRef = useRef(onClose);
    const startedByGestureRef = useRef(false);
    const prevAudibleRef = useRef<boolean | null>(null);

    const [playing, setPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(DURATION_FALLBACK);

    useEffect(() => {
      soundEnabledRef.current = soundEnabled;
    }, [soundEnabled]);

    useEffect(() => {
      autoplayBlockedRef.current = autoplayBlocked;
    }, [autoplayBlocked]);

    useEffect(() => {
      onCloseRef.current = onClose;
    }, [onClose]);

    const videoSrc = isMobile
      ? portfolioConfig.assets.videos.mobile
      : portfolioConfig.assets.videos.desktop;
    const posterSrc = isMobile
      ? portfolioConfig.assets.videos.posterMobile
      : portfolioConfig.assets.videos.posterDesktop;

    useImperativeHandle(
      ref,
      () => ({
        startFromUserGesture() {
          const vid = videoRef.current;
          const wantSound = soundEnabledRef.current;

          startedByGestureRef.current = true;

          // Clear stale autoplay block & unlock Web Audio synchronously in click gesture
          if (wantSound) {
            autoplayBlockedRef.current = false;
            setAutoplayBlocked(false);
            audioEngine.unlockInGesture();
          }
          audioEngine.suspendVideoOverlap();

          if (!vid) return;

          // Ensure video container is visibility:visible synchronously before play()
          // so WebKit/Chromium never treat the pre-mounted element as hidden during click
          if (overlayRef.current) {
            overlayRef.current.style.visibility = "visible";
          }

          vid.currentTime = 0;
          vid.volume = 1;
          vid.defaultMuted = !wantSound;
          vid.muted = !wantSound;
          prevAudibleRef.current = wantSound;
          setCurrentTime(0);
          setPlaying(true);

          const playPromise = vid.play();
          if (playPromise && typeof playPromise.then === "function") {
            playPromise
              .then(() => {
                setPlaying(true);
                if (soundEnabledRef.current) {
                  vid.defaultMuted = false;
                  vid.muted = false;
                  vid.volume = 1;
                  autoplayBlockedRef.current = false;
                  prevAudibleRef.current = true;
                  setAutoplayBlocked(false);
                }
              })
              .catch(() => {
                if (soundEnabledRef.current) {
                  // Only reached if the browser genuinely rejects audible playback; hold at 0:00 cleanly
                  vid.pause();
                  vid.currentTime = 0;
                  vid.defaultMuted = false;
                  vid.muted = false;
                  vid.volume = 1;
                  autoplayBlockedRef.current = true;
                  prevAudibleRef.current = false;
                  setAutoplayBlocked(true);
                  setPlaying(false);
                } else {
                  setPlaying(false);
                }
              });
          }
        },
      }),
      [setAutoplayBlocked]
    );

    // Register exclusive spoken video audio channel only while modal is open
    useEffect(() => {
      if (!isOpen) return;
      const release = acquireVideoChannel();
      return release;
    }, [isOpen, acquireVideoChannel]);

    // Sync muted & defaultMuted strictly when global sound state transitions, never overriding during unrelated re-renders
    useEffect(() => {
      const vid = videoRef.current;
      if (!vid) return;
      if (isOpen && prevAudibleRef.current === soundEnabled) return;
      prevAudibleRef.current = soundEnabled;
      vid.defaultMuted = !soundEnabled;
      vid.muted = !soundEnabled;
      if (soundEnabled) {
        vid.volume = 1;
      }
    }, [soundEnabled, isOpen]);

    // Handle open/close cleanup and keyboard shortcuts (Space/Escape)
    useEffect(() => {
      const vid = videoRef.current;
      if (overlayRef.current) {
        overlayRef.current.style.visibility = "";
      }
      if (!isOpen) {
        startedByGestureRef.current = false;
        if (vid && !vid.paused) {
          vid.pause();
        }
        return;
      }

      const handleKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") onCloseRef.current();
        if (e.key === " ") {
          e.preventDefault();
          const el = videoRef.current;
          if (!el) return;
          if (el.paused || el.ended) {
            if (el.ended) el.currentTime = 0;
            if (soundEnabledRef.current) {
              autoplayBlockedRef.current = false;
              setAutoplayBlocked(false);
              audioEngine.unlockInGesture();
              el.defaultMuted = false;
              el.muted = false;
              el.volume = 1;
            } else {
              el.defaultMuted = true;
              el.muted = true;
            }
            void el.play();
            setPlaying(true);
          } else {
            el.pause();
            setPlaying(false);
          }
        }
      };
      window.addEventListener("keydown", handleKey);

      // Programmatic open fallback if not started directly by Watch Intro click gesture
      if (vid && !startedByGestureRef.current) {
        const wantSound = soundEnabledRef.current;
        vid.currentTime = 0;
        vid.defaultMuted = !wantSound;
        vid.muted = !wantSound;
        vid.volume = 1;
        void vid
          .play()
          .then(() => {
            setPlaying(true);
            if (wantSound) setAutoplayBlocked(false);
          })
          .catch(() => {
            if (wantSound) {
              vid.pause();
              vid.currentTime = 0;
              vid.defaultMuted = false;
              vid.muted = false;
              vid.volume = 1;
              setAutoplayBlocked(true);
            }
            setPlaying(false);
          });
      }

      return () => window.removeEventListener("keydown", handleKey);
    }, [isOpen, videoSrc, setAutoplayBlocked]);

    const togglePlay = useCallback(() => {
      const vid = videoRef.current;
      if (!vid) return;
      if (vid.paused || vid.ended) {
        if (vid.ended) vid.currentTime = 0;
        if (soundEnabledRef.current) {
          autoplayBlockedRef.current = false;
          setAutoplayBlocked(false);
          audioEngine.unlockInGesture();
          audioEngine.suspendVideoOverlap();
          vid.defaultMuted = false;
          vid.muted = false;
          vid.volume = 1;
          prevAudibleRef.current = true;
        } else {
          vid.defaultMuted = true;
          vid.muted = true;
          prevAudibleRef.current = false;
        }
        void vid.play();
        setPlaying(true);
      } else {
        vid.pause();
        setPlaying(false);
      }
    }, [setAutoplayBlocked]);

    const handleRestart = useCallback(() => {
      const vid = videoRef.current;
      if (!vid) return;
      vid.currentTime = 0;
      setCurrentTime(0);
      if (soundEnabledRef.current) {
        autoplayBlockedRef.current = false;
        setAutoplayBlocked(false);
        audioEngine.unlockInGesture();
        audioEngine.suspendVideoOverlap();
        vid.defaultMuted = false;
        vid.muted = false;
        vid.volume = 1;
        prevAudibleRef.current = true;
      } else {
        vid.defaultMuted = true;
        vid.muted = true;
        prevAudibleRef.current = false;
      }
      void vid.play();
      setPlaying(true);
    }, [setAutoplayBlocked]);

    const handleVoiceClick = useCallback(() => {
      const vid = videoRef.current;
      if (soundEnabledRef.current && autoplayBlockedRef.current) {
        autoplayBlockedRef.current = false;
        prevAudibleRef.current = true;
        audioEngine.unlockInGesture();
        audioEngine.suspendVideoOverlap();
        if (vid) {
          vid.defaultMuted = false;
          vid.muted = false;
          vid.volume = 1;
          if (vid.paused && !vid.ended) void vid.play();
        }
        toggleSound();
        return;
      }

      const nextEnabled = !soundEnabledRef.current;
      prevAudibleRef.current = nextEnabled;
      if (vid) {
        vid.defaultMuted = !nextEnabled;
        vid.muted = !nextEnabled;
        if (nextEnabled) {
          vid.volume = 1;
          if (vid.paused && !vid.ended) void vid.play();
        }
      }
      setUserSoundPreference(nextEnabled);
    }, [toggleSound, setUserSoundPreference]);

  const handleScrub = (val: number) => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.currentTime = val;
    setCurrentTime(val);
  };

  const formatTime = (secs: number) => {
    const rounded = Math.max(0, Math.floor(secs));
    return `00:${rounded < 10 ? `0${rounded}` : rounded}`;
  };

    return (
      <div
        ref={overlayRef}
        className={`fixed inset-0 z-50 flex items-center justify-center p-3 transition-opacity duration-200 sm:p-5 ${
          isOpen
            ? "visible bg-[#030609]/90 opacity-100 backdrop-blur-md"
            : "pointer-events-none invisible bg-transparent opacity-0"
        }`}
        role="dialog"
        aria-modal={isOpen}
        aria-hidden={!isOpen}
        aria-labelledby="intro-modal-title"
        onClick={isOpen ? onClose : undefined}
      >
      <div
        className={`relative overflow-hidden rounded-xl border border-[#164659] bg-[#080E15] shadow-[0_24px_80px_rgba(0,0,0,0.9)] ${
          isMobile ? "w-full max-w-[410px]" : "w-full max-w-4xl"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-[#164659]/60 px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#FF172C] shadow-[0_0_10px_#FF172C]" />
            <h2
              id="intro-modal-title"
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#B9C7D3] sm:text-xs"
            >
              {portfolioConfig.brand.name} — {portfolioConfig.brand.role} {"//"}{" "}
              Intro
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close intro modal"
            className="flex h-8 w-8 items-center justify-center rounded border border-[#164659]/70 text-[#B9C7D3] transition-colors hover:border-[#FF172C] hover:text-[#F5F7FA]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Clean 8-Second HD Video Stage (9:16 portrait on mobile, 16:9 on desktop) */}
        <div
          className={`relative w-full overflow-hidden bg-[#030609] ${
            isMobile ? "aspect-[9/16] max-h-[70svh]" : "aspect-video"
          }`}
        >
          <video
            ref={videoRef}
            src={videoSrc}
            poster={posterSrc}
            playsInline
            preload="auto"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
            onLoadedMetadata={(e) => {
              const d = e.currentTarget.duration;
              if (Number.isFinite(d) && d > 0) setDuration(d);
            }}
            onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
            onClick={togglePlay}
            className="h-full w-full cursor-pointer object-contain"
          />

          {!playing && (
            <button
              type="button"
              onClick={togglePlay}
              aria-label="Play intro video"
              className="absolute inset-0 flex items-center justify-center bg-[#030609]/35 transition-opacity hover:bg-[#030609]/20"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#FF3045] bg-[#FF172C]/90 text-[#F5F7FA] shadow-[0_0_28px_rgba(255,23,44,0.65)]">
                <Play className="h-7 w-7 translate-x-0.5" />
              </span>
            </button>
          )}
        </div>

        {/* Controls Bar */}
        <div className="space-y-2.5 border-t border-[#164659]/60 bg-[#030609]/90 px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? "Pause intro" : "Play intro"}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#FF172C] text-[#F5F7FA] shadow-[0_0_14px_rgba(255,23,44,0.4)] transition-colors hover:bg-[#FF3045]"
            >
              {playing ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4 translate-x-[1px]" />
              )}
            </button>

            <button
              type="button"
              onClick={handleRestart}
              aria-label="Restart intro"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#164659] bg-[#080E15] text-[#B9C7D3] transition-colors hover:border-[#39D8FF] hover:text-[#F5F7FA]"
            >
              <RotateCcw className="h-4 w-4" />
            </button>

            <button
              data-audio-toggle="true"
              type="button"
              onClick={handleVoiceClick}
              aria-label={
                isAudible
                  ? "Turn AI assistant voice off"
                  : "Turn AI assistant voice on"
              }
              aria-pressed={isAudible}
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md border transition-colors ${
                isAudible
                  ? "border-[#00B9ED]/70 bg-[#071B29] text-[#39D8FF]"
                  : "border-[#164659] bg-[#080E15] text-[#8293A1]"
              }`}
            >
              {isAudible ? (
                <Volume2 className="h-4 w-4" />
              ) : (
                <VolumeX className="h-4 w-4" />
              )}
            </button>

            <div className="flex-1">
              <input
                type="range"
                min={0}
                max={duration}
                step={0.05}
                value={currentTime}
                aria-label="Intro playback timeline"
                onChange={(e) => handleScrub(Number(e.target.value))}
                className="h-1.5 w-full cursor-pointer accent-[#FF172C]"
              />
              <div className="mt-1 flex justify-between font-mono text-[11px] text-[#8293A1]">
                <span>{formatTime(currentTime)}</span>
                <span className={isAudible ? "text-[#39D8FF]" : "text-[#FF3045]"}>
                  {isAudible
                    ? "VOICE ON"
                    : soundEnabled && autoplayBlocked
                      ? "TAP FOR VOICE"
                      : "VOICE OFF"}
                </span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onJumpToExplore();
              }}
              className="hidden rounded-md border border-[#76222D] bg-[#FF172C]/15 px-3.5 py-2 text-xs font-semibold text-[#F5F7FA] transition-colors hover:bg-[#FF172C]/30 sm:inline-flex"
            >
              Explore Stage
            </button>
          </div>
        </div>
      </div>
    </div>
    );
  }
);
