import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { audioEngine } from '../../audio/AudioEngine';
import type { Theme } from '../../theme/ThemeContext';
import { IDENTITY_NAME } from '../../data/identity';

interface IntroReelProps {
  theme: Theme;
  open: boolean;
  onDone: () => void;
}

const REEL_MS = 2800;

const STAGES = [
  { kicker: 'IDENTITY // 00', sub: 'Full-Stack & Applied AI Engineer · 3D Product Architect · VIT-AP CSE', micro: 'BOOT / APEX-001' },
  { kicker: 'CRAFT // 01', sub: 'Best-in-Class Craft — systems that feel inevitable.', micro: 'CRAFT / APEX-002' },
  { kicker: 'EXECUTION // 02', sub: 'Relentless Execution — from idea to shipped reality.', micro: 'EXECUTE / APEX-003' },
  { kicker: 'DELIVERY // 03', sub: 'High-Velocity Delivery — precision under pressure.', micro: 'DELIVER / APEX-004' },
  { kicker: 'APEX // 04', sub: 'DARK APEX — masterclass begins.', micro: 'APEX / APEX-005' },
] as const;

const EASE = 'cubic-bezier(0.16, 1, 0.3, 1)';
// 5 stages across 2800ms => 560ms each. Each stage: snap in, hold, snap out.
const STAGE_DUR = 560;

export function IntroReel({ theme, open, onDone }: IntroReelProps) {
  const finished = useRef(false);
  const skippedRef = useRef(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    if (!open) return;
    audioEngine.playReel(theme === 'light' ? 'light' : 'dark');
    return () => {
      // If the intro was skipped, audio was already hard-stopped; do not restart/cleanup in a conflicting way.
      if (!skippedRef.current) audioEngine.stopReel();
    };
  }, [open, theme]);

  useEffect(() => {
    if (!open) return;

    const finish = () => {
      if (finished.current) return;
      finished.current = true;
      onDoneRef.current();
    };

    const skip = (event?: Event) => {
      if (event instanceof KeyboardEvent && (event.metaKey || event.ctrlKey || event.altKey)) return;
      if (event instanceof KeyboardEvent) event.preventDefault();
      if (skippedRef.current) { finish(); return; }
      skippedRef.current = true;
      // Kill audio immediately (within ~15ms) and prevent skip gesture from unlocking deferred playback.
      audioEngine.stopAllAudio();
      finish();
    };

    const timer = window.setTimeout(finish, REEL_MS);
    window.addEventListener('pointerdown', skip, { once: true, capture: true });
    window.addEventListener('keydown', skip as EventListener, { once: true, capture: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('pointerdown', skip, { capture: true });
      window.removeEventListener('keydown', skip as EventListener, { capture: true });
    };
  }, [open]);

  const isDark = theme !== 'light';
  const bg = isDark ? '#050507' : '#f6f4ef';
  const fg = isDark ? '#eceae6' : '#111117';
  const accent = isDark ? '#c8a15a' : '#0d5c63';
  const accent2 = isDark ? '#8a6a32' : '#0a7a83';
  const line = isDark ? 'rgba(236,234,230,0.18)' : 'rgba(17,17,23,0.14)';

  // Build per-stage CSS keyframes (opacity/transform only). Frame 1 snaps in at 0ms (no delay).
  // Each stage gets a window: fade in fast, hold, fade out fast.
  const stageKeyframes = STAGES.map((_, i) => {
    const start = (i * STAGE_DUR) / REEL_MS * 100;
    const inEnd = start + 6; // quick snap in
    const outStart = ((i + 1) * STAGE_DUR) / REEL_MS * 100 - 7;
    const end = ((i + 1) * STAGE_DUR) / REEL_MS * 100;
    const name = `introStage${i}`;
    // first stage starts visible at 0ms (no dead wait)
    const kf = i === 0
      ? `@keyframes ${name}{0%{opacity:1;transform:translate3d(0,0,0)}${Math.max(inEnd, 1).toFixed(2)}%{opacity:1;transform:translate3d(0,0,0)}${outStart.toFixed(2)}%{opacity:1;transform:translate3d(0,0,0)}${end.toFixed(2)}%{opacity:0;transform:translate3d(0,-10px,0)}100%{opacity:0;transform:translate3d(0,-10px,0)}}`
      : `@keyframes ${name}{0%,${start.toFixed(2)}%{opacity:0;transform:translate3d(0,14px,0)}${inEnd.toFixed(2)}%{opacity:1;transform:translate3d(0,0,0)}${outStart.toFixed(2)}%{opacity:1;transform:translate3d(0,0,0)}${end.toFixed(2)}%,100%{opacity:0;transform:translate3d(0,-10px,0)}}`;
    return { name, kf };
  }).join('\n');

  const css = `
    @keyframes introRingCW{from{transform:translate3d(-50%,-50%,0) rotate(0deg)}to{transform:translate3d(-50%,-50%,0) rotate(360deg)}}
    @keyframes introRingCCW{from{transform:translate3d(-50%,-50%,0) rotate(0deg)}to{transform:translate3d(-50%,-50%,0) rotate(-360deg)}}
    @keyframes introPulse{0%,100%{opacity:.55;transform:translate3d(-50%,-50%,0) scale(1)}50%{opacity:1;transform:translate3d(-50%,-50%,0) scale(1.04)}}
    @keyframes introCore{0%{opacity:0;transform:translate3d(0,0,0) scale(.88) rotate(-14deg)}18%{opacity:1;transform:translate3d(0,0,0) scale(1) rotate(0deg)}100%{opacity:1;transform:translate3d(0,0,0) scale(1) rotate(0deg)}}
    @keyframes introDot{0%,100%{opacity:.65;transform:rotate(45deg) scale(1)}50%{opacity:1;transform:rotate(45deg) scale(1.25)}}
    @keyframes introFadeIn{from{opacity:0;transform:translate3d(0,10px,0)}to{opacity:1;transform:translate3d(0,0,0)}}
    ${stageKeyframes}
  `;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="intro-reel"
          className="fixed inset-0 z-[80] flex items-center justify-center overflow-hidden"
          style={{ backgroundColor: bg, color: fg, isolation: 'isolate' }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.01 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          role="dialog"
          aria-label="Intro reel. Tap or press any key to skip."
        >
          <style>{css}</style>

          {/* Lightweight atmosphere (no blur/filter animations) */}
          <div className="pointer-events-none absolute inset-0" style={{ background: isDark ? 'radial-gradient(ellipse at 50% 40%, rgba(200,161,90,0.14) 0%, rgba(5,5,7,0) 55%), radial-gradient(ellipse at 20% 80%, rgba(120,90,40,0.10) 0%, transparent 50%)' : 'radial-gradient(ellipse at 50% 40%, rgba(13,92,99,0.10) 0%, rgba(246,244,239,0) 55%), radial-gradient(ellipse at 80% 75%, rgba(10,122,131,0.08) 0%, transparent 50%)' }} />

          {/* Orbiting rings (GPU transform/opacity only) */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="absolute left-1/2 top-1/2 rounded-full border" style={{ width: 'min(78vw, 760px)', height: 'min(78vw, 760px)', borderColor: isDark ? 'rgba(200,161,90,0.18)' : 'rgba(13,92,99,0.18)', animation: 'introRingCW 18s linear infinite', willChange: 'transform' }} />
            <div className="absolute left-1/2 top-1/2 rounded-full border" style={{ width: 'min(56vw, 540px)', height: 'min(56vw, 540px)', borderColor: line, animation: 'introRingCCW 14s linear infinite', willChange: 'transform' }} />
            <div className="absolute left-1/2 top-1/2 rounded-full border" style={{ width: 'min(36vw, 340px)', height: 'min(36vw, 340px)', borderColor: isDark ? 'rgba(200,161,90,0.26)' : 'rgba(13,92,99,0.24)', animation: 'introPulse 2.8s ease-in-out infinite', willChange: 'transform, opacity' }} />
          </div>

          {/* Corner telemetry (static, no bar) */}
          <div className="pointer-events-none absolute left-6 top-6 font-telemetry text-[10px] uppercase tracking-[0.35em]" style={{ color: accent }}>
            <span style={{ opacity: 0.9 }}>●</span> DARK APEX
          </div>
          <div className="pointer-events-none absolute right-6 top-6 font-telemetry text-[10px] uppercase tracking-[0.28em]" style={{ color: isDark ? 'rgba(236,234,230,0.55)' : 'rgba(17,17,23,0.55)' }}>
            BUILDING A BETTER WORLD
          </div>
          <div className="pointer-events-none absolute bottom-6 left-6 font-telemetry text-[10px] uppercase tracking-[0.25em]" style={{ color: isDark ? 'rgba(236,234,230,0.45)' : 'rgba(17,17,23,0.45)' }}>
            VIT-AP · IIT-B E-SUMMIT TOP 8
          </div>
          <div className="pointer-events-none absolute bottom-6 right-6 font-telemetry text-[10px] uppercase tracking-[0.25em]" style={{ color: isDark ? 'rgba(236,234,230,0.45)' : 'rgba(17,17,23,0.45)' }}>
            TAP / KEY TO SKIP
          </div>

          {/* Central emblem (clean geometric diamond, NO stray letter, NO bars) */}
          <div className="relative z-10 flex flex-col items-center px-6 text-center">
            <div className="relative mb-8 flex items-center justify-center" style={{ width: 'min(42vw, 260px)', height: 'min(42vw, 260px)', animation: `introCore 0.7s ${EASE} both`, willChange: 'transform, opacity' }}>
              <div className="absolute inset-0 rotate-45 border" style={{ borderColor: accent, background: isDark ? 'linear-gradient(145deg, rgba(24,24,30,0.96), rgba(8,8,10,0.98))' : 'linear-gradient(145deg, rgba(255,255,255,0.92), rgba(230,250,245,0.95))' }} />
              <div className="absolute inset-[14%] rotate-45 border" style={{ borderColor: isDark ? 'rgba(236,234,230,0.22)' : 'rgba(13,92,99,0.25)' }} />
              <div className="absolute inset-[28%] rotate-45 border" style={{ borderColor: isDark ? 'rgba(200,161,90,0.35)' : 'rgba(13,92,99,0.35)' }} />
              <div className="absolute inset-[20%] overflow-hidden rotate-45">
                <div className="absolute inset-0" style={{ background: isDark ? 'linear-gradient(135deg, rgba(255,255,255,0.10) 0%, transparent 35%, transparent 65%, rgba(200,161,90,0.14) 100%)' : 'linear-gradient(135deg, rgba(255,255,255,0.75) 0%, transparent 35%, transparent 65%, rgba(13,92,99,0.10) 100%)' }} />
              </div>
              <div className="absolute h-[72%] w-px" style={{ background: `linear-gradient(180deg, transparent, ${accent}, transparent)`, opacity: 0.8 }} />
              <div className="absolute w-[72%] h-px" style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)`, opacity: 0.8 }} />
              <div className="absolute" style={{ width: 16, height: 16, backgroundColor: accent, animation: 'introDot 1.4s ease-in-out infinite', willChange: 'transform, opacity' }} />
            </div>

            {/* Staged copy: all frames rendered, CSS-driven (no React state ticks). Frame 1 visible at 0ms. */}
            <div className="relative min-h-[190px] w-full max-w-4xl sm:min-h-[220px]">
              {STAGES.map((s, i) => (
                <div
                  key={s.kicker}
                  className="absolute inset-0 flex flex-col items-center"
                  style={{
                    opacity: i === 0 ? 1 : 0,
                    animation: `introStage${i} ${REEL_MS}ms ${EASE} 0ms both`,
                    willChange: 'transform, opacity',
                  }}
                >
                  <p className="mb-4 font-telemetry text-[11px] uppercase tracking-[0.5em] sm:text-xs" style={{ color: accent }}>
                    {s.kicker}
                  </p>
                  <h1 className="max-w-5xl font-display text-5xl leading-[0.88] tracking-[0.04em] sm:text-7xl md:text-8xl" style={{ color: fg }}>
                    {IDENTITY_NAME.latin}
                  </h1>
                  <p className="mt-5 max-w-2xl font-telemetry text-[11px] uppercase tracking-[0.22em] leading-relaxed sm:text-xs md:text-sm" style={{ color: isDark ? 'rgba(236,234,230,0.84)' : 'rgba(17,17,23,0.78)' }}>
                    {s.sub}
                  </p>
                  <div className="mt-7 flex items-center gap-3 font-telemetry text-[10px] uppercase tracking-[0.28em]" style={{ color: isDark ? 'rgba(236,234,230,0.62)' : 'rgba(17,17,23,0.58)' }}>
                    <span style={{ color: accent }}>TAMESH BHAVE</span>
                    <span style={{ opacity: 0.45 }}>•</span>
                    <span>BEST-IN-CLASS CRAFT</span>
                    <span style={{ opacity: 0.45 }}>•</span>
                    <span style={{ color: accent2 }}>RELENTLESS EXECUTION</span>
                  </div>
                  <p className="mt-4 font-telemetry text-[9px] uppercase tracking-[0.3em]" style={{ color: isDark ? 'rgba(236,234,230,0.35)' : 'rgba(17,17,23,0.35)' }}>{s.micro}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
