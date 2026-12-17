"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { audioEngine } from "@/lib/audioEngine";

export const AUDIO_PREFERENCE_KEY = "ai_assistant_sound_enabled";

interface AudioContextValue {
  /** User's saved preference (defaults to true when no saved preference exists) */
  soundEnabled: boolean;
  /** True only after client reads persisted preference from localStorage */
  preferencesLoaded: boolean;
  /** Transient state when browser autoplay policy blocks initial audio; never saved to localStorage */
  autoplayBlocked: boolean;
  /** True when soundEnabled is true and browser is not currently blocking playback */
  isAudible: boolean;
  /** Explicit user toggle: saves preference to localStorage and applies immediately */
  toggleSound: () => void;
  /** Explicit user setter: saves preference to localStorage */
  setUserSoundPreference: (enabled: boolean) => void;
  /** Updates transient autoplay-blocked indicator without mutating localStorage */
  setAutoplayBlocked: (blocked: boolean) => void;
  /** Registers an active spoken video so ambient audio ducks cleanly and avoids overlap */
  acquireVideoChannel: () => () => void;
  /** Session-only SPA guard so returning from /about never replays the landing intro */
  homepageIntroHandled: boolean;
  /** Marks the homepage intro as already handled for this SPA session */
  markHomepageIntroHandled: () => void;
}

const AudioStateContext = createContext<AudioContextValue | null>(null);

function writeStoredSoundPreference(enabled: boolean): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(AUDIO_PREFERENCE_KEY, String(enabled));
  } catch {
    // Ignore storage quota or restricted-mode errors
  }
}

function readOrInitStoredSoundPreference(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const raw = window.localStorage.getItem(AUDIO_PREFERENCE_KEY);
    if (raw === null) {
      writeStoredSoundPreference(true);
      return true;
    }
    return raw !== "false";
  } catch {
    return true;
  }
}

export function AudioProvider({ children }: { children: ReactNode }) {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [preferencesLoaded, setPreferencesLoaded] = useState(false);
  const [autoplayBlocked, setAutoplayBlockedState] = useState(false);
  const [videoChannelCount, setVideoChannelCount] = useState(0);
  const [homepageIntroHandled, setHomepageIntroHandled] = useState(false);

  const soundEnabledRef = useRef(true);
  const autoplayBlockedRef = useRef(false);
  const videoCountRef = useRef(0);

  const markHomepageIntroHandled = useCallback(() => {
    setHomepageIntroHandled(true);
  }, []);

  const setAutoplayBlocked = useCallback((blocked: boolean) => {
    autoplayBlockedRef.current = blocked;
    setAutoplayBlockedState(blocked);
  }, []);

  // Hydrate persisted preference once on client mount; default missing key to "true"
  useEffect(() => {
    const stored = readOrInitStoredSoundPreference();
    soundEnabledRef.current = stored;
    audioEngine.setGlobalEnabled(stored);
    // Schedule state hydration update cleanly outside synchronous effect body
    queueMicrotask(() => {
      setSoundEnabled(stored);
      setPreferencesLoaded(true);
    });

    const handleStorage = (ev: StorageEvent) => {
      if (ev.key !== AUDIO_PREFERENCE_KEY) return;
      const next = ev.newValue === "false" ? false : true;
      soundEnabledRef.current = next;
      audioEngine.setGlobalEnabled(next);
      setSoundEnabled(next);
      if (!next) {
        autoplayBlockedRef.current = false;
        setAutoplayBlockedState(false);
      }
    };

    window.addEventListener("storage", handleStorage);
    return () => {
      window.removeEventListener("storage", handleStorage);
      audioEngine.stop(true);
    };
  }, []);

  // Synchronize ambient audio engine with global preference + active video channel
  useEffect(() => {
    if (!preferencesLoaded) return;

    audioEngine.setGlobalEnabled(soundEnabled);
    audioEngine.setVideoActiveCount(videoChannelCount);

    if (!soundEnabled || videoChannelCount > 0) {
      audioEngine.stop(true);
    } else {
      audioEngine.start();
    }

    // Resume Web Audio Context synchronously on valid user interaction so audio stays ready
    const resumeAudioOnGesture = (ev: Event) => {
      const target = ev.target as HTMLElement | null;
      if (target?.closest('[data-audio-toggle="true"]')) return;
      if (!soundEnabledRef.current) return;
      if (
        audioEngine.isAudioSuspended() ||
        (videoCountRef.current === 0 && !audioEngine.isAmbientPlaying())
      ) {
        audioEngine.unlockInGesture();
      }
    };

    window.addEventListener("click", resumeAudioOnGesture, {
      capture: true,
      passive: true,
    });
    window.addEventListener("touchend", resumeAudioOnGesture, {
      capture: true,
      passive: true,
    });
    window.addEventListener("pointerup", resumeAudioOnGesture, {
      capture: true,
      passive: true,
    });
    window.addEventListener("keydown", resumeAudioOnGesture, {
      capture: true,
      passive: true,
    });

    return () => {
      window.removeEventListener("click", resumeAudioOnGesture, {
        capture: true,
      });
      window.removeEventListener("touchend", resumeAudioOnGesture, {
        capture: true,
      });
      window.removeEventListener("pointerup", resumeAudioOnGesture, {
        capture: true,
      });
      window.removeEventListener("keydown", resumeAudioOnGesture, {
        capture: true,
      });
    };
  }, [preferencesLoaded, soundEnabled, videoChannelCount]);

  const setUserSoundPreference = useCallback((enabled: boolean) => {
    soundEnabledRef.current = enabled;
    autoplayBlockedRef.current = false;
    writeStoredSoundPreference(enabled);
    audioEngine.setGlobalEnabled(enabled);
    setSoundEnabled(enabled);
    setAutoplayBlockedState(false);
    if (enabled) {
      audioEngine.unlockInGesture();
      if (videoCountRef.current === 0) {
        audioEngine.playPulse(620);
      }
    } else {
      audioEngine.stop(true);
    }
  }, []);

  const toggleSound = useCallback(() => {
    // If sound is enabled in preference but currently blocked by browser autoplay,
    // clicking speaker unblocks/enables audio synchronously without muting it.
    if (soundEnabledRef.current && autoplayBlockedRef.current) {
      autoplayBlockedRef.current = false;
      setAutoplayBlockedState(false);
      writeStoredSoundPreference(true);
      audioEngine.setGlobalEnabled(true);
      audioEngine.unlockInGesture();
      return;
    }
    setUserSoundPreference(!soundEnabledRef.current);
  }, [setUserSoundPreference]);

  const acquireVideoChannel = useCallback(() => {
    videoCountRef.current += 1;
    audioEngine.setVideoActiveCount(videoCountRef.current);
    setVideoChannelCount(videoCountRef.current);

    let released = false;
    return () => {
      if (released) return;
      released = true;
      videoCountRef.current = Math.max(0, videoCountRef.current - 1);
      audioEngine.setVideoActiveCount(videoCountRef.current);
      setVideoChannelCount(videoCountRef.current);
    };
  }, []);

  const isAudible = soundEnabled && !autoplayBlocked;

  const value = useMemo<AudioContextValue>(
    () => ({
      soundEnabled,
      preferencesLoaded,
      autoplayBlocked,
      isAudible,
      toggleSound,
      setUserSoundPreference,
      setAutoplayBlocked,
      acquireVideoChannel,
      homepageIntroHandled,
      markHomepageIntroHandled,
    }),
    [
      soundEnabled,
      preferencesLoaded,
      autoplayBlocked,
      isAudible,
      toggleSound,
      setUserSoundPreference,
      setAutoplayBlocked,
      acquireVideoChannel,
      homepageIntroHandled,
      markHomepageIntroHandled,
    ]
  );

  return (
    <AudioStateContext.Provider value={value}>
      {children}
    </AudioStateContext.Provider>
  );
}

export function useAudio(): AudioContextValue {
  const ctx = useContext(AudioStateContext);
  if (!ctx) {
    throw new Error("useAudio must be used within AudioProvider");
  }
  return ctx;
}
