import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { audioEngine } from '../../audio/AudioEngine';
import type { Theme } from '../../theme/ThemeContext';

interface IntroReelProps {
  theme: Theme;
  open: boolean;
  onDone: () => void;
}

const STAGE_MS = 1000;
const REEL_MS = 5000;
const TILE_PX = 208; // 5.5 cm at 96 dpi

const STAGES = [
  {
    kicker: 'BOOT // 00',
    titleDark: 'DARK APEX',
    titleLight: 'THE CONQUEROR',
    sub: 'Architecting intelligent systems with onyx discipline and silver precision.',
  },
  {
    kicker: 'IDENTITY // 01',
    titleDark: 'TAMESH BHAVE',
    titleLight: 'TAMESH BHAVE',
    sub: 'Full-stack engineer · Applied AI · 3D product architect.',
  },
  {
    kicker: 'SYSTEMS // 02',
    titleDark: 'Intelligence, engineered',
    titleLight: 'Intelligence, composed',
    sub: 'Computer vision, AI agents and real-time 3D products that ship.',
  },
  {
    kicker: 'LEVERAGE // 03',
    titleDark: 'High-leverage execution',
    titleLight: 'High-leverage execution',
    sub: 'From blank repository to deployed system — designed, built, measured.',
  },
  {
    kicker: 'APEX // 04',
    titleDark: 'BUILT TO SHIP',
    titleLight: 'BUILT TO SHIP',
    sub: 'Design. Engineer. Deploy. Iterate.',
  },
] as const;

interface TileSpec {
  left: string;
  top: string;
  label: string;
  micro: string;
  rotate: number;
  delay: number;
  hideSmall?: boolean;
}

const TILES: TileSpec[] = [
  { left: '3%', top: '13%', label: 'I', micro: '5.5 CM', rotate: -2, delay: 0.05 },
  { left: '79%', top: '7%', label: 'II', micro: '208 PX', rotate: 2.4, delay: 0.12 },
  { left: '9%', top: '66%', label: 'III', micro: 'MODULE', rotate: 1.2, delay: 0.2, hideSmall: true },
  { left: '74%', top: '62%', label: 'IV', micro: 'SILVER', rotate: -1.6, delay: 0.28, hideSmall: true },
  { left: '41%', top: '83%', label: 'V', micro: 'ONYX', rotate: 0.8, delay: 0.36, hideSmall: true },
  { left: '62%', top: '29%', label: 'VI', micro: 'APEX', rotate: -2.8, delay: 0.44, hideSmall: true },
  { left: '24%', top: '31%', label: 'VII', micro: 'ARCHIVE', rotate: 1.8, delay: 0.52, hideSmall: true },
];

function Tile({ spec, stage, silver, accent, ink }: { spec: TileSpec; stage: number; silver: string; accent: string; ink: string }) {
  const apex = stage >= 4;
  return (
    <motion.div
      aria-hidden
      className={`absolute ${spec.hideSmall ? 'hidden md:block' : 'hidden sm:block'}`}
      style={{ left: spec.left, top: spec.top, width: TILE_PX, height: TILE_PX }}
      initial={{ opacity: 0, y: 30, rotate: spec.rotate - 3 }}
      animate={{ opacity: apex ? 0.22 : 0.72, y: 0, rotate: spec.rotate, scale: apex ? 0.94 : 1 }}
      transition={{ duration: 0.9, delay: spec.delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className="relative h-full w-full border"
        style={{
          borderColor: 'var(--silver-dim)',
          background:
            'linear-gradient(145deg, color-mix(in srgb, var(--silver) 9%, transparent), transparent 55%, color-mix(in srgb, var(--silver) 5%, transparent))',
        }}
      >
        <span className="absolute inset-3 border" style={{ borderColor: 'var(--silver-dim)', opacity: 0.35 }} />
        {[
          { left: '-1px', top: '-1px', borderLeft: `2px solid ${silver}`, borderTop: `2px solid ${silver}` },
          { right: '-1px', top: '-1px', borderRight: `2px solid ${silver}`, borderTop: `2px solid ${silver}` },
          { left: '-1px', bottom: '-1px', borderLeft: `2px solid ${silver}`, borderBottom: `2px solid ${silver}` },
          { right: '-1px', bottom: '-1px', borderRight: `2px solid ${silver}`, borderBottom: `2px solid ${silver}` },
        ].map((s, i) => (
          <span key={i} className="absolute h-3 w-3" style={s} />
        ))}
        <span
          className="absolute left-4 top-3 font-telemetry text-[9px] uppercase tracking-[0.34em]"
          style={{ color: silver }}
        >
          {spec.label}
        </span>
        <span className="absolute bottom-3 right-4 font-editorial text-xl leading-none" style={{ color: ink }}>
          {spec.micro}
        </span>
        <span className="absolute bottom-4 left-4 h-[3px] w-9" style={{ background: accent }} />
      </div>
    </motion.div>
  );
}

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

    // The reel is a boot overlay: drop focus from the page underneath so a
    // skip key cannot re-activate the control that opened the reel.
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
  const ink = isDark ? '#eceae6' : '#0f172a';
  const muted = isDark ? '#9a97a3' : '#475569';
  const silver = isDark ? '#c9c6bd' : '#6b7280';
  const accent = isDark ? '#c8a15a' : '#b45309';
  const bg = isDark ? '#050507' : '#f4f1ea';
  const copy = STAGES[stage];
  const title = isDark ? copy.titleDark : copy.titleLight;

  return (
    <div
      className="fixed inset-0 z-[80] isolate overflow-hidden"
      style={{ background: bg }}
      onClick={() => {
        if (doneRef.current) return;
        doneRef.current = true;
        audioEngine.stopReel();
        setExiting(true);
        window.setTimeout(onDone, 420);
      }}
      role="presentation"
    >
      {/* Opaque base layer: nothing behind the reel can ever bleed through. */}
      <div aria-hidden className="absolute inset-0 z-0" style={{ background: bg }} />

      {/* Full-bleed 5.5cm architectural grid. */}
      <div
        aria-hidden
        className="reel-grid absolute inset-0 z-0 opacity-70"
        style={{
          maskImage: 'radial-gradient(ellipse 75% 70% at 50% 46%, black 20%, transparent 78%)',
          WebkitMaskImage: 'radial-gradient(ellipse 75% 70% at 50% 46%, black 20%, transparent 78%)',
        }}
      />

      {/* Silver scan line. */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-0 h-full overflow-hidden">
        <div
          className="animate-reel-scan absolute inset-x-0 top-0 h-px"
          style={{ background: `linear-gradient(90deg, transparent, ${silver}, transparent)`, opacity: 0.55 }}
        />
      </div>

      {/* Tile choreography. */}
      <motion.div
        aria-hidden
        className="absolute inset-0 z-0"
        animate={{ scale: stage >= 4 ? 1.04 : 1, rotate: stage * 0.4 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
      >
        {TILES.map((spec) => (
          <Tile key={spec.label} spec={spec} stage={stage} silver={silver} accent={accent} ink={ink} />
        ))}
      </motion.div>

      {/* Giant apex monogram at the final beat. */}
      <AnimatePresence>
        {stage >= 3 && (
          <motion.div
            key="monogram"
            aria-hidden
            className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center"
            initial={{ opacity: 0, scale: 1.12 }}
            animate={{ opacity: isDark ? 0.06 : 0.05, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
          >
            <span className="font-editorial leading-none" style={{ fontSize: 'min(52vw, 34rem)', color: ink }}>
              A
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Narrative copy. */}
      <motion.div
        className="relative z-10 flex min-h-full flex-col items-center justify-center px-6 text-center"
        animate={{ opacity: exiting ? 0 : 1, y: exiting ? -14 : 0 }}
        transition={{ duration: 0.36, ease: 'easeIn' }}
      >
        <div className="w-full max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={stage}
              initial={{ opacity: 0, y: 22, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -18, filter: 'blur(6px)' }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-telemetry text-[10px] uppercase tracking-[0.42em] sm:text-xs" style={{ color: accent }}>
                {copy.kicker}
              </p>
              <h2
                className="mt-5 font-editorial leading-[0.95]"
                style={{ color: ink, fontSize: 'clamp(2.9rem, 9vw, 7.5rem)' }}
              >
                {title}
              </h2>
              <p
                className="mx-auto mt-6 max-w-xl text-sm leading-relaxed sm:text-base"
                style={{ color: muted }}
              >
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

      {/* Micro-telemetry. */}
      <motion.div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-4 px-5 pb-5 font-telemetry text-[9px] uppercase tracking-[0.28em] sm:px-8 sm:pb-7 sm:text-[10px]"
        style={{ color: muted }}
        animate={{ opacity: exiting ? 0 : 1 }}
        transition={{ duration: 0.3 }}
      >
        <span>T-00:0{Math.min(stage + 1, 5)} // 05:00</span>
        <span className="hidden sm:inline">SILVER · ONYX · 5.5 CM MODULE</span>
        <span>Tap / press any key to skip</span>
      </motion.div>
    </div>
  );
}
