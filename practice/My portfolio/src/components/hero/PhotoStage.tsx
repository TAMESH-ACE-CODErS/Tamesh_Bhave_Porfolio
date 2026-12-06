import { useRef, useState, type KeyboardEvent, type PointerEvent as ReactPointerEvent } from 'react';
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

const STAGE_LABEL = {
  photo: 'Photo',
  face: '3D Face',
  body: '3D Body',
} as const;

export default function PhotoStage({ className = '' }: { className?: string }) {
  const { theme } = useTheme();
  const { toggleMode, mode } = useHeroStage();
  const origin = useRef<{ x: number; y: number } | null>(null);
  const [hovered, setHovered] = useState(false);
  const isDark = theme === 'dark';
  // The first frame is pinned: no auto-swapping portraits, ever.
  const portrait = PORTRAITS[0];
  // Hover flips the pinned frame cleanly to the second (AI) photo + info overlay.
  const asset = hovered ? PORTRAITS[1] : portrait;
  const candidates = hovered ? asset.cutout : portrait.cutout;

  const nextAction =
    mode === 'photo' ? 'show the 3D face' : mode === 'face' ? 'show the 3D body' : 'return to the photo';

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
    <div
      className={`group relative ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      <div
        role="button"
        tabIndex={0}
        aria-label={`Fixed first-frame portrait of Tamesh Bhave. Tap to ${nextAction}. Currently showing ${STAGE_LABEL[mode]}.`}
        className="relative aspect-[4/5] w-full cursor-pointer overflow-hidden outline-none transition-shadow duration-500 focus-visible:ring-2"
        style={{ background: 'var(--bg-elev)', boxShadow: isDark ? '0 26px 70px -34px rgba(0,0,0,0.9)' : '0 26px 60px -38px rgba(17,17,23,0.45)' }}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => { origin.current = null; }}
        onKeyDown={onKeyDown}
      >
        {/* Fixed first frame — original background, never swapped automatically. */}
        <SmartImage
          candidates={candidates}
          alt="Tamesh Bhave"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.035]"
          fallback={
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-editorial text-[9rem] leading-none" style={{ color: 'var(--silver-dim)' }}>TB</span>
            </div>
          }
        />

        {/* Hover shine sweep */}
        <span aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <span className="absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-[linear-gradient(100deg,transparent,rgba(255,255,255,0.32),transparent)] opacity-0 transition-all duration-700 ease-out group-hover:left-[120%] group-hover:opacity-100" />
        </span>

        {/* Studio scrim keeps the text legible without hiding the frame. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: isDark
            ? 'linear-gradient(180deg, rgba(5,5,7,0.18) 0%, transparent 32%, transparent 55%, rgba(5,5,7,0.82) 100%)'
            : 'linear-gradient(180deg, rgba(250,249,246,0.16) 0%, transparent 32%, transparent 55%, rgba(250,249,246,0.86) 100%)' }}
        />

        {/* Offset hairline frame — editorial, not a box */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-4 border transition-all duration-500 group-hover:inset-3"
          style={{ borderColor: 'var(--silver-dim)', opacity: 0.6 }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 border-0 transition-all duration-500 group-hover:border"
          style={{ borderColor: 'var(--accent)' }}
        />

        {/* Stage state chips */}
        <div className="absolute left-4 top-4 z-20 flex gap-1">
          {(['photo', 'face', 'body'] as const).map((stage) => {
            const active = mode === stage;
            return (
              <span
                key={stage}
                className="rounded-full border px-2 py-0.5 font-telemetry text-[8px] uppercase tracking-[0.18em] backdrop-blur-sm transition-colors"
                style={{
                  borderColor: active ? 'var(--accent)' : 'var(--silver-dim)',
                  background: active ? 'var(--accent)' : 'var(--nav-bg)',
                  color: active ? 'var(--bg)' : 'var(--muted)',
                }}
              >
                {stage}
              </span>
            );
          })}
        </div>

        {/* Single hover menu */}
        <div
          className="absolute inset-x-0 bottom-0 z-10 translate-y-2 p-6 pt-16 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100"
          style={{ background: isDark ? 'linear-gradient(180deg, transparent, rgba(5,5,7,0.9) 45%)' : 'linear-gradient(180deg, transparent, rgba(250,249,246,0.94) 45%)' }}
        >
          <p className="font-display text-2xl leading-none" style={{ color: isDark ? '#eceae6' : '#111117' }}>Tamesh Bhave</p>
          <p className="mt-1 font-telemetry text-[10px] uppercase tracking-[0.28em]" style={{ color: 'var(--accent)' }}>
            Samadhnya · <span style={{ fontFamily: '"Noto Sans Devanagari", sans-serif' }}>{IDENTITY_NAME.petDevanagariShort}</span>
          </p>
          <ul className="mt-3 space-y-1">
            {POINTS.map((point) => (
              <li key={point} className="flex items-baseline gap-2 text-xs" style={{ color: isDark ? '#c9c6bd' : '#555562' }}>
                <span aria-hidden style={{ color: 'var(--accent)' }}>—</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 font-telemetry text-[9px] uppercase tracking-[0.22em]" style={{ color: 'var(--muted)' }}>
            Tap image — {nextAction}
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
