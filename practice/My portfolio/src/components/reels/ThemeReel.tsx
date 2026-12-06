import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTheme } from '../../theme/ThemeContext';
import { IDENTITY_NAME } from '../../data/identity';
import { audioEngine } from '../../audio/AudioEngine';

const FONTS = [
  '"Italiana", "Times New Roman", serif',
  '"Space Grotesk", Calibri, sans-serif',
  '"Great Vibes", "Dancing Script", cursive',
  '"Dancing Script", "Great Vibes", cursive',
] as const;

const DARK_LINES = [
  'Full-Stack & Applied AI Engineer',
  '3D Product Systems · Real-Time Interaction',
  'Best-in-Class Craft · Relentless Execution',
];

const LIGHT_LINES = [
  'Full-Stack & Applied AI Engineer',
  'Immersive 3D Interfaces · Clean Delivery',
  'Clarity · Precision · High-Velocity Shipping',
];

/**
 * Two distinct theme-transition reels.
 *   Light -> Dark : onyx flood, expanding silver diamond, sub-bass captions.
 *   Dark -> Light : ivory wash, teal hairline grid, chime captions.
 * 3.0s total, instantly skippable (tap/click/keydown).
 */
export function ThemeReel() {
  const { transition, clearTransition } = useTheme();
  const [fontIdx, setFontIdx] = useState(0);

  useEffect(() => {
    const t = window.setInterval(() => setFontIdx((i) => (i + 1) % FONTS.length), 600);
    return () => window.clearInterval(t);
  }, []);

  useEffect(() => {
    if (!transition) return;
    const ms = 3000;
    const finish = () => {
      audioEngine.stopTransition();
      clearTransition(transition.id);
    };
    const finishFromKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      event.preventDefault();
      finish();
    };
    const timer = window.setTimeout(finish, ms);
    window.addEventListener('pointerdown', finish, { once: true, capture: true });
    window.addEventListener('keydown', finishFromKey, { once: true, capture: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('pointerdown', finish, { capture: true });
      window.removeEventListener('keydown', finishFromKey, { capture: true });
    };
  }, [transition, clearTransition]);

  const isDarkTarget = transition?.to === 'dark';
  const lines = isDarkTarget ? DARK_LINES : LIGHT_LINES;
  const accent = isDarkTarget ? '#c8a15a' : '#0f766e';

  return (
    <AnimatePresence>
      {transition && (
        <motion.div
          key={transition.id}
          className="fixed inset-0 z-[76] isolate overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          aria-hidden
        >
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{
              background: isDarkTarget
                ? 'radial-gradient(circle at 50% 45%, rgba(5,5,7,0.96) 0%, rgba(5,5,7,0.90) 46%, rgba(5,5,7,0.97) 100%)'
                : 'radial-gradient(circle at 50% 45%, rgba(244,251,249,0.97) 0%, rgba(255,255,255,0.92) 46%, rgba(244,251,249,0.97) 100%)',
            }}
          />

          {/* kinetic geometry layers */}
          <motion.div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              className="absolute"
              initial={{ scale: 0.35, rotate: isDarkTarget ? -30 : 30, opacity: 0 }}
              animate={{ scale: [0.35, 1.05, 1], rotate: [isDarkTarget ? -30 : 30, 45, 45], opacity: [0, 1, 0.9] }}
              exit={{ scale: 1.4, rotate: 70, opacity: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              style={{ width: 'min(44vw, 280px)', aspectRatio: '1 / 1' }}
            >
              <div
                className="absolute inset-0"
                style={{
                  border: `1px solid ${isDarkTarget ? '#c9c6bd' : '#0f766e'}`,
                  background: isDarkTarget
                    ? 'linear-gradient(145deg, #16161d 0%, #060608 55%, #111118 100%)'
                    : 'linear-gradient(145deg, #ffffff 0%, #e6f4f1 100%)',
                  boxShadow: isDarkTarget
                    ? '0 0 0 1px rgba(201,198,189,0.16), 0 26px 90px rgba(0,0,0,0.6)'
                    : '0 0 0 1px rgba(15,118,110,0.2), 0 26px 70px rgba(15,118,110,0.16)',
                }}
              />
              <div className="absolute inset-[14px]" style={{ border: `1px solid ${isDarkTarget ? 'rgba(201,198,189,0.28)' : 'rgba(15,118,110,0.28)'}` }} />
              <span className="absolute inset-0 grid place-items-center font-editorial text-3xl" style={{ color: isDarkTarget ? 'rgba(236,234,230,0.65)' : 'rgba(15,118,110,0.72)' }}>A</span>
            </motion.div>

            {Array.from({ length: 10 }).map((_, i) => (
              <motion.span
                key={i}
                className="absolute rounded-full"
                initial={{ opacity: 0, scale: 0.4, x: 0, y: 0 }}
                animate={{
                  opacity: [0, 0.9, 0],
                  scale: [0.4, 1, 0.6],
                  x: Math.cos((i / 10) * Math.PI * 2) * (isDarkTarget ? 220 : 200),
                  y: Math.sin((i / 10) * Math.PI * 2) * (isDarkTarget ? 140 : 130),
                }}
                transition={{ duration: 1.2, delay: i * 0.04, ease: 'easeOut' }}
                style={{ width: i % 3 === 0 ? 6 : 3, height: i % 3 === 0 ? 6 : 3, background: i % 2 === 0 ? accent : isDarkTarget ? '#c9c6bd' : '#2dd4bf' }}
              />
            ))}
          </motion.div>

          {/* Reel copy */}
          <div className="absolute inset-x-0 bottom-8 flex flex-col items-center gap-2 px-6 text-center sm:bottom-12">
            <p className="font-telemetry text-[9px] uppercase tracking-[0.44em]" style={{ color: accent }}>
              {isDarkTarget ? 'Light → Dark' : 'Dark → Light'}
            </p>
            <p className="font-display text-3xl leading-none sm:text-4xl" style={{ color: isDarkTarget ? '#eceae6' : '#0b2523', fontFamily: FONTS[fontIdx] }}>
              {isDarkTarget ? 'DARK APEX' : 'AQUA CONQUEROR'}
            </p>
            <div
              className="mt-2 inline-block rounded-sm border px-4 py-2"
              style={{
                borderColor: isDarkTarget ? 'rgba(200,161,90,0.4)' : 'rgba(15,118,110,0.32)',
                background: isDarkTarget ? 'rgba(10,10,12,0.72)' : 'rgba(255,255,255,0.78)',
                boxShadow: isDarkTarget ? `0 0 28px ${accent}22` : `0 0 24px ${accent}18`,
              }}
            >
              <p className="font-telemetry text-[11px] font-semibold uppercase tracking-[0.24em] sm:text-xs" style={{ color: isDarkTarget ? '#f0eeea' : '#0b2523' }}>
                {isDarkTarget ? 'Deep sub-bass · Eclipse lock · 3.0s' : 'Chime cascade · Aqua prism · 3.0s'}
              </p>
            </div>
            <div className="mt-2 space-y-1">
              {lines.map((line, i) => (
                <motion.p
                  key={line}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.1, duration: 0.3 }}
                  className="font-telemetry text-[10px] uppercase tracking-[0.2em] sm:text-xs"
                  style={{ color: isDarkTarget ? 'rgba(236,234,230,0.9)' : 'rgba(11,37,35,0.82)' }}
                >
                  {line}
                </motion.p>
              ))}
            </div>
            <p className="mt-2 font-display text-xl leading-none" style={{ color: accent, fontFamily: FONTS[(fontIdx + 1) % FONTS.length] }}>
              {IDENTITY_NAME.petDevanagari} · {IDENTITY_NAME.latin}
            </p>
            <p className="mt-3 font-telemetry text-[9px] uppercase tracking-[0.24em]" style={{ color: isDarkTarget ? 'rgba(201,198,189,0.72)' : 'rgba(11,37,35,0.6)' }}>
              Tap / press any key to skip
            </p>
          </div>

          {!isDarkTarget && (
            <motion.div
              className="absolute inset-x-0 bottom-0 h-[2px]"
              style={{ background: 'linear-gradient(90deg, transparent, #0f766e, #2dd4bf, transparent)' }}
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
