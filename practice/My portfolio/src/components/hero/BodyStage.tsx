import { useRef, type PointerEvent as ReactPointerEvent } from 'react';
import { motion } from 'framer-motion';
import { BodyCameraStage } from '../../3d/BodyCameraStage';
import { useHeroStage } from './HeroStageContext';

export default function BodyStage({ className = '' }: { className?: string }) {
  const { setStage } = useHeroStage();
  const start = useRef<{ x: number; y: number } | null>(null);

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    start.current = { x: e.clientX, y: e.clientY };
  };

  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const origin = start.current;
    start.current = null;
    if (!origin) return;
    const distance = Math.hypot(e.clientX - origin.x, e.clientY - origin.y);
    if (distance < 8) setStage('photo');
  };

  return (
    <div className={`relative ${className}`}>
      <div
        role="button"
        tabIndex={0}
        aria-label="3D body model — scroll to rotate, drag to orbit, tap to return to the portrait"
        className="relative aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-[2rem] border outline-none focus-visible:ring-2"
        style={{ background: 'var(--card)', borderColor: 'var(--border)' }}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setStage('photo');
          }
        }}
      >
        <BodyCameraStage />
        <div
          className="pointer-events-none absolute left-4 top-4 rounded-full border px-3 py-1 font-telemetry text-[9px] uppercase tracking-[0.24em]"
          style={{ background: 'var(--nav-bg)', borderColor: 'var(--border)', color: 'var(--text)' }}
        >
          Body 3D · persistent
        </div>
        <div
          className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between gap-2 rounded-full border px-3 py-1.5 font-telemetry text-[9px] uppercase tracking-[0.18em]"
          style={{ background: 'var(--nav-bg)', borderColor: 'var(--border)', color: 'var(--muted)' }}
        >
          <span>Scroll — CW / CCW</span>
          <span style={{ color: 'var(--accent)' }}>Tap — photo</span>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setStage('face')}
          className="rounded-full border px-3 py-1.5 font-telemetry text-[10px] uppercase tracking-[0.18em]"
          style={{ background: 'var(--card)', borderColor: 'var(--border)', color: 'var(--text)' }}
        >
          ← Face
        </button>
        <button
          type="button"
          onClick={() => setStage('photo')}
          className="rounded-full border px-3 py-1.5 font-telemetry text-[10px] uppercase tracking-[0.18em]"
          style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent)', color: 'var(--text)' }}
        >
          Back to photo
        </button>
        <motion.span
          className="font-telemetry text-[9px] uppercase tracking-[0.18em]"
          style={{ color: 'var(--muted)' }}
          animate={{ opacity: [0.55, 1, 0.55] }}
          transition={{ duration: 2.4, repeat: Infinity }}
        >
          Drag to orbit
        </motion.span>
      </div>
    </div>
  );
}
