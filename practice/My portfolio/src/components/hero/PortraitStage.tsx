import { motion } from 'framer-motion';
import PhotoStage from './PhotoStage';
import { useHeroStage } from './HeroStageContext';

/**
 * Left hero zone: the portrait coin.
 *
 * The card owns the portrait gestures (hover/swipe coin toss). Tapping it
 * advances the shared stage machine, which drives the dedicated 3D viewport
 * in the right-hand zone.
 */
export default function PortraitStage() {
  const { stage, cycle, setStage } = useHeroStage();

  return (
    <div className="w-full">
      <motion.div layout transition={{ duration: 0.35 }}>
        <PhotoStage />
      </motion.div>

      <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
        <motion.span
          className="font-telemetry text-[9px] uppercase tracking-[0.18em]"
          style={{ color: 'var(--muted)' }}
          animate={{ opacity: [0.55, 1, 0.55] }}
          transition={{ duration: 2.6, repeat: Infinity }}
        >
          {stage === 'photo' ? 'Tap card — 3D face' : '3D stage live → viewport'}
        </motion.span>
        <button
          type="button"
          onClick={cycle}
          className="rounded-full border px-3 py-1.5 font-telemetry text-[10px] uppercase tracking-[0.18em]"
          style={{ background: 'var(--card)', borderColor: 'var(--border)', color: 'var(--text)' }}
        >
          Cycle stage ⟳
        </button>
        {stage !== 'photo' && (
          <button
            type="button"
            onClick={() => setStage('photo')}
            className="rounded-full border px-3 py-1.5 font-telemetry text-[10px] uppercase tracking-[0.18em]"
            style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent)', color: 'var(--text)' }}
          >
            ← Photo
          </button>
        )}
      </div>
    </div>
  );
}
