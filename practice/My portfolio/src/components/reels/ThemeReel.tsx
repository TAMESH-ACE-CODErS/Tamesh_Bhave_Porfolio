import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTheme } from '../../theme/ThemeContext';
import { IDENTITY_NAME } from '../../data/identity';

const FONTS = [
  '"Italiana", "Times New Roman", serif',
  '"Space Grotesk", Calibri, sans-serif',
  '"Great Vibes", "Dancing Script", cursive',
  '"Dancing Script", "Great Vibes", cursive',
] as const;

/**
 * Two distinct theme-transition reels.
 *   Light -> Dark : onyx flood, expanding silver diamond, sub-bass captions.
 *   Dark -> Light : ivory wash, purple hairline grid, chime captions.
 * Both are pointer-transparent so navigation keeps working while the reel
 * plays; audio is owned by the AudioEngine (>= 3.0s bass / chimes).
 */
export function ThemeReel() {
  const { transition, clearTransition } = useTheme();
  const [fontIdx, setFontIdx] = useState(0);

  useEffect(() => {
    const t = window.setInterval(() => setFontIdx((i) => (i + 1) % FONTS.length), 1800);
    return () => window.clearInterval(t);
  }, []);

  useEffect(() => {
    if (!transition) return;
    // Extended, meaningful reels: Dark ~7s (sub-bass holds >= 3s), Light ~6.5s.
    const ms = transition.to === 'dark' ? 7000 : 6500;
    const timer = window.setTimeout(() => clearTransition(transition.id), ms);
    return () => window.clearTimeout(timer);
  }, [transition, clearTransition]);

  const toDark = transition?.to === 'dark';
  const isDarkTarget = toDark;

  return (
    <AnimatePresence>
      {transition && (
        <motion.div
          key={transition.id}
          className="pointer-events-none fixed inset-0 z-[76] isolate overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          aria-hidden
        >
          {/* Base wash */}
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            style={{
              background: isDarkTarget
                ? 'radial-gradient(circle at 50% 45%, rgba(5,5,7,0.96) 0%, rgba(5,5,7,0.88) 46%, rgba(5,5,7,0.96) 100%)'
                : 'radial-gradient(circle at 50% 45%, rgba(250,249,246,0.97) 0%, rgba(250,249,246,0.9) 46%, rgba(250,249,246,0.97) 100%)',
            }}
          />

          {/* Expanding diamond */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              className="relative"
              initial={{ scale: 0.4, rotate: isDarkTarget ? -20 : 20, opacity: 0 }}
              animate={{ scale: 1, rotate: 45, opacity: 1 }}
              exit={{ scale: 1.35, rotate: 65, opacity: 0 }}
              transition={{ duration: isDarkTarget ? 0.95 : 0.8, ease: [0.22, 1, 0.36, 1] }}
              style={{ width: 'min(38vw, 240px)', aspectRatio: '1 / 1' }}
            >
              <div
                className="absolute inset-0"
                style={{
                  border: `1px solid ${isDarkTarget ? '#c9c6bd' : '#6d28d9'}`,
                  background: isDarkTarget
                    ? 'linear-gradient(145deg, #16161d 0%, #060608 55%, #111118 100%)'
                    : 'linear-gradient(145deg, #ffffff 0%, #ece7dd 100%)',
                  boxShadow: isDarkTarget
                    ? '0 0 0 1px rgba(201,198,189,0.16), 0 26px 90px rgba(0,0,0,0.6)'
                    : '0 0 0 1px rgba(109,40,217,0.18), 0 26px 70px rgba(109,40,217,0.18)',
                }}
              />
              <div
                className="absolute inset-[14px]"
                style={{ border: `1px solid ${isDarkTarget ? 'rgba(201,198,189,0.28)' : 'rgba(109,40,217,0.3)'}` }}
              />
              <span
                className="absolute inset-0 grid place-items-center font-editorial text-3xl"
                style={{ color: isDarkTarget ? 'rgba(236,234,230,0.65)' : 'rgba(109,40,217,0.72)' }}
              >
                A
              </span>
            </motion.div>
          </div>

          {/* Reel copy */}
          <div className="absolute inset-x-0 bottom-10 flex flex-col items-center gap-2 px-6 text-center sm:bottom-14">
            <p
              className="font-telemetry text-[9px] uppercase tracking-[0.44em]"
              style={{ color: isDarkTarget ? '#c8a15a' : '#6d28d9' }}
            >
              {isDarkTarget ? 'Light → Dark' : 'Dark → Light'}
            </p>
            <p
              className="font-display text-2xl leading-none sm:text-3xl"
              style={{ color: isDarkTarget ? '#eceae6' : '#111117', fontFamily: FONTS[fontIdx] }}
            >
              {isDarkTarget ? 'DARK APEX' : 'CONQUEROR · IVORY'}
            </p>
            <p
              className="font-telemetry text-[8px] uppercase tracking-[0.34em]"
              style={{ color: isDarkTarget ? 'rgba(201,198,189,0.7)' : 'rgba(17,17,23,0.55)' }}
            >
              {isDarkTarget ? 'Deep sub-bass · sustained 3.4s' : 'Chime cascade · 2.4s'}
            </p>
            <p
              className="font-display text-xl leading-none"
              style={{ color: isDarkTarget ? '#c8a15a' : '#6d28d9', fontFamily: FONTS[(fontIdx + 1) % FONTS.length] }}
            >
              Samadhnya · {IDENTITY_NAME.petLatinShort}
            </p>
          </div>

          {!isDarkTarget && (
            <motion.div
              className="absolute inset-x-0 bottom-0 h-[2px]"
              style={{ background: 'linear-gradient(90deg, transparent, #6d28d9, #7c3aed, transparent)' }}
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
