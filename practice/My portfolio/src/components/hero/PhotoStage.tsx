import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent as ReactPointerEvent } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../theme/ThemeContext';
import { useHeroStage } from './HeroStageContext';
import { PORTRAITS } from '../../data/heroAssets';
import SmartImage from './SmartImage';

const FLIP_MS = 680;

export default function PhotoStage({ className = '' }: { className?: string }) {
  const { theme } = useTheme();
  const { setStage } = useHeroStage();
  const [index, setIndex] = useState(0);
  const [flipping, setFlipping] = useState(false);
  const [direction, setDirection] = useState(1);
  const lock = useRef(false);
  const auto = useRef(true);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const isDark = theme === 'dark';
  const portrait = PORTRAITS[index];

  const flip = (dir = 1) => {
    if (lock.current) return;
    lock.current = true;
    setDirection(dir);
    setFlipping(true);
    window.setTimeout(() => {
      setIndex((i) => (i + (dir > 0 ? 1 : PORTRAITS.length - 1)) % PORTRAITS.length);
    }, 300);
    window.setTimeout(() => {
      setFlipping(false);
      lock.current = false;
    }, FLIP_MS);
  };

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (auto.current && !document.hidden) flip(1);
    }, 2800);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    auto.current = false;
    pointer.current = { x: e.clientX, y: e.clientY };
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const start = pointer.current;
    pointer.current = null;
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      // Coin-toss gesture.
      flip(dx < 0 ? 1 : -1);
      return;
    }
    setStage('face');
  };

  const onPointerCancel = () => {
    pointer.current = null;
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    auto.current = false;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setStage('face');
    }
    if (e.key === 'ArrowRight') flip(1);
    if (e.key === 'ArrowLeft') flip(-1);
  };

  return (
    <div className={`relative ${className}`}>
      <div className="relative aspect-[4/5] w-full [perspective:1500px]">
        <motion.div
          role="button"
          tabIndex={0}
          aria-label="Portrait — tap for 3D face, drag or hover to toss between photos"
          className="absolute inset-0 cursor-grab rounded-[2rem] border outline-none active:cursor-grabbing focus-visible:ring-2"
          style={{ borderColor: 'var(--border)', transformStyle: 'preserve-3d' }}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerCancel}
          onPointerEnter={(e) => {
            if (e.pointerType !== 'mouse') return;
            auto.current = false;
            flip(1);
          }}
          onKeyDown={onKeyDown}
          animate={flipping ? { rotateY: direction > 0 ? [0, 180, 360] : [360, 180, 0] } : { rotateY: 0 }}
          transition={flipping ? { duration: FLIP_MS / 1000, ease: [0.3, 0.05, 0.2, 1] } : { duration: 0.4 }}
        >
          {/* Front face — studio portrait. */}
          <div
            className="absolute inset-0 overflow-hidden rounded-[2rem]"
            style={{ backfaceVisibility: 'hidden', background: 'var(--bg-elev)' }}
          >
            <div
              className="absolute inset-0"
              style={{
                background: `radial-gradient(ellipse 70% 55% at 50% 22%, ${portrait.accent}26, transparent 62%), linear-gradient(170deg, var(--bg-elev) 0%, var(--bg) 78%)`,
              }}
            />
            <SmartImage
              candidates={portrait.support}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full scale-110 object-cover opacity-20 blur-2xl"
            />
            <div
              aria-hidden
              className="reel-grid absolute inset-0 opacity-25"
              style={{
                maskImage: 'linear-gradient(180deg, black, transparent 65%)',
                WebkitMaskImage: 'linear-gradient(180deg, black, transparent 65%)',
              }}
            />
            <SmartImage
              candidates={portrait.cutout}
              alt={`Tamesh Bhave — ${portrait.label}`}
              className="absolute inset-x-0 bottom-0 mx-auto h-[96%] w-auto max-w-full object-contain object-bottom p-3"
              style={{ filter: `drop-shadow(0 30px 38px ${isDark ? 'rgba(0,0,0,0.55)' : 'rgba(15,23,42,0.22)'})` }}
              fallback={
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-editorial text-[9rem] leading-none" style={{ color: 'var(--silver-dim)' }}>
                    TB
                  </span>
                </div>
              }
            />
            <div
              aria-hidden
              className="absolute inset-x-10 bottom-5 h-8 rounded-[100%] blur-xl"
              style={{ background: isDark ? 'rgba(0,0,0,0.55)' : 'rgba(15,23,42,0.14)' }}
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                boxShadow: 'inset 0 0 0 1px var(--border), inset 0 -70px 90px -40px rgba(0,0,0,0.45)',
              }}
            />
          </div>

          {/* Coin back — onyx / silver architectural face. */}
          <div
            className="absolute inset-0 overflow-hidden rounded-[2rem] border"
            style={{
              transform: 'rotateY(180deg)',
              backfaceVisibility: 'hidden',
              borderColor: 'var(--silver-dim)',
              background: isDark
                ? 'linear-gradient(145deg,#0a0a10 0%,#14141d 55%,#08080d 100%)'
                : 'linear-gradient(145deg,#f4f1ea 0%,#ffffff 55%,#e7e2d7 100%)',
            }}
          >
            <div className="reel-grid absolute inset-0 opacity-60" />
            <div className="absolute inset-5 border" style={{ borderColor: 'var(--silver-dim)' }} />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <span className="font-editorial text-[7rem] leading-none" style={{ color: isDark ? '#eceae6' : '#0f172a' }}>
                TB
              </span>
              <span className="font-telemetry text-[9px] uppercase tracking-[0.42em]" style={{ color: 'var(--muted)' }}>
                Dark Apex · 5.5 cm
              </span>
              <span className="h-px w-24" style={{ background: 'var(--accent)' }} />
            </div>
          </div>
        </motion.div>

        <div
          className="pointer-events-none absolute left-4 top-4 rounded-full border px-3 py-1 font-telemetry text-[9px] uppercase tracking-[0.24em]"
          style={{ background: 'var(--nav-bg)', borderColor: 'var(--border)', color: 'var(--text)' }}
        >
          {portrait.label}
        </div>
        <div
          className="pointer-events-none absolute right-4 top-4 rounded-full border px-3 py-1 font-telemetry text-[9px] uppercase tracking-[0.24em]"
          style={{ background: 'var(--nav-bg)', borderColor: 'var(--border)', color: 'var(--muted)' }}
        >
          {portrait.code}
        </div>
        <div
          className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between gap-2 rounded-full border px-3 py-1.5 font-telemetry text-[9px] uppercase tracking-[0.18em]"
          style={{ background: 'var(--nav-bg)', borderColor: 'var(--border)', color: 'var(--muted)' }}
        >
          <span>Hover / drag — toss</span>
          <span style={{ color: 'var(--accent)' }}>Tap — 3D face</span>
        </div>
      </div>
    </div>
  );
}
