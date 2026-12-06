import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaceCameraStage } from '../../3d/FaceCameraStage';
import { BodyCameraStage } from '../../3d/BodyCameraStage';
import { useHeroStage } from './HeroStageContext';
import { useTheme } from '../../theme/ThemeContext';

/**
 * Floating 3D stage only (no in-hero placeholder box).
 * When Face/Body is active, the model stays pinned to the viewport and
 * rolls with scroll. Includes ENLARGE 3D fullscreen inspector.
 */
export default function HeroModelStage() {
  const { mode, setMode } = useHeroStage();
  const { theme } = useTheme();
  const [open, setOpen] = useState(false);
  const isDark = theme === 'dark';
  const isModel = mode === 'face' || mode === 'body';

  return (
    <>
      <AnimatePresence>
        {isModel && !open && (
          <motion.div
            key={mode}
            className="pointer-events-auto fixed bottom-4 right-3 z-[60] sm:bottom-6 sm:right-6"
            initial={{ opacity: 0, y: 24, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.94 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{ width: 'min(38vw, 340px)', height: 'min(46vw, 430px)' }}
            aria-live="polite"
            aria-label={`3D model stage: ${mode}`}
          >
            <div className="pointer-events-none absolute inset-x-[10%] bottom-[6%] h-[18%] rounded-full blur-2xl" style={{ background: isDark ? 'rgba(200,161,90,0.14)' : 'rgba(15,118,110,0.14)' }} />
            <div className="pointer-events-none absolute inset-0" style={{ background: isDark ? 'radial-gradient(circle at 50% 55%, rgba(200,161,90,0.06), transparent 68%)' : 'radial-gradient(circle at 50% 55%, rgba(15,118,110,0.06), transparent 68%)' }} />
            <div className="absolute inset-0">
              {mode === 'face' && <FaceCameraStage active={true} controls={true} enableZoom={true} compact />}
              {mode === 'body' && <BodyCameraStage active={true} controls={true} enableZoom={true} compact />}
            </div>

            <div className="pointer-events-none absolute left-2 top-2 rounded-full border px-2 py-1 font-telemetry text-[8px] uppercase tracking-[0.18em] backdrop-blur-sm" style={{ borderColor: 'var(--border)', color: 'var(--muted)', background: 'var(--nav-bg)' }}>
              {mode === 'face' ? '3D Face · Scroll-Roll' : '3D Body · Scroll-Roll'}
            </div>

            <div className="absolute right-2 top-2 flex gap-2">
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="rounded-full border px-2.5 py-1 font-telemetry text-[8px] uppercase tracking-[0.16em] backdrop-blur-sm transition-all hover:-translate-y-0.5"
                style={{ borderColor: 'var(--accent)', color: 'var(--accent)', background: 'var(--nav-bg)' }}
                aria-label="Enlarge 3D model"
                title="Enlarge 3D model"
              >
                Enlarge 3D
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && isModel && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ background: 'rgba(0,0,0,0.62)', backdropFilter: 'blur(10px)' }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              className="relative h-[min(86vh,900px)] w-[min(96vw,1200px)] overflow-hidden border"
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              style={{ borderColor: 'var(--border)', background: isDark ? 'radial-gradient(circle at 50% 35%, rgba(24,24,28,0.96), rgba(5,5,7,0.98))' : 'radial-gradient(circle at 50% 35%, rgba(255,255,255,0.98), rgba(240,248,246,0.98))' }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label="3D model inspector"
            >
              <div className="pointer-events-none absolute inset-0" style={{ background: isDark ? 'radial-gradient(circle at 50% 55%, rgba(200,161,90,0.08), transparent 60%)' : 'radial-gradient(circle at 50% 55%, rgba(15,118,110,0.08), transparent 60%)' }} />

              <div className="absolute left-4 top-4 z-10 flex flex-wrap items-center gap-2">
                <span className="rounded-full border px-3 py-1 font-telemetry text-[9px] uppercase tracking-[0.18em]" style={{ borderColor: 'var(--border)', color: 'var(--muted)', background: 'var(--nav-bg)' }}>
                  3D Inspector · 360° Orbit · Zoom
                </span>
                <button type="button" onClick={() => setMode('face')} className="rounded-full border px-3 py-1 font-telemetry text-[9px] uppercase tracking-[0.16em]" style={{ borderColor: mode === 'face' ? 'var(--accent)' : 'var(--border)', color: mode === 'face' ? 'var(--bg)' : 'var(--text)', background: mode === 'face' ? 'var(--accent)' : 'var(--surface)' }}>Face</button>
                <button type="button" onClick={() => setMode('body')} className="rounded-full border px-3 py-1 font-telemetry text-[9px] uppercase tracking-[0.16em]" style={{ borderColor: mode === 'body' ? 'var(--accent)' : 'var(--border)', color: mode === 'body' ? 'var(--bg)' : 'var(--text)', background: mode === 'body' ? 'var(--accent)' : 'var(--surface)' }}>Body</button>
              </div>

              <button type="button" onClick={() => setOpen(false)} className="absolute right-4 top-4 z-10 rounded-full border px-3 py-1 font-telemetry text-[9px] uppercase tracking-[0.16em]" style={{ borderColor: 'var(--border)', color: 'var(--text)', background: 'var(--surface)' }}>
                Close
              </button>

              <div className="absolute inset-0 pt-14">
                {mode === 'face' && <FaceCameraStage active={open} controls={true} enableZoom={true} compact={false} minDistance={1.8} maxDistance={8} />}
                {mode === 'body' && <BodyCameraStage active={open} controls={true} enableZoom={true} compact={false} minDistance={2.2} maxDistance={9} />}
              </div>

              <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3">
                <p className="font-telemetry text-[9px] uppercase tracking-[0.2em]" style={{ color: 'var(--muted)' }}>
                  {mode === 'face' ? 'Face model · hover for raw-white cursor lens · drag to orbit · scroll/pinch to zoom' : 'Body model · drag to orbit · scroll/pinch to zoom'}
                </p>
                <p className="font-telemetry text-[9px] uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>Tamesh Bhave · Samadhnya</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
