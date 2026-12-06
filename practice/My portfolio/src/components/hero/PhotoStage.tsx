import { useRef, type KeyboardEvent, type PointerEvent as ReactPointerEvent } from 'react';
import { useTheme } from '../../theme/ThemeContext';
import { useHeroStage } from './HeroStageContext';
import { PORTRAITS } from '../../data/heroAssets';
import SmartImage from './SmartImage';
import { IDENTITY_NAME } from '../../data/identity';

const POINTS = [
  'Full-Stack & Applied AI Engineer',
  'Immersive 3D product builder',
  'B.Tech CSE, VIT-AP · 21',
  'IIT-B E-Summit Top 8 · 150+ DSA',
];

export default function PhotoStage({ className = '' }: { className?: string }) {
  const { theme } = useTheme();
  const { toggleMode, mode } = useHeroStage();
  const origin = useRef<{ x: number; y: number } | null>(null);
  const isDark = theme === 'dark';
  const portrait = PORTRAITS[0];

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    origin.current = { x: e.clientX, y: e.clientY };
  };

  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const start = origin.current;
    origin.current = null;
    if (!start) return;
    // Small movement = tap. Drags belong to page scroll / the 3D canvas.
    if (Math.hypot(e.clientX - start.x, e.clientY - start.y) > 12) return;
    toggleMode();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleMode();
    }
  };

  return (
    <div className={`group relative ${className}`}>
      <div
        role="button"
        tabIndex={0}
        aria-label={`Portrait of Tamesh Bhave. Tap to switch the 3D model between face and body. Currently showing ${mode}.`}
        className="relative aspect-[4/5] w-full cursor-pointer overflow-hidden outline-none focus-visible:ring-2"
        style={{ background: 'var(--bg-elev)' }}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => { origin.current = null; }}
        onKeyDown={onKeyDown}
      >
        {/* Full-frame support wash */}
        <SmartImage
          candidates={portrait.support}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        {/* Background-free cut-out */}
        <SmartImage
          candidates={portrait.cutout}
          alt="Tamesh Bhave"
          className="absolute inset-x-0 bottom-0 mx-auto h-[97%] w-auto max-w-full object-contain object-bottom p-2"
          style={{ filter: `drop-shadow(0 24px 32px ${isDark ? 'rgba(0,0,0,0.5)' : 'rgba(20,26,36,0.18)'})` }}
          fallback={
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-editorial text-[9rem] leading-none" style={{ color: 'var(--silver-dim)' }}>TB</span>
            </div>
          }
        />
        {/* Offset hairline frame — editorial, not a box */}
        <div aria-hidden className="pointer-events-none absolute inset-4 border" style={{ borderColor: 'var(--silver-dim)', opacity: 0.55 }} />

        {/* Single hover menu */}
        <div
          className="absolute inset-x-0 bottom-0 p-6 pt-16 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100"
          style={{ background: isDark ? 'linear-gradient(180deg, transparent, rgba(5,5,7,0.88) 45%)' : 'linear-gradient(180deg, transparent, rgba(247,243,234,0.92) 45%)' }}
        >
          <p className="font-display text-2xl leading-none" style={{ color: isDark ? '#eceae6' : '#141a24' }}>Tamesh Bhave</p>
          <p className="mt-1 font-telemetry text-[10px] uppercase tracking-[0.28em]" style={{ color: 'var(--accent)' }}>
            Samadhnya · <span style={{ fontFamily: '"Noto Sans Devanagari", sans-serif' }}>{IDENTITY_NAME.petDevanagari}</span>
          </p>
          <ul className="mt-3 space-y-1">
            {POINTS.map((point) => (
              <li key={point} className="flex items-baseline gap-2 text-xs" style={{ color: isDark ? '#c9c6bd' : '#4f5b6d' }}>
                <span aria-hidden style={{ color: 'var(--accent)' }}>—</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 font-telemetry text-[9px] uppercase tracking-[0.22em]" style={{ color: 'var(--muted)' }}>
            Tap image — {mode === 'face' ? 'show body model' : 'show face model'}
          </p>
        </div>
      </div>

      {/* Static caption for touch (hover is unavailable) */}
      <div className="mt-4 lg:hidden">
        <p className="font-display text-xl leading-none" style={{ color: 'var(--text)' }}>Tamesh Bhave</p>
        <p className="mt-1 font-telemetry text-[10px] uppercase tracking-[0.28em]" style={{ color: 'var(--accent)' }}>Samadhnya</p>
        <ul className="mt-2 space-y-1">
          {POINTS.map((point) => (
            <li key={point} className="flex items-baseline gap-2 text-xs" style={{ color: 'var(--muted)' }}>
              <span aria-hidden style={{ color: 'var(--accent)' }}>—</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
