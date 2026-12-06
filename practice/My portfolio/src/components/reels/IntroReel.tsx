import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { audioEngine } from '../../audio/AudioEngine';
import type { Theme } from '../../theme/ThemeContext';
import { IDENTITY_NAME } from '../../data/identity';

interface IntroReelProps {
  theme: Theme;
  open: boolean;
  onDone: () => void;
}

const STAGE_MS = 900;
const REEL_MS = 4500;

const FONT_STACKS = [
  '"Italiana", "Times New Roman", serif',
  '"Space Grotesk", Calibri, sans-serif',
  '"Great Vibes", "Dancing Script", cursive',
  '"Dancing Script", "Great Vibes", cursive',
  '"Italiana", "Times New Roman", serif',
] as const;

const STAGES = [
  { kicker: 'IDENTITY // 00', title: IDENTITY_NAME.latin, sub: 'Full-Stack & Applied AI Engineer · 3D Product Architect · VIT-AP CSE', micro: 'BOOT' },
  { kicker: 'CRAFT // 01', title: IDENTITY_NAME.latin, sub: 'Best-in-Class Craft — systems that feel inevitable.', micro: 'CRAFT' },
  { kicker: 'EXECUTION // 02', title: IDENTITY_NAME.latin, sub: 'Relentless Execution — from idea to shipped reality.', micro: 'EXECUTE' },
  { kicker: 'DELIVERY // 03', title: IDENTITY_NAME.latin, sub: 'High-Velocity Delivery — precision under pressure.', micro: 'DELIVER' },
  { kicker: 'APEX // 04', title: IDENTITY_NAME.latin, sub: 'DARK APEX — masterclass begins.', micro: 'APEX' },
] as const;

export function IntroReel({ theme, open, onDone }: IntroReelProps) {
  const [stage, setStage] = useState(0);
  const finished = useRef(false);
  const skippedRef = useRef(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    if (!open) return;
    const timers = STAGES.map((_, i) => window.setTimeout(() => setStage(i), i * STAGE_MS));
    return () => timers.forEach(window.clearTimeout);
  }, [open]);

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

  const font = FONT_STACKS[Math.min(stage, FONT_STACKS.length - 1)];
  const isDark = theme !== 'light';
  const bg = isDark ? '#050507' : '#f6f4ef';
  const fg = isDark ? '#eceae6' : '#111117';
  const accent = isDark ? '#c8a15a' : '#0d5c63';
  const accent2 = isDark ? '#8a6a32' : '#0a7a83';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="intro-reel"
          className="fixed inset-0 z-[80] flex items-center justify-center overflow-hidden"
          style={{ backgroundColor: bg, color: fg, isolation: 'isolate' }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.015, filter: 'blur(10px)' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          role="dialog"
          aria-label="Intro reel. Tap or press any key to skip."
        >
          {/* Layered atmosphere (maximalist, but lightweight DOM/CSS) */}
          <motion.div className="pointer-events-none absolute inset-0" style={{ background: isDark ? 'radial-gradient(ellipse at 50% 40%, rgba(200,161,90,0.16) 0%, rgba(5,5,7,0) 55%), radial-gradient(ellipse at 20% 80%, rgba(120,90,40,0.12) 0%, transparent 50%)' : 'radial-gradient(ellipse at 50% 40%, rgba(13,92,99,0.12) 0%, rgba(246,244,239,0) 55%), radial-gradient(ellipse at 80% 75%, rgba(10,122,131,0.10) 0%, transparent 50%)' }} />
          <motion.div className="pointer-events-none absolute inset-0" animate={{ opacity: [0.35, 0.7, 0.35], scale: [1, 1.04, 1] }} transition={{ duration: 4.5, ease: 'easeInOut' }} style={{ background: isDark ? 'radial-gradient(circle at 50% 50%, rgba(200,161,90,0.10), transparent 45%)' : 'radial-gradient(circle at 50% 50%, rgba(13,92,99,0.10), transparent 45%)' }} />

          {/* Orbiting rings */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <motion.div className="absolute rounded-full border" style={{ width: 'min(78vw, 760px)', height: 'min(78vw, 760px)', borderColor: isDark ? 'rgba(200,161,90,0.18)' : 'rgba(13,92,99,0.18)' }} animate={{ rotate: 360 }} transition={{ duration: 18, repeat: Infinity, ease: 'linear' }} />
            <motion.div className="absolute rounded-full border" style={{ width: 'min(56vw, 540px)', height: 'min(56vw, 540px)', borderColor: isDark ? 'rgba(236,234,230,0.10)' : 'rgba(17,17,23,0.10)' }} animate={{ rotate: -360 }} transition={{ duration: 14, repeat: Infinity, ease: 'linear' }} />
            <motion.div className="absolute rounded-full border" style={{ width: 'min(36vw, 340px)', height: 'min(36vw, 340px)', borderColor: isDark ? 'rgba(200,161,90,0.28)' : 'rgba(13,92,99,0.26)' }} animate={{ scale: [1, 1.04, 1], opacity: [0.6, 1, 0.6] }} transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }} />
            {[0, 90, 180, 270].map((deg) => (
              <motion.span key={deg} className="absolute left-1/2 top-1/2 h-2 w-2 rounded-full" style={{ backgroundColor: accent, transformOrigin: '0 0' }} animate={{ rotate: [deg, deg + 360] }} transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}>
                <span style={{ position: 'absolute', transform: `translateX(min(18vw, 170px))` }} />
              </motion.span>
            ))}
          </div>

          {/* Corner telemetry */}
          <div className="pointer-events-none absolute left-6 top-6 font-telemetry text-[10px] uppercase tracking-[0.35em]" style={{ color: accent }}>
            <motion.span animate={{ opacity: [0.35, 1, 0.35] }} transition={{ duration: 1.2, repeat: Infinity }}>●</motion.span>{' '}
            {STAGES[stage]?.micro} / APEX-00{stage + 1}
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

          {/* Central emblem (clean geometric diamond, NO stray letter) */}
          <div className="relative z-10 flex flex-col items-center px-6 text-center">
            <motion.div className="relative mb-8 flex items-center justify-center" style={{ width: 'min(44vw, 280px)', height: 'min(44vw, 280px)' }} initial={{ scale: 0.7, opacity: 0, rotate: -20 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
              <motion.div className="absolute inset-0 rotate-45 border" style={{ borderColor: accent, background: isDark ? 'linear-gradient(145deg, rgba(24,24,30,0.96), rgba(8,8,10,0.98))' : 'linear-gradient(145deg, rgba(255,255,255,0.92), rgba(230,250,245,0.95))', boxShadow: isDark ? `0 0 0 1px rgba(200,161,90,0.25), 0 30px 100px rgba(0,0,0,0.65), 0 0 80px rgba(200,161,90,0.12)` : `0 0 0 1px rgba(13,92,99,0.18), 0 30px 90px rgba(13,92,99,0.12)` }} />
              <motion.div className="absolute inset-[14%] rotate-45 border" style={{ borderColor: isDark ? 'rgba(236,234,230,0.22)' : 'rgba(13,92,99,0.25)' }} animate={{ rotate: [45, 50, 45] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} />
              <motion.div className="absolute inset-[28%] rotate-45 border" style={{ borderColor: isDark ? 'rgba(200,161,90,0.35)' : 'rgba(13,92,99,0.35)' }} />
              <div className="absolute inset-[20%] overflow-hidden rotate-45">
                <div className="absolute inset-0" style={{ background: isDark ? 'linear-gradient(135deg, rgba(255,255,255,0.10) 0%, transparent 35%, transparent 65%, rgba(200,161,90,0.14) 100%)' : 'linear-gradient(135deg, rgba(255,255,255,0.75) 0%, transparent 35%, transparent 65%, rgba(13,92,99,0.10) 100%)' }} />
              </div>
              <motion.div className="absolute h-[72%] w-px" style={{ background: `linear-gradient(180deg, transparent, ${accent}, transparent)` }} animate={{ opacity: [0.3, 0.9, 0.3] }} transition={{ duration: 2.2, repeat: Infinity }} />
              <motion.div className="absolute w-[72%] h-px" style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }} animate={{ opacity: [0.3, 0.9, 0.3] }} transition={{ duration: 2.2, repeat: Infinity, delay: 0.4 }} />
              <motion.div className="absolute" style={{ width: 18, height: 18, transform: 'rotate(45deg)', backgroundColor: accent, boxShadow: `0 0 30px ${accent}` }} animate={{ scale: [1, 1.35, 1], opacity: [0.7, 1, 0.7] }} transition={{ duration: 1.8, repeat: Infinity }} />
            </motion.div>

            <AnimatePresence mode="wait">
              <motion.div key={stage} initial={{ opacity: 0, y: 26, filter: 'blur(10px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -18, filter: 'blur(8px)' }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }} className="flex flex-col items-center">
                <p className="mb-4 font-telemetry text-[11px] uppercase tracking-[0.5em] sm:text-xs" style={{ color: accent }}>
                  {STAGES[stage]?.kicker}
                </p>

                <h1 className="max-w-5xl font-display text-5xl leading-[0.88] tracking-[0.04em] sm:text-7xl md:text-8xl" style={{ fontFamily: font, color: fg, textShadow: isDark ? '0 0 60px rgba(200,161,90,0.12)' : '0 0 50px rgba(13,92,99,0.08)' }}>
                  {STAGES[stage]?.title}
                </h1>

                <motion.p className="mt-5 max-w-2xl font-telemetry text-[11px] uppercase tracking-[0.22em] leading-relaxed sm:text-xs md:text-sm" style={{ color: isDark ? 'rgba(236,234,230,0.84)' : 'rgba(17,17,23,0.78)' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15, duration: 0.4 }}>
                  {STAGES[stage]?.sub}
                </motion.p>

                <div className="mt-7 flex items-center gap-3 font-telemetry text-[10px] uppercase tracking-[0.28em]" style={{ color: isDark ? 'rgba(236,234,230,0.62)' : 'rgba(17,17,23,0.58)' }}>
                  <span style={{ color: accent }}>TAMESH BHAVE</span>
                  <span style={{ opacity: 0.45 }}>•</span>
                  <span>BEST-IN-CLASS CRAFT</span>
                  <span style={{ opacity: 0.45 }}>•</span>
                  <span style={{ color: accent2 }}>RELENTLESS EXECUTION</span>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-10 flex items-center gap-2">
              {STAGES.map((_, i) => (
                <motion.span key={i} className="block h-[3px] rounded-full" style={{ backgroundColor: i <= stage ? accent : (isDark ? 'rgba(236,234,230,0.16)' : 'rgba(17,17,23,0.14)') }} animate={{ width: i === stage ? 42 : 14, opacity: i <= stage ? 1 : 0.55 }} transition={{ duration: 0.3 }} />
              ))}
            </div>
          </div>

          {/* Progress / scan bar */}
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-[3px]" style={{ background: isDark ? 'rgba(236,234,230,0.08)' : 'rgba(17,17,23,0.08)' }}>
            <motion.div className="h-full" style={{ background: `linear-gradient(90deg, ${accent2}, ${accent})`, boxShadow: `0 0 24px ${accent}` }} initial={{ width: '0%' }} animate={{ width: '100%' }} transition={{ duration: REEL_MS / 1000, ease: 'linear' }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
