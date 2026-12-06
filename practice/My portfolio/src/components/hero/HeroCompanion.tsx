import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaceCameraStage } from '../../3d/FaceCameraStage';
import { BodyCameraStage } from '../../3d/BodyCameraStage';
import { useHeroStage } from './HeroStageContext';

/**
 * The active 3D model leaves the hero with you: once the hero stage scrolls
 * away, a compact companion docks bottom-right and follows the page while the
 * scroll-linked rig keeps rotating it. Dismissing it returns the hero to the
 * fixed photo (the model stops following until toggled again).
 */
export default function HeroCompanion() {
  const { mode, setMode } = useHeroStage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (mode === 'photo') {
      setVisible(false);
      return;
    }
    const check = () => {
      const stage = document.getElementById('hero-stage');
      const bottom = stage ? stage.getBoundingClientRect().bottom : 0;
      // Hand off exactly when the hero chamber leaves: never two live canvases.
      setVisible(bottom < 0);
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => {
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, [mode]);

  if (mode === 'photo') return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          key={mode}
          className="fixed bottom-24 right-3 z-[58] w-[138px] overflow-hidden border backdrop-blur-xl sm:bottom-28 sm:right-5 sm:w-[184px]"
          style={{ background: 'var(--nav-bg)', borderColor: 'var(--border)', boxShadow: 'var(--shadow)' }}
          initial={{ opacity: 0, y: 24, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.94 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          aria-label={`${mode === 'face' ? 'Face' : 'Body'} 3D companion — follows you while scrolling`}
        >
          <div className="flex items-center justify-between gap-2 border-b px-2.5 py-1.5" style={{ borderColor: 'var(--border)' }}>
            <span className="font-telemetry text-[8px] uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>
              {mode === 'face' ? 'Face' : 'Body'} · follows
            </span>
            <button
              type="button"
              onClick={() => setMode('photo')}
              aria-label="Dismiss 3D companion and return to the fixed photo"
              className="grid h-5 w-5 place-items-center rounded-full border text-[10px] leading-none transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
            >
              ×
            </button>
          </div>
          <div className="relative h-[168px] w-full sm:h-[216px]">
            {mode === 'face' ? (
              <FaceCameraStage active compact controls={false} />
            ) : (
              <BodyCameraStage active compact controls={false} />
            )}
          </div>
          <p className="border-t px-2.5 py-1.5 text-center font-telemetry text-[7px] uppercase tracking-[0.18em]" style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}>
            Scroll rotates · tap × to stop
          </p>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
