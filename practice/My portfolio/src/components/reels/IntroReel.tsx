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

const STAGE_MS = 600;
const REEL_MS = 3000;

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
  { kicker: 'APEX // 04', title: IDENTITY_NAME.latin, sub: 'Full-Stack & Applied AI Engineer · 3D Product Architect · VIT-AP CSE', micro: 'APEX' },
] as const;

export function IntroReel({ theme, open, onDone }: IntroReelProps) {
  const [stage, setStage] = useState(0);
  const [exiting, setExiting] = useState(false);
  const doneRef = useRef(false);

  useEffect(() => {
    if (!open) return;
    doneRef.current = false;
    setExiting(false);
    setStage(0);
    audioEngine.playReel(theme);
    (document.activeElement as HTMLElement | null)?.blur?.();

    const interval = window.setInterval(() => {
      setStage((s) => Math.min(STAGES.length - 1, s + 1));
    }, STAGE_MS);

    const finish = () => {
      if (doneRef.current) return;
      doneRef.current = true;
      audioEngine.stopReel();
      setExiting(true);
      window.setTimeout(onDone, 260);
    };

    const finishFromKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      event.preventDefault();
      event.stopPropagation();
      finish();
    };

    const timer = window.setTimeout(finish, REEL_MS);
    window.addEventListener('pointerdown', finish, { once: true, capture: true });
    window.addEventListener('keydown', finishFromKey, { once: true, capture: true });

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timer);
      window.removeEventListener('pointerdown', finish, { capture: true });
      window.removeEventListener('keydown', finishFromKey, { capture: true });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, theme]);

  if (!open) return null;

  const isDark = theme === 'dark';
  const bg = isDark ? '#050507' : '#f4efe4';
  const ink = isDark ? '#eceae6' : '#141a24';
  const muted = isDark ? '#b8b5c2' : '#3f4a5a';
  const silver = isDark ? '#c9c6bd' : '#5f6b7d';
  const accent = isDark ? '#c8a15a' : '#0f766e';
  const cobalt = isDark ? '#8fa6c4' : '#115e59';
  const copy = STAGES[stage];
  const title = copy.title;
  const fontFamily = FONT_STACKS[stage] ?? FONT_STACKS[0];
  const textShadow = isDark
    ? `0 1px 0 rgba(255,255,255,0.16), 0 2px 0 rgba(0,0,0,0.95), 0 18px 40px rgba(0,0,0,0.75), 0 0 34px ${accent}55`
    : `0 1px 0 rgba(255,255,255,0.95), 0 2px 0 rgba(20,26,36,0.18), 0 14px 30px rgba(20,26,36,0.18), 0 0 28px ${accent}33`;

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    audioEngine.stopReel();
    setExiting(true);
    window.setTimeout(onDone, 260);
  };

  return (
    <div
      className="fixed inset-0 z-[80] isolate overflow-hidden"
      style={{ background: bg }}
      onClick={finish}
      role="presentation"
    >
      <div aria-hidden className="absolute inset-0 z-0" style={{ background: bg }} />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-0 h-full overflow-hidden">
        <div className="animate-reel-scan absolute inset-x-0 top-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${silver}, transparent)`, opacity: 0.6 }} />
      </div>

      {/* Rotating black onyx square centerpiece */}
      <div aria-hidden className="absolute inset-0 z-0 flex items-center justify-center">
        <motion.div
          animate={{ rotate: stage * 90, scale: stage === 4 ? 1.04 : 1 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-[min(62vw,340px)] w-[min(62vw,340px)] sm:h-[340px] sm:w-[340px]"
        >
          <div
            className="absolute inset-0 border"
            style={{
              background: isDark
                ? 'linear-gradient(145deg, #16161d 0%, #060608 45%, #111118 100%)'
                : 'linear-gradient(145deg, #fffdf8 0%, #e7dfcd 48%, #f8f3e8 100%)',
              borderColor: silver,
              boxShadow: isDark
                ? `0 0 0 1px rgba(201,198,189,0.18), 0 30px 90px rgba(0,0,0,0.72), inset 0 1px 0 rgba(255,255,255,0.08), inset 0 0 0 18px rgba(0,0,0,0.22)`
                : `0 0 0 1px rgba(17,17,23,0.14), 0 24px 70px rgba(17,17,23,0.14), inset 0 1px 0 rgba(255,255,255,0.9), inset 0 0 0 18px rgba(15,118,110,0.05)`,
            }}
          />
          <div className="absolute inset-[18px] border" style={{ borderColor: isDark ? 'rgba(201,198,189,0.18)' : 'rgba(20,26,36,0.14)' }} />
          <div className="absolute inset-[34px] border" style={{ borderColor: isDark ? 'rgba(200,161,90,0.2)' : 'rgba(15,118,110,0.2)' }} />
          {[
            'left-0 top-0 border-l-2 border-t-2',
            'right-0 top-0 border-r-2 border-t-2',
            'left-0 bottom-0 border-l-2 border-b-2',
            'right-0 bottom-0 border-r-2 border-b-2',
          ].map((pos, i) => (
            <span key={i} className={`absolute h-5 w-5 ${pos}`} style={{ borderColor: accent }} />
          ))}
          <span className="absolute left-4 top-3 font-telemetry text-[9px] uppercase tracking-[0.34em]" style={{ color: silver }}>ONYX</span>
          <span className="absolute bottom-3 right-4 font-telemetry text-[9px] uppercase tracking-[0.34em]" style={{ color: cobalt }}>3.0 S</span>
          <span className="absolute bottom-4 left-4 h-[3px] w-10" style={{ background: accent }} />
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={{ rotate: -(stage * 90) }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="font-editorial text-7xl leading-none sm:text-8xl" style={{ color: isDark ? 'rgba(236,234,230,0.07)' : 'rgba(20,26,36,0.06)' }}>A</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Narrative */}
      <motion.div
        className="relative z-10 flex min-h-full flex-col items-center justify-center px-6 text-center"
        animate={{ opacity: exiting ? 0 : 1, y: exiting ? -14 : 0 }}
        transition={{ duration: 0.28, ease: 'easeIn' }}
      >
        <div className="w-full max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={stage}
              initial={{ opacity: 0, y: 22, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -18, filter: 'blur(8px)' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-telemetry text-[10px] uppercase tracking-[0.42em] sm:text-xs" style={{ color: accent }}>
                {copy.kicker}
              </p>
              <h2
                className="mt-6 leading-[0.95]"
                style={{ color: ink, fontFamily, fontSize: 'clamp(2.6rem, 8.5vw, 7rem)', textShadow, letterSpacing: stage === 0 ? '0.01em' : undefined }}
              >
                {title}
              </h2>
              <p className="mt-5 font-telemetry text-[13px] font-semibold uppercase tracking-[0.3em] sm:text-sm md:text-base" style={{ color: cobalt }}>
                <span className="font-devanagari" style={{ fontFamily: '"Noto Sans Devanagari", sans-serif' }}>{IDENTITY_NAME.petDevanagari}</span>
                <span style={{ color: muted }}> · </span>
                <span style={{ color: silver }}>Samadhnya</span>
              </p>
              <div className="mx-auto mt-7 max-w-3xl">
                <p
                  className="mx-auto inline-block rounded-sm border px-4 py-3 font-display text-[1.15rem] font-semibold leading-snug tracking-[0.01em] sm:px-6 sm:text-[1.35rem] md:text-[1.45rem]"
                  style={{
                    color: ink,
                    borderColor: isDark ? 'rgba(200,161,90,0.45)' : 'rgba(15,118,110,0.35)',
                    background: isDark ? 'linear-gradient(180deg, rgba(18,18,22,0.92), rgba(8,8,10,0.88))' : 'linear-gradient(180deg, rgba(255,255,255,0.96), rgba(236,248,245,0.94))',
                    boxShadow: isDark ? `0 10px 34px rgba(0,0,0,0.45), 0 0 0 1px rgba(200,161,90,0.12), 0 0 28px ${accent}22` : `0 10px 28px rgba(15,118,110,0.12), 0 0 0 1px rgba(15,118,110,0.08), 0 0 24px ${accent}18`,
                    textShadow: isDark ? '0 8px 28px rgba(0,0,0,0.55)' : '0 8px 24px rgba(11,37,35,0.10)',
                  }}
                >
                  {copy.sub}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>

      <motion.div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-4 px-5 pb-5 font-telemetry text-[9px] uppercase tracking-[0.28em] sm:px-8 sm:pb-7 sm:text-[10px]"
        style={{ color: muted }}
        animate={{ opacity: exiting ? 0 : 1 }}
        transition={{ duration: 0.2 }}
      >
        <span>T-00:0{Math.max(0, 3 - Math.min(stage, 3))} // 03:00</span>
        <span className="hidden sm:inline" style={{ color: silver }}>{isDark ? 'DARK APEX · ONYX' : 'CONQUEROR · IVORY'}</span>
        <span>Tap / press any key to skip</span>
      </motion.div>
    </div>
  );
}
