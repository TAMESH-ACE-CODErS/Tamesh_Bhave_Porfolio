import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaceCameraStage } from '../../3d/FaceCameraStage';
import { BodyCameraStage } from '../../3d/BodyCameraStage';
import { useHeroStage, type HeroStage } from './HeroStageContext';
import { PORTRAITS } from '../../data/heroAssets';
import SmartImage from './SmartImage';

const MODES: { id: HeroStage; label: string }[] = [
  { id: 'photo', label: 'Photo' },
  { id: 'face', label: 'Face' },
  { id: 'body', label: 'Body' },
];

const HINTS: Record<HeroStage, { left: string; right: string }> = {
  photo: { left: 'Portrait · 1wb', right: 'Tap — 3D face' },
  face: { left: 'Hover — X-ray lens', right: 'Tap — body' },
  body: { left: 'Scroll — CW / CCW', right: 'Tap — photo' },
};

function PhotoPreview() {
  const portrait = PORTRAITS[0];
  return (
    <div className="relative h-full w-full overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 55% at 50% 24%, rgba(200,161,90,0.18), transparent 62%), linear-gradient(170deg, var(--bg-elev) 0%, var(--bg) 80%)',
        }}
      />
      <div
        aria-hidden
        className="reel-grid absolute inset-0 opacity-30"
        style={{
          maskImage: 'linear-gradient(180deg, black, transparent 70%)',
          WebkitMaskImage: 'linear-gradient(180deg, black, transparent 70%)',
        }}
      />
      <SmartImage
        candidates={portrait.support}
        alt=""
        loading="lazy"
        className="absolute inset-0 h-full w-full scale-110 object-cover opacity-20 blur-2xl"
      />
      <SmartImage
        candidates={portrait.cutout}
        alt={`Tamesh Bhave — ${portrait.label}`}
        className="absolute inset-x-0 bottom-0 mx-auto h-[94%] w-auto max-w-full object-contain object-bottom p-4"
        fallback={
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-editorial text-[8rem] leading-none" style={{ color: 'var(--silver-dim)' }}>
              TB
            </span>
          </div>
        }
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ boxShadow: 'inset 0 0 0 1px var(--border), inset 0 -70px 90px -40px rgba(0,0,0,0.45)' }}
      />
    </div>
  );
}

export default function StageViewport() {
  const { stage, setStage, cycle } = useHeroStage();
  const origin = useRef<{ x: number; y: number } | null>(null);
  const shell = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const hint = HINTS[stage];

  // Keep the WebGL context alive but stop drawing once the hero scrolls away;
  // the persistent Body Companion takes over at that point.
  useEffect(() => {
    const el = shell.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.01 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    origin.current = { x: e.clientX, y: e.clientY };
  };

  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const start = origin.current;
    origin.current = null;
    if (!start) return;
    // A drag is an orbit, not a stage change.
    if (Math.hypot(e.clientX - start.x, e.clientY - start.y) > 8) return;
    cycle();
  };

  return (
    <div ref={shell} className="w-full lg:sticky lg:top-24">
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="font-telemetry text-[9px] uppercase tracking-[0.32em]" style={{ color: 'var(--muted)' }}>
          3D Viewport · Live
        </p>
        <span
          className="h-1.5 w-1.5 rounded-full"
          style={{ background: 'var(--accent)', boxShadow: '0 0 10px var(--accent)' }}
        />
      </div>

      <div
        className="flex gap-1 rounded-full border p-1"
        style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}
        role="tablist"
        aria-label="3D viewport mode"
      >
        {MODES.map((mode) => {
          const active = stage === mode.id;
          return (
            <button
              key={mode.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setStage(mode.id)}
              className="flex-1 rounded-full px-2 py-1.5 font-telemetry text-[9px] uppercase tracking-[0.18em]"
              style={{
                background: active ? 'var(--accent-soft)' : 'transparent',
                color: active ? 'var(--text)' : 'var(--muted)',
                border: active ? '1px solid var(--accent)' : '1px solid transparent',
              }}
            >
              {mode.label}
            </button>
          );
        })}
      </div>

      <div
        role="button"
        tabIndex={0}
        aria-label={`3D viewport showing ${stage}. Tap or press Enter to cycle the model.`}
        className="relative mt-3 aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-[2rem] border outline-none focus-visible:ring-2"
        style={{ background: 'var(--card)', borderColor: 'var(--border)', touchAction: 'pan-y' }}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          origin.current = null;
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            cycle();
          }
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={stage}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.015 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            {stage === 'photo' && <PhotoPreview />}
            {stage === 'face' && <FaceCameraStage active={visible} />}
            {stage === 'body' && <BodyCameraStage compact active={visible} />}
          </motion.div>
        </AnimatePresence>

        <div
          className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between gap-2 rounded-full border px-3 py-1.5 font-telemetry text-[9px] uppercase tracking-[0.18em]"
          style={{ background: 'var(--nav-bg)', borderColor: 'var(--border)', color: 'var(--muted)' }}
        >
          <span>{hint.left}</span>
          <span style={{ color: 'var(--accent)' }}>{hint.right}</span>
        </div>
      </div>

      <p className="mt-3 text-center font-telemetry text-[9px] uppercase tracking-[0.18em]" style={{ color: 'var(--muted)' }}>
        Tap to cycle · drag to orbit · tabs jump
      </p>
    </div>
  );
}
