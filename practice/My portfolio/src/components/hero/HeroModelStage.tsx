import { AnimatePresence, motion } from 'framer-motion';
import { FaceCameraStage } from '../../3d/FaceCameraStage';
import { BodyCameraStage } from '../../3d/BodyCameraStage';
import { useHeroStage } from './HeroStageContext';
import { useTheme } from '../../theme/ThemeContext';

/**
 * Floating 3D stage only (no in-hero placeholder box).
 * When Face/Body is active, the model stays pinned to the viewport and
 * rolls with scroll. Tapping the portrait cycles back to photo.
 */
export default function HeroModelStage() {
  const { mode } = useHeroStage();
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const isModel = mode === 'face' || mode === 'body';

  return (
    <AnimatePresence>
      {isModel && (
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
          {/* Seamless blend (no boxed window) */}
          <div className="pointer-events-none absolute inset-x-[10%] bottom-[6%] h-[18%] rounded-full blur-2xl" style={{ background: isDark ? 'rgba(200,161,90,0.14)' : 'rgba(15,118,110,0.14)' }} />
          <div className="pointer-events-none absolute inset-0" style={{ background: isDark ? 'radial-gradient(circle at 50% 55%, rgba(200,161,90,0.06), transparent 68%)' : 'radial-gradient(circle at 50% 55%, rgba(15,118,110,0.06), transparent 68%)' }} />
          <div className="absolute inset-0">
            {mode === 'face' && <FaceCameraStage active={true} controls={true} enableZoom={true} compact />}
            {mode === 'body' && <BodyCameraStage active={true} controls={true} enableZoom={true} compact />}
          </div>
          <div className="pointer-events-none absolute left-2 top-2 rounded-full border px-2 py-1 font-telemetry text-[8px] uppercase tracking-[0.18em] backdrop-blur-sm" style={{ borderColor: 'var(--border)', color: 'var(--muted)', background: 'var(--nav-bg)' }}>
            {mode === 'face' ? '3D Face · Scroll-Roll' : '3D Body · Scroll-Roll'}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
