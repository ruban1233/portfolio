/**
 * Singleton Web Audio synthesizer for cinematic laboratory ambience & UI pulses.
 * Controlled centrally by AudioContext to guarantee zero duplicate playback,
 * zero overlapping voices with spoken intro video, and strict mute respect.
 */
class CinematicAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private oscillators: OscillatorNode[] = [];
  private stopTimer: number | null = null;
  private isPlaying = false;
  private globalEnabled = true;
  private videoActiveCount = 0;

  public setGlobalEnabled(enabled: boolean): void {
    this.globalEnabled = enabled;
    if (!enabled) {
      this.stop(true);
    }
  }

  public setVideoActiveCount(count: number): void {
    this.videoActiveCount = Math.max(0, count);
    if (this.videoActiveCount > 0) {
      this.stop(true);
    }
  }

  public isAudioSuspended(): boolean {
    return this.ctx?.state === "suspended";
  }

  public isAmbientPlaying(): boolean {
    return this.isPlaying;
  }

  /**
   * Resumes or creates the Web Audio context synchronously inside a trusted
   * user activation event. Starts ambient bed only when enabled and no video owns audio.
   */
  public unlockInGesture(): void {
    if (typeof window === "undefined") return;
    if (!this.globalEnabled) return;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;

    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }

    if (this.ctx.state === "suspended") {
      void this.ctx.resume().catch(() => {
        // Ignore if browser rejects Web Audio resume
      });
    }

    if (this.videoActiveCount === 0 && !this.isPlaying) {
      this.start();
    }
  }

  /**
   * Immediately fades out ambient audio inside a click gesture before starting
   * spoken dialogue so ambient bed never overlaps AI assistant voice.
   */
  public suspendVideoOverlap(): void {
    this.stop(true);
  }

  public start(): boolean {
    if (typeof window === "undefined") return false;
    if (!this.globalEnabled || this.videoActiveCount > 0) return false;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;

    if (!AudioCtx) return false;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }

    if (this.ctx.state === "suspended") {
      void this.ctx.resume().catch(() => {
        // Autoplay policy will allow resume on first user interaction
      });
    }

    if (this.stopTimer !== null) {
      window.clearTimeout(this.stopTimer);
      this.stopTimer = null;
    }

    // Idempotent guard: never create duplicate oscillators if already playing
    if (this.isPlaying && this.oscillators.length > 0 && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.055, now, 0.25);
      return true;
    }

    const now = this.ctx.currentTime;
    const master = this.ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.exponentialRampToValueAtTime(0.055, now + 1.1);

    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(340, now);

    // Subtle deep laboratory harmonic bed (D1 + A1 + A2 soft shimmer)
    const freqs = [36.71, 55.0, 110.0, 220.0];
    const gains = [0.45, 0.3, 0.14, 0.04];
    const types: OscillatorType[] = ["sine", "triangle", "sine", "sine"];

    this.oscillators = freqs.map((freq, idx) => {
      const osc = this.ctx!.createOscillator();
      const oscGain = this.ctx!.createGain();
      osc.type = types[idx];
      osc.frequency.setValueAtTime(freq, now);
      oscGain.gain.setValueAtTime(gains[idx], now);
      osc.connect(oscGain);
      oscGain.connect(filter);
      osc.start(now);
      return osc;
    });

    filter.connect(master);
    master.connect(this.ctx.destination);
    this.masterGain = master;
    this.isPlaying = true;
    return true;
  }

  public stop(immediate = false): void {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return;
    const now = this.ctx.currentTime;
    const fadeSec = immediate ? 0.04 : 0.35;
    const cleanupMs = immediate ? 60 : 400;

    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(
      Math.max(this.masterGain.gain.value, 0.0001),
      now
    );
    this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + fadeSec);

    const oldOscs = [...this.oscillators];
    const oldMaster = this.masterGain;
    this.oscillators = [];
    this.masterGain = null;
    this.isPlaying = false;

    if (this.stopTimer !== null) {
      window.clearTimeout(this.stopTimer);
    }

    this.stopTimer = window.setTimeout(() => {
      this.stopTimer = null;
      oldOscs.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // Ignore already stopped oscillators
        }
      });
      try {
        oldMaster.disconnect();
      } catch {
        // Ignore already disconnected gain node
      }
    }, cleanupMs);
  }

  public playPulse(frequency = 520): void {
    if (
      !this.globalEnabled ||
      this.videoActiveCount > 0 ||
      !this.ctx ||
      this.ctx.state !== "running" ||
      !this.isPlaying
    ) {
      return;
    }

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(frequency, now);
    osc.frequency.exponentialRampToValueAtTime(frequency * 1.18, now + 0.09);
    g.gain.setValueAtTime(0.001, now);
    g.gain.exponentialRampToValueAtTime(0.025, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
    osc.connect(g);
    g.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.16);
  }

  /**
   * Short non-overlapping futuristic holographic chime for Magic Box unlocks.
   * Respects global mute state strictly and never starts before browser permits.
   */
  public playMagicUnlock(accent: "red" | "cyan" = "cyan"): void {
    if (typeof window === "undefined") return;
    if (!this.globalEnabled || this.videoActiveCount > 0) return;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;

    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }

    if (this.ctx.state === "suspended") {
      void this.ctx.resume().catch(() => {});
    }

    if (this.ctx.state !== "running") return;

    const now = this.ctx.currentTime;
    const baseFreq = accent === "red" ? 360 : 440;
    const peakFreq = accent === "red" ? 660 : 780;

    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(peakFreq, now + 0.085);
    g.gain.setValueAtTime(0.0008, now);
    g.gain.exponentialRampToValueAtTime(0.022, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);
    osc.connect(g);
    g.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.14);
  }
}

export const audioEngine = new CinematicAudioEngine();
