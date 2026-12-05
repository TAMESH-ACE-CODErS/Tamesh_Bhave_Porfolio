export type ReelTheme = 'dark' | 'light';

interface ReelHandle {
  stop: () => void;
}

class AudioEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private reel: ReelHandle | null = null;

  constructor() {
    if (typeof window !== 'undefined') {
      try {
        this.ctx = null;
      } catch {
        /* noop */
      }
    }
  }

  ensure(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AC =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.9;
      this.master.connect(this.ctx.destination);
      const length = Math.floor(this.ctx.sampleRate * 2);
      const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
      const channel = buffer.getChannelData(0);
      for (let i = 0; i < length; i += 1) channel[i] = Math.random() * 2 - 1;
      this.noiseBuffer = buffer;
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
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
    this.stopReelSources();
    const now = ctx.currentTime;
    const sources: AudioScheduledSourceNode[] = [];

    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;
    noise.loop = true;
    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'lowpass';
    noiseFilter.frequency.value = theme === 'dark' ? 320 : 1600;
    const noiseGain = ctx.createGain();
    noiseGain.gain.value = theme === 'dark' ? 0.04 : 0.028;
    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(this.master);
    noise.start(now);
    sources.push(noise);

    if (theme === 'dark') {
      this.scheduleCyberpunkReel(ctx, now, sources);
    } else {
      this.scheduleConquerorReel(ctx, now, sources);
    }

    this.reel = {
      stop: () => {
        sources.forEach((s) => {
          try {
            s.stop();
          } catch {
            /* noop */
          }
          try {
            s.disconnect();
          } catch {
            /* noop */
          }
        });
      },
    };
  }

  private scheduleCyberpunkReel(ctx: AudioContext, now: number, sources: AudioScheduledSourceNode[]): void {
    // Deep sub-bass drop: 85Hz -> 45Hz sweep with punch.
    const bass = ctx.createOscillator();
    bass.type = 'sine';
    bass.frequency.setValueAtTime(86, now);
    bass.frequency.exponentialRampToValueAtTime(44, now + 1.4);
    const bassGain = ctx.createGain();
    bassGain.gain.setValueAtTime(0.0001, now);
    bassGain.gain.exponentialRampToValueAtTime(0.3, now + 0.12);
    bassGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.4);
    bass.connect(bassGain);
    bassGain.connect(this.master!);
    bass.start(now);
    bass.stop(now + 3.6);
    sources.push(bass);

    // Metallic cybernetic pulse: short square burst through bandpass + noise transient.
    const pulse = ctx.createOscillator();
    pulse.type = 'square';
    pulse.frequency.setValueAtTime(172, now + 1.1);
    pulse.frequency.exponentialRampToValueAtTime(120, now + 1.45);
    const pulseGain = ctx.createGain();
    pulseGain.gain.setValueAtTime(0.0001, now + 1.1);
    pulseGain.gain.exponentialRampToValueAtTime(0.22, now + 1.12);
    pulseGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.5);
    pulse.connect(pulseGain);
    pulseGain.connect(this.master!);
    pulse.start(now + 1.1);
    pulse.stop(now + 1.6);
    sources.push(pulse);

    const transient = ctx.createBufferSource();
    transient.buffer = this.noiseBuffer;
    const transientFilter = ctx.createBiquadFilter();
    transientFilter.type = 'bandpass';
    transientFilter.frequency.value = 2400;
    transientFilter.Q.value = 9;
    const transientGain = ctx.createGain();
    transientGain.gain.setValueAtTime(0.0001, now + 2.2);
    transientGain.gain.exponentialRampToValueAtTime(0.32, now + 2.24);
    transientGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.7);
    transient.connect(transientFilter);
    transientFilter.connect(transientGain);
    transientGain.connect(this.master!);
    transient.start(now + 2.2);
    sources.push(transient);

    // Resonant filter sweep: noise through resonant lowpass sweeping upward.
    const sweep = ctx.createBufferSource();
    sweep.buffer = this.noiseBuffer;
    sweep.loop = true;
    const sweepFilter = ctx.createBiquadFilter();
    sweepFilter.type = 'lowpass';
    sweepFilter.Q.value = 14;
    sweepFilter.frequency.setValueAtTime(420, now + 3.2);
    sweepFilter.frequency.exponentialRampToValueAtTime(4200, now + 5.4);
    const sweepGain = ctx.createGain();
    sweepGain.gain.setValueAtTime(0.0001, now + 3.2);
    sweepGain.gain.exponentialRampToValueAtTime(0.16, now + 3.4);
    sweepGain.gain.exponentialRampToValueAtTime(0.0001, now + 6.2);
    sweep.connect(sweepFilter);
    sweepFilter.connect(sweepGain);
    sweepGain.connect(this.master!);
    sweep.start(now + 3.2);
    sources.push(sweep);

    // Kinetic data blips: rapid ascending telemetry ticks.
    [440, 554, 659, 880, 1174].forEach((f, i) => {
      const t = now + 0.5 + i * 0.32;
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = f;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.08, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
      osc.connect(g);
      g.connect(this.master!);
      osc.start(t);
      osc.stop(t + 0.3);
      sources.push(osc);
    });
  }

  private scheduleConquerorReel(ctx: AudioContext, now: number, sources: AudioScheduledSourceNode[]): void {
    // Soaring brass-style fanfare: staggered major hits.
    const fanfareNotes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    fanfareNotes.forEach((f, i) => {
      const t = now + 0.6 + i * 0.42;
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.value = f;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.16, t + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 2400;
      osc.connect(lp);
      lp.connect(g);
      g.connect(this.master!);
      osc.start(t);
      osc.stop(t + 0.6);
      sources.push(osc);
    });

    // Harmonic chord swell: root position triad swelling into a triumphant peak.
    [130.81, 196.0, 261.63].forEach((f, i) => {
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.value = f;
      osc.detune.value = (i - 1) * 6;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now + 2.2);
      g.gain.exponentialRampToValueAtTime(0.14, now + 3.4);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 6.5);
      osc.connect(g);
      g.connect(this.master!);
      osc.start(now + 2.2);
      osc.stop(now + 6.6);
      sources.push(osc);
    });

    // Triumphant low-end drop on the final hit.
    const drop = ctx.createOscillator();
    drop.type = 'sine';
    drop.frequency.setValueAtTime(98, now + 5.2);
    const dropGain = ctx.createGain();
    dropGain.gain.setValueAtTime(0.0001, now + 5.2);
    dropGain.gain.exponentialRampToValueAtTime(0.32, now + 5.5);
    dropGain.gain.exponentialRampToValueAtTime(0.0001, now + 7.6);
    drop.connect(dropGain);
    dropGain.connect(this.master!);
    drop.start(now + 5.2);
    drop.stop(now + 7.7);
    sources.push(drop);
  }

  stopReel(): void {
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
