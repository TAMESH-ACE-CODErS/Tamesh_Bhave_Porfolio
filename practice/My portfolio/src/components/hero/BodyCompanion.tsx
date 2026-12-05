import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BodyCameraStage } from '../../3d/BodyCameraStage';
import { useHeroStage } from './HeroStageContext';

export const BODY_COMPANION_EVENT = 'dark-apex:body-companion';

export function openBodyCompanion() {
  window.dispatchEvent(new CustomEvent(BODY_COMPANION_EVENT, { detail: { open: true } }));
}

/**
 * Persistent mini body viewport.
 *
 * The body stage lives in the hero's right-hand viewport. Once the visitor
 * scrolls past the hero, this floating companion keeps the same model visible
 * (and scroll-rotating) until they return to the portrait.
 */
export default function BodyCompanion() {
  const { stage, setStage } = useHeroStage();
  const [minimized, setMinimized] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [forcedOpen, setForcedOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolledPastHero(window.scrollY > window.innerHeight * 0.65);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const handler = () => {
      setStage('body');
      setForcedOpen(true);
      setMinimized(false);
    };
    window.addEventListener(BODY_COMPANION_EVENT, handler as EventListener);
    return () => window.removeEventListener(BODY_COMPANION_EVENT, handler as EventListener);
  }, [setStage]);

  const open = stage === 'body' && (scrolledPastHero || forcedOpen);

  return (
    <AnimatePresence>
      {open && (
        <motion.aside
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.96 }}
          className="fixed bottom-24 right-4 z-[65] w-[220px] overflow-hidden rounded-2xl border shadow-2xl sm:right-5"
          style={{ background: 'var(--card)', borderColor: 'var(--border)' }}
        >
          <div className="flex items-center justify-between border-b px-3 py-2" style={{ borderColor: 'var(--border)' }}>
            <span className="font-telemetry text-[9px] uppercase tracking-[0.2em]" style={{ color: 'var(--muted)' }}>
              Body · Persistent
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMinimized((v) => !v)}
                className="text-[10px]"
                style={{ color: 'var(--muted)' }}
                aria-label="Minimize body companion"
              >
                {minimized ? '▢' : '–'}
              </button>
              <button
                type="button"
                onClick={() => setStage('photo')}
                className="text-[10px]"
                style={{ color: 'var(--muted)' }}
                aria-label="Return to portrait"
              >
                ✕
              </button>
            </div>
          </div>
          {!minimized && (
            <>
              <div style={{ height: 260, background: 'var(--bg-elev)', touchAction: 'none' }}>
                <BodyCameraStage compact />
              </div>
              <div className="flex items-center justify-between gap-2 px-3 py-2">
                <span className="font-telemetry text-[9px] uppercase tracking-[0.16em]" style={{ color: 'var(--muted)' }}>
                  Drag · scroll
                </span>
                <button
                  type="button"
                  onClick={() => setStage('photo')}
                  className="rounded-full border px-2 py-1 font-telemetry text-[8px] uppercase tracking-[0.16em]"
                  style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}
                >
                  Photo
                </button>
              </div>
            </>
          )}
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
