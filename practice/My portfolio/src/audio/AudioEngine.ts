export type ReelTheme = 'dark' | 'light';

interface ReelHandle {
  stop: () => void;
}

/**
 * Zero-asset, zero-cost Web Audio score.
 *
 * The intro reel is exactly five seconds long, so every scheduled voice is
 * bounded to that window. Playback is best-effort: browsers may block audio
 * until the first gesture, in which case the reel still runs silently and the
 * score starts on the next interaction if the reel is still on screen.
 */
class AudioEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private reel: ReelHandle | null = null;
  private pendingTheme: ReelTheme | null = null;
  private unlockBound = false;

  ensure(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AC =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.85;
      this.master.connect(this.ctx.destination);
      const length = Math.floor(this.ctx.sampleRate * 2);
      const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
      const channel = buffer.getChannelData(0);
      for (let i = 0; i < length; i += 1) channel[i] = Math.random() * 2 - 1;
      this.noiseBuffer = buffer;
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => undefined);
    }
    return this.ctx;
  }

  private bindUnlock(): void {
    if (this.unlockBound || typeof window === 'undefined') return;
    this.unlockBound = true;
    const resume = () => {
      const ctx = this.ensure();
      if (!ctx) return;
      void ctx.resume().catch(() => undefined);
      if (this.pendingTheme) {
        const theme = this.pendingTheme;
        this.pendingTheme = null;
        this.playReel(theme);
      }
    };
    window.addEventListener('pointerdown', resume, { once: true });
    window.addEventListener('keydown', resume, { once: true });
  }

  private stopReelSources(): void {
    if (this.reel) {
      try {
        this.reel.stop();
      } catch {
        /* noop */
      }
      this.reel = null;
    }
  }

  playReel(theme: ReelTheme): void {
    const ctx = this.ensure();
    if (!ctx || !this.master || !this.noiseBuffer) return;

    // Autoplay gate: never schedule into a frozen context, otherwise every
    // voice would fire at once when the context resumes, doubling the score.
    if (ctx.state === 'suspended') {
      this.pendingTheme = theme;
      this.bindUnlock();
      return;
    }

    this.stopReelSources();
    const now = ctx.currentTime;
    const sources: AudioScheduledSourceNode[] = [];
    const master = this.master;

    const track = <T extends AudioScheduledSourceNode>(node: T): T => {
      sources.push(node);
      return node;
    };

    const noise = track(ctx.createBufferSource());
    noise.buffer = this.noiseBuffer;
    noise.loop = true;

    if (theme === 'dark') {
      this.scheduleOnyxScore(ctx, now, noise, master, track);
    } else {
      this.scheduleIvoryScore(ctx, now, noise, master, track);
    }

    this.reel = {
      stop: () => {
        sources.forEach((source) => {
          try {
            source.stop();
          } catch {
            /* noop */
          }
          try {
            source.disconnect();
          } catch {
            /* noop */
          }
        });
      },
    };
  }

  /** Onyx / silver reel: sub impact, metronome ticks, riser, resolving chord. */
  private scheduleOnyxScore(
    ctx: AudioContext,
    now: number,
    noise: AudioBufferSourceNode,
    master: GainNode,
    track: <T extends AudioScheduledSourceNode>(node: T) => T,
  ): void {
    // Low, breathing noise bed.
    const bedFilter = ctx.createBiquadFilter();
    bedFilter.type = 'lowpass';
    bedFilter.frequency.value = 260;
    const bedGain = ctx.createGain();
    bedGain.gain.setValueAtTime(0.0001, now);
    bedGain.gain.exponentialRampToValueAtTime(0.05, now + 0.2);
    bedGain.gain.exponentialRampToValueAtTime(0.018, now + 4.4);
    bedGain.gain.exponentialRampToValueAtTime(0.0001, now + 5);
    noise.connect(bedFilter);
    bedFilter.connect(bedGain);
    bedGain.connect(master);
    noise.start(now);
    noise.stop(now + 5.1);

    // Opening impact: 0.0s.
    const impact = track(ctx.createOscillator());
    impact.type = 'sine';
    impact.frequency.setValueAtTime(92, now);
    impact.frequency.exponentialRampToValueAtTime(38, now + 0.9);
    const impactGain = ctx.createGain();
    impactGain.gain.setValueAtTime(0.0001, now);
    impactGain.gain.exponentialRampToValueAtTime(0.32, now + 0.06);
    impactGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);
    impact.connect(impactGain);
    impactGain.connect(master);
    impact.start(now);
    impact.stop(now + 1.5);

    // Silver module ticks at each beat (1s, 2s, 3s, 4s).
    const tickFreqs = [1480, 1760, 2093, 2637];
    tickFreqs.forEach((freq, i) => {
      const at = now + 0.85 + i;
      const tick = track(ctx.createOscillator());
      tick.type = 'triangle';
      tick.frequency.setValueAtTime(freq, at);
      const tickGain = ctx.createGain();
      tickGain.gain.setValueAtTime(0.0001, at);
      tickGain.gain.exponentialRampToValueAtTime(0.07, at + 0.01);
      tickGain.gain.exponentialRampToValueAtTime(0.0001, at + 0.16);
      tick.connect(tickGain);
      tickGain.connect(master);
      tick.start(at);
      tick.stop(at + 0.2);
    });

    // Riser into the apex lockup.
    const riser = track(ctx.createBufferSource());
    riser.buffer = this.noiseBuffer;
    riser.loop = true;
    const riserFilter = ctx.createBiquadFilter();
    riserFilter.type = 'bandpass';
    riserFilter.Q.value = 8;
    riserFilter.frequency.setValueAtTime(420, now + 2.9);
    riserFilter.frequency.exponentialRampToValueAtTime(5200, now + 4.7);
    const riserGain = ctx.createGain();
    riserGain.gain.setValueAtTime(0.0001, now + 2.9);
    riserGain.gain.exponentialRampToValueAtTime(0.13, now + 4.5);
    riserGain.gain.exponentialRampToValueAtTime(0.0001, now + 4.85);
    riser.connect(riserFilter);
    riserFilter.connect(riserGain);
    riserGain.connect(master);
    riser.start(now + 2.9);
    riser.stop(now + 4.9);

    // Final onyx chord with a slow release.
    [110, 164.81, 220, 329.63].forEach((freq, i) => {
      const at = now + 3.95;
      const voice = track(ctx.createOscillator());
      voice.type = i % 2 === 0 ? 'sine' : 'triangle';
      voice.frequency.value = freq;
      voice.detune.value = (i - 1.5) * 5;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.exponentialRampToValueAtTime(0.075, at + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 5.35);
      voice.connect(gain);
      gain.connect(master);
      voice.start(at);
      voice.stop(now + 5.4);
    });

    // Telemetry blips at the beginning of each narrative beat.
    [523.25, 659.25, 783.99].forEach((freq, i) => {
      const at = now + 1.0 + i;
      const blip = track(ctx.createOscillator());
      blip.type = 'sine';
      blip.frequency.value = freq;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.exponentialRampToValueAtTime(0.05, at + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.24);
      blip.connect(gain);
      gain.connect(master);
      blip.start(at);
      blip.stop(at + 0.3);
    });
  }

  /** Ivory reel: airy pad, silver plucks and a resolving major chord. */
  private scheduleIvoryScore(
    ctx: AudioContext,
    now: number,
    noise: AudioBufferSourceNode,
    master: GainNode,
    track: <T extends AudioScheduledSourceNode>(node: T) => T,
  ): void {
    const airFilter = ctx.createBiquadFilter();
    airFilter.type = 'highpass';
    airFilter.frequency.value = 900;
    const airGain = ctx.createGain();
    airGain.gain.setValueAtTime(0.0001, now);
    airGain.gain.exponentialRampToValueAtTime(0.022, now + 0.4);
    airGain.gain.exponentialRampToValueAtTime(0.0001, now + 4.9);
    noise.connect(airFilter);
    airFilter.connect(airGain);
    airGain.connect(master);
    noise.start(now);
    noise.stop(now + 5);

    // Warm pad, already present at t = 0 so the reel never starts silent.
    [130.81, 196.0, 261.63].forEach((freq, i) => {
      const pad = track(ctx.createOscillator());
      pad.type = 'triangle';
      pad.frequency.value = freq;
      pad.detune.value = (i - 1) * 4;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.055, now + 0.8);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 5.2);
      pad.connect(gain);
      gain.connect(master);
      pad.start(now);
      pad.stop(now + 5.3);
    });

    // Silver plucks on each narrative beat.
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      const at = now + 0.8 + i;
      const pluck = track(ctx.createOscillator());
      pluck.type = 'sine';
      pluck.frequency.setValueAtTime(freq, at);
      pluck.frequency.exponentialRampToValueAtTime(freq * 0.985, at + 0.5);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.exponentialRampToValueAtTime(0.09, at + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.55);
      pluck.connect(gain);
      gain.connect(master);
      pluck.start(at);
      pluck.stop(at + 0.6);
    });

    // Triumphant resolve at the apex.
    [261.63, 329.63, 392.0, 523.25].forEach((freq, i) => {
      const at = now + 3.9;
      const voice = track(ctx.createOscillator());
      voice.type = 'sawtooth';
      voice.frequency.value = freq;
      voice.detune.value = (i - 1.5) * 3;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(900, at);
      lp.frequency.exponentialRampToValueAtTime(3200, at + 0.5);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.exponentialRampToValueAtTime(0.06, at + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 5.4);
      voice.connect(lp);
      lp.connect(gain);
      gain.connect(master);
      voice.start(at);
      voice.stop(now + 5.5);
    });
  }

  stopReel(): void {
    this.pendingTheme = null;
    this.stopReelSources();
  }

  private blip(freq = 660, duration = 0.08, volume = 0.18): void {
    const ctx = this.ensure();
    if (!ctx || !this.master) return;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);
    osc.frequency.exponentialRampToValueAtTime(Math.max(1, freq / 2), t + duration);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(volume, t + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    osc.connect(gain);
    gain.connect(this.master);
    osc.start();
    osc.stop(t + duration + 0.05);
  }

  playSkip(): void {
    this.blip(520, 0.14, 0.22);
  }
}

export const audioEngine = new AudioEngine();
