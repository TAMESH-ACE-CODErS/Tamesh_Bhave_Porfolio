import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BodyCameraStage } from '../../3d/BodyCameraStage';

export const BODY_COMPANION_EVENT = 'dark-apex:body-companion';

export function openBodyCompanion() {
  window.dispatchEvent(new CustomEvent(BODY_COMPANION_EVENT, { detail: { open: true } }));
}

export default function BodyCompanion() {
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<{ open?: boolean }>).detail;
      if (detail?.open) {
        setOpen(true);
        setMinimized(false);
      }
    };
    window.addEventListener(BODY_COMPANION_EVENT, handler as EventListener);
    return () => window.removeEventListener(BODY_COMPANION_EVENT, handler as EventListener);
  }, []);

  return (
    <AnimatePresence>
      {open && (
        <motion.aside
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.96 }}
          className="fixed bottom-24 right-5 z-[65] w-[220px] rounded-2xl border overflow-hidden shadow-2xl"
          style={{ background: 'var(--card)', borderColor: 'var(--border)' }}
        >
          <div className="flex items-center justify-between px-3 py-2 border-b" style={{ borderColor: 'var(--border)' }}>
            <span className="text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--muted)' }}>Body Companion</span>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => setMinimized((v) => !v)} className="text-[10px]" style={{ color: 'var(--muted)' }} aria-label="Minimize body companion">
                {minimized ? '▢' : '–'}
              </button>
              <button type="button" onClick={() => setOpen(false)} className="text-[10px]" style={{ color: 'var(--muted)' }} aria-label="Close body companion">
                ✕
              </button>
            </div>
          </div>
          {!minimized && (
            <div style={{ height: 260, background: 'var(--bg-elev)' }}>
              <BodyCameraStage compact />
            </div>
          )}
          {!minimized && (
            <p className="px-3 py-2 text-[10px]" style={{ color: 'var(--muted)' }}>
              Drag to orbit · scroll page to rotate.
            </p>
          )}
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
