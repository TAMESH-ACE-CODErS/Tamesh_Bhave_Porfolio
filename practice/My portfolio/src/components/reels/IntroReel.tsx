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

const STAGE_MS = 1000;
const REEL_MS = 5000;

const FONT_STACKS = [
  '"Italiana", "Times New Roman", serif',
  '"Space Grotesk", Calibri, sans-serif',
  '"Great Vibes", "Dancing Script", cursive',
  '"Dancing Script", "Great Vibes", cursive',
  '"Italiana", "Times New Roman", serif',
] as const;

// Every beat features the name (cycling font style per rotation) with the
// pet name present throughout; delivery copy supports, never replaces it.
const STAGES = [
  { kicker: 'IDENTITY // 00', title: IDENTITY_NAME.latin, sub: 'Full-Stack & Applied AI Engineer', micro: 'BOOT' },
  { kicker: 'CRAFT // 01', title: IDENTITY_NAME.latin, sub: 'Best-in-Class Craft', micro: 'CRAFT' },
  { kicker: 'EXECUTION // 02', title: IDENTITY_NAME.latin, sub: 'Relentless Execution', micro: 'EXECUTE' },
  { kicker: 'DELIVERY // 03', title: IDENTITY_NAME.latin, sub: 'High-Velocity Delivery', micro: 'DELIVER' },
  { kicker: 'APEX // 04', title: IDENTITY_NAME.latin, sub: 'Best-in-Class Craft • Relentless Execution • High-Velocity Delivery', micro: 'APEX' },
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
      window.setTimeout(onDone, 420);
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
  const muted = isDark ? '#9a97a3' : '#4f5b6d';
  const silver = isDark ? '#c9c6bd' : '#5f6b7d';
  const accent = isDark ? '#c8a15a' : '#9a6a1f';
  const cobalt = isDark ? '#8fa6c4' : '#1f3a8a';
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
    window.setTimeout(onDone, 420);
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
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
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
                : `0 0 0 1px rgba(20,26,36,0.14), 0 24px 70px rgba(20,26,36,0.14), inset 0 1px 0 rgba(255,255,255,0.9), inset 0 0 0 18px rgba(154,106,31,0.04)`,
            }}
          />
          <div className="absolute inset-[18px] border" style={{ borderColor: isDark ? 'rgba(201,198,189,0.18)' : 'rgba(20,26,36,0.14)' }} />
          <div className="absolute inset-[34px] border" style={{ borderColor: isDark ? 'rgba(200,161,90,0.2)' : 'rgba(31,58,138,0.18)' }} />
          {[
            'left-0 top-0 border-l-2 border-t-2',
            'right-0 top-0 border-r-2 border-t-2',
            'left-0 bottom-0 border-l-2 border-b-2',
            'right-0 bottom-0 border-r-2 border-b-2',
          ].map((pos, i) => (
            <span key={i} className={`absolute h-5 w-5 ${pos}`} style={{ borderColor: accent }} />
          ))}
          <span className="absolute left-4 top-3 font-telemetry text-[9px] uppercase tracking-[0.34em]" style={{ color: silver }}>ONYX</span>
          <span className="absolute bottom-3 right-4 font-telemetry text-[9px] uppercase tracking-[0.34em]" style={{ color: cobalt }}>5.5 CM</span>
          <span className="absolute bottom-4 left-4 h-[3px] w-10" style={{ background: accent }} />
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={{ rotate: -(stage * 90) }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="font-editorial text-7xl leading-none sm:text-8xl" style={{ color: isDark ? 'rgba(236,234,230,0.07)' : 'rgba(20,26,36,0.06)' }}>A</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Narrative */}
      <motion.div
        className="relative z-10 flex min-h-full flex-col items-center justify-center px-6 text-center"
        animate={{ opacity: exiting ? 0 : 1, y: exiting ? -14 : 0 }}
        transition={{ duration: 0.36, ease: 'easeIn' }}
      >
        <div className="w-full max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={stage}
              initial={{ opacity: 0, y: 22, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -18, filter: 'blur(8px)' }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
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
              <p className="mt-4 font-telemetry text-[11px] uppercase tracking-[0.28em] sm:text-xs" style={{ color: cobalt }}>
                <span className="font-devanagari" style={{ fontFamily: '"Noto Sans Devanagari", sans-serif' }}>{IDENTITY_NAME.petDevanagari}</span>
                <span style={{ color: muted }}> · </span>
                <span style={{ color: silver }}>Samadhnya</span>
              </p>
              <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed sm:text-base" style={{ color: muted }}>
                {copy.sub}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mx-auto mt-10 flex max-w-xs gap-2" aria-hidden>
            {STAGES.map((s, i) => (
              <motion.span
                key={s.kicker}
                className="h-px flex-1 origin-left"
                style={{ background: i <= stage ? accent : 'var(--silver-dim)' }}
                initial={false}
                animate={{ scaleX: i <= stage ? 1 : 0.55, opacity: i <= stage ? 1 : 0.5 }}
                transition={{ duration: 0.35 }}
              />
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-4 px-5 pb-5 font-telemetry text-[9px] uppercase tracking-[0.28em] sm:px-8 sm:pb-7 sm:text-[10px]"
        style={{ color: muted }}
        animate={{ opacity: exiting ? 0 : 1 }}
        transition={{ duration: 0.3 }}
      >
        <span>T-00:0{Math.min(stage + 1, 5)} // 05:00</span>
        <span className="hidden sm:inline" style={{ color: silver }}>{isDark ? 'DARK APEX · ONYX' : 'CONQUEROR · IVORY'}</span>
        <span>Tap / press any key to skip</span>
      </motion.div>
    </div>
  );
}
