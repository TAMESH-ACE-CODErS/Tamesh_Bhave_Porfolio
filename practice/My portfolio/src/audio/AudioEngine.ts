export type ReelTheme = 'dark' | 'light';

interface ReelHandle {
  stop: () => void;
}

class AudioEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private reel: ReelHandle | null = null;
  private muted = false;

  constructor() {
    if (typeof window !== 'undefined') {
      try {
        this.muted = window.localStorage.getItem('tamesh.audio') === '0';
      } catch {
        this.muted = false;
      }
    }
  }

  get isMuted(): boolean {
    return this.muted;
  }

  setMuted(m: boolean): void {
    this.muted = m;
    try {
      window.localStorage.setItem('tamesh.audio', m ? '0' : '1');
    } catch {
      /* noop */
    }
    if (this.ctx && this.master) {
      this.master.gain.setTargetAtTime(m ? 0 : 0.9, this.ctx.currentTime, 0.03);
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
      this.master.gain.value = this.muted ? 0 : 0.9;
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
    noiseFilter.frequency.value = theme === 'dark' ? 300 : 1500;
    const noiseGain = ctx.createGain();
    noiseGain.gain.value = theme === 'dark' ? 0.045 : 0.03;
    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(this.master);
    noise.start(now);
    sources.push(noise);

    const bass = ctx.createOscillator();
    bass.type = 'sine';
    bass.frequency.value = theme === 'dark' ? 46 : 174;
    const bassGain = ctx.createGain();
    bassGain.gain.setValueAtTime(0.0001, now);
    bassGain.gain.exponentialRampToValueAtTime(0.22, now + 1.4);
    bassGain.gain.exponentialRampToValueAtTime(0.0001, now + 9);
    bass.connect(bassGain);
    bassGain.connect(this.master);
    bass.start(now);
    bass.stop(now + 9.5);
    sources.push(bass);

    const pad = ctx.createOscillator();
    pad.type = 'sine';
    pad.frequency.value = theme === 'dark' ? 92 : 349;
    const padGain = ctx.createGain();
    padGain.gain.setValueAtTime(0.0001, now);
    padGain.gain.exponentialRampToValueAtTime(0.07, now + 2);
    padGain.gain.exponentialRampToValueAtTime(0.0001, now + 8);
    pad.connect(padGain);
    padGain.connect(this.master);
    pad.start(now);
    pad.stop(now + 8.5);
    sources.push(pad);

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

  stopReel(): void {
    this.stopReelSources();
  }

  private blip(freq = 660, duration = 0.08, volume = 0.18): void {
    const ctx = this.ensure();
    if (!ctx || !this.master) return;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(Math.max(1, freq / 2), ctx.currentTime + duration);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(volume, ctx.currentTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(this.master);
    osc.start();
    osc.stop(ctx.currentTime + duration + 0.05);
  }

  playSkip(): void {
    this.blip(520, 0.14, 0.22);
  }

  playToggle(): void {
    this.blip(880, 0.07, 0.14);
  }
}

export const audioEngine = new AudioEngine();
