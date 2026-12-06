import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaceCameraStage } from '../../3d/FaceCameraStage';
import { BodyCameraStage } from '../../3d/BodyCameraStage';
import { useHeroStage } from './HeroStageContext';
import { useTheme } from '../../theme/ThemeContext';
import { IDENTITY_NAME } from '../../data/identity';

/**
 * Dedicated 3D space that follows the hero flow: Photo -> Name -> 3D.
 * Photo keeps this chamber in an idle onyx state; the first tap on the fixed
 * portrait loads the face study, the next the full body, and the cycle keeps
 * the active model mounted until the user toggles back to the photo.
 */
export default function HeroModelStage() {
  const { mode } = useHeroStage();
  const { theme } = useTheme();
  const shell = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const isDark = theme === 'dark';

  useEffect(() => {
    const el = shell.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.02 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const step = mode === 'photo' ? '00' : mode === 'face' ? '01' : '02';
  const label = mode === 'photo' ? '3D space · idle' : mode === 'face' ? 'Face scan · 3D study' : 'Full body · 3D study';

  return (
    <div ref={shell} id="hero-stage" className="group relative w-full" aria-live="polite" aria-label={`3D model stage: ${mode}`}>
      <span
        aria-hidden
        className="pointer-events-none absolute -top-6 right-2 select-none font-editorial leading-none transition-opacity duration-500 group-hover:opacity-80"
        style={{ fontSize: 'clamp(5rem, 10vw, 9rem)', color: 'var(--silver-dim)', opacity: 0.35 }}
      >
        {step}
      </span>

      <div className="group relative aspect-square w-full overflow-hidden transition-transform duration-500 hover:-translate-y-1 sm:aspect-[4/5] lg:aspect-square">
        {/* Corner brackets react to hover so the stage never feels dead. */}
        <span aria-hidden className="pointer-events-none absolute left-0 top-0 z-30 h-7 w-7 border-l border-t transition-all duration-500 group-hover:h-10 group-hover:w-10" style={{ borderColor: 'var(--accent)' }} />
        <span aria-hidden className="pointer-events-none absolute right-0 top-0 z-30 h-7 w-7 border-r border-t transition-all duration-500 group-hover:h-10 group-hover:w-10" style={{ borderColor: 'var(--accent)' }} />
        <span aria-hidden className="pointer-events-none absolute bottom-0 left-0 z-30 h-7 w-7 border-b border-l transition-all duration-500 group-hover:h-10 group-hover:w-10" style={{ borderColor: 'var(--accent)' }} />
        <span aria-hidden className="pointer-events-none absolute bottom-0 right-0 z-30 h-7 w-7 border-b border-r transition-all duration-500 group-hover:h-10 group-hover:w-10" style={{ borderColor: 'var(--accent)' }} />

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={mode}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.01 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {mode === 'photo' && (
              <div
                className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-8 text-center"
                style={{
                  background: isDark
                    ? 'radial-gradient(circle at 50% 42%, #14141d 0%, #08080d 62%, #050507 100%)'
                    : 'radial-gradient(circle at 50% 42%, #ffffff 0%, #f2eee5 62%, #faf9f6 100%)',
                }}
              >
                <motion.div
                  className="relative h-28 w-28 rotate-45 border sm:h-36 sm:w-36"
                  style={{
                    borderColor: 'var(--silver)',
                    background: isDark
                      ? 'linear-gradient(145deg, #16161d 0%, #060608 55%, #111118 100%)'
                      : 'linear-gradient(145deg, #ffffff 0%, #ece7dd 100%)',
                    boxShadow: isDark
                      ? '0 24px 70px rgba(0,0,0,0.55), inset 0 0 0 12px rgba(0,0,0,0.25)'
                      : '0 24px 60px rgba(109,40,217,0.14), inset 0 0 0 12px rgba(109,40,217,0.06)',
                  }}
                  animate={{ rotate: 45 + 360 }}
                  transition={{ duration: 24, ease: 'linear', repeat: Infinity }}
                >
                  <span className="absolute inset-0 grid -rotate-45 place-items-center font-editorial text-2xl" style={{ color: 'var(--accent)' }}>A</span>
                </motion.div>
                <div>
                  <p className="font-telemetry text-[9px] uppercase tracking-[0.34em]" style={{ color: 'var(--accent)' }}>
                    3D chamber · ready
                  </p>
                  <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                    Tap the fixed portrait to load the 3D face, then the full body. The active model stays with you and follows your scroll until you cycle back.
                  </p>
                  <p className="mt-3 font-telemetry text-[9px] uppercase tracking-[0.22em]" style={{ color: 'var(--muted)' }}>
                    Face + Body · GLB · {IDENTITY_NAME.petLatinShort}
                  </p>
                </div>
              </div>
            )}
            {mode === 'face' && <FaceCameraStage active={visible} controls={false} enableZoom={false} />}
            {mode === 'body' && <BodyCameraStage active={visible} controls={false} enableZoom={false} />}
          </motion.div>
        </AnimatePresence>

        {/* Hover scanline */}
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: 'linear-gradient(90deg, transparent, var(--accent), transparent)' }}
        />
      </div>

      <div className="mt-3 flex items-baseline justify-between gap-4 border-t pt-3" style={{ borderColor: 'var(--border)' }}>
        <p className="font-telemetry text-[10px] uppercase tracking-[0.3em]" style={{ color: 'var(--muted)' }}>
          {label}
        </p>
        <p className="font-telemetry text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>
          Tap portrait to switch
        </p>
      </div>
    </div>
  );
}
