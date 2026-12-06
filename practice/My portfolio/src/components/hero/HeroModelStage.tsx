import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaceCameraStage } from '../../3d/FaceCameraStage';
import { BodyCameraStage } from '../../3d/BodyCameraStage';
import { useHeroStage } from './HeroStageContext';

/**
 * Right-hand 3D stage, blended directly into the page background.
 * No box, border, buttons, or floating window — the portrait tap is the
 * only control that switches Face <-> Body.
 */
export default function HeroModelStage() {
  const { mode } = useHeroStage();
  const shell = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = shell.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.02 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={shell} className="relative w-full" aria-label={`3D model: ${mode}`}>
      <span aria-hidden className="pointer-events-none absolute -top-6 right-2 font-editorial leading-none select-none" style={{ fontSize: 'clamp(5rem, 10vw, 9rem)', color: 'var(--silver-dim)', opacity: 0.35 }}>
        {mode === 'face' ? '01' : '02'}
      </span>

      <div className="relative aspect-square w-full sm:aspect-[4/5] lg:aspect-square">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={mode}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            {mode === 'face' ? <FaceCameraStage active={visible} /> : <BodyCameraStage active={visible} />}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-3 flex items-baseline justify-between gap-4 border-t pt-3" style={{ borderColor: 'var(--border)' }}>
        <p className="font-telemetry text-[10px] uppercase tracking-[0.3em]" style={{ color: 'var(--muted)' }}>
          {mode === 'face' ? 'Face scan' : 'Full body'} · 3D study
        </p>
        <p className="font-telemetry text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>
          Tap portrait to switch
        </p>
      </div>
    </div>
  );
}
