import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { audioEngine } from '../../audio/AudioEngine';
import type { Theme } from '../../theme/ThemeContext';
import ScriptText from '../ui/ScriptText';

interface IntroReelProps {
  theme: Theme;
  open: boolean;
  onDone: () => void;
}

const STREAMS = [
  { left: '12%', top: '18%', scale: 1 },
  { left: '38%', top: '8%', scale: 0.7 },
  { left: '64%', top: '22%', scale: 1.2 },
  { left: '86%', top: '12%', scale: 0.8 },
];

export function IntroReel({ theme, open, onDone }: IntroReelProps) {
  const [finished, setFinished] = useState(false);
  const finishedRef = useRef(false);

  const finish = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    audioEngine.stopReel();
    window.setTimeout(onDone, 400);
  };

  useEffect(() => {
    if (!open) return;
    audioEngine.playReel(theme);
    finishedRef.current = false;
    setFinished(false);
    const t = window.setTimeout(finish, 10000);
    const onSkip = () => finish();
    window.addEventListener('pointerdown', onSkip, { once: true });
    window.addEventListener('keydown', onSkip, { once: true });
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('pointerdown', onSkip);
      window.removeEventListener('keydown', onSkip);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, theme]);

  if (!open) return null;

  const isDark = theme === 'dark';
  const accentBg = isDark ? '#050507' : '#f8f7f4';
  const textColor = isDark ? '#eceae6' : '#0f172a';
  const accentColor = isDark ? '#c8a15a' : '#b45309';

  return (
    <AnimatePresence>
      {!finished && (
        <motion.div
          key="intro-reel"
          className="fixed inset-0 z-[80] flex items-center justify-center overflow-hidden"
          style={{ background: accentBg }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={finish}
        >
          {isDark ? (
            <>
              {/* Neon grid horizon */}
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(200,161,90,0.22) 1px, transparent 1px), linear-gradient(90deg, rgba(200,161,90,0.22) 1px, transparent 1px)',
                  backgroundSize: '46px 46px',
                  maskImage: 'radial-gradient(ellipse 70% 60% at 50% 45%, black 30%, transparent 75%)',
                  WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 45%, black 30%, transparent 75%)',
                }}
              />
              <div
                aria-hidden
                className="absolute left-1/2 -translate-x-1/2 bottom-0 h-px w-2/3"
                style={{ background: 'linear-gradient(90deg, transparent, #c8a15a, transparent)', boxShadow: '0 0 24px 4px rgba(200,161,90,0.55)' }}
              />
              {/* Scanlines */}
              <div
                aria-hidden
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.028) 0px, rgba(255,255,255,0.028) 1px, transparent 1px, transparent 4px)',
                }}
              />
              {/* Ambient glow */}
              <div
                aria-hidden
                className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full blur-[120px]"
                style={{ background: 'rgba(200,161,90,0.28)' }}
              />
            </>
          ) : (
            <>
              {/* Radiant architectural light beams */}
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  background:
                    'conic-gradient(from 180deg at 50% -10%, rgba(180,83,9,0.16), transparent 45%, rgba(29,78,216,0.12) 70%, transparent 90%)',
                }}
              />
              <div
                aria-hidden
                className="absolute left-1/2 top-0 h-full w-64 -translate-x-1/2"
                style={{
                  background: 'linear-gradient(180deg, rgba(180,83,9,0.10), transparent 60%)',
                  filter: 'blur(30px)',
                }}
              />
              {/* Geometric crest / crown rings */}
              <div aria-hidden className="absolute inset-0 flex items-center justify-center">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="absolute rounded-full border"
                    style={{ borderColor: `rgba(180,83,9,${0.35 - i * 0.08})`, borderWidth: 1.5 }}
                    initial={{ width: 120, height: 120, opacity: 0 }}
                    animate={{ width: [120, 320, 260][i], height: [120, 320, 260][i], opacity: 1 }}
                    transition={{ duration: 2.4, delay: 1.2 + i * 0.35, ease: 'easeOut' }}
                  />
                ))}
              </div>
            </>
          )}

          {/* Biometric reticles (dark) / crest glow (light) */}
          {isDark ? (
            <div aria-hidden className="absolute inset-0 pointer-events-none">
              {[18, 50, 82].map((top) => (
                <div key={top} className="absolute left-1/2 top-0 h-full w-px" style={{ background: 'rgba(200,161,90,0.18)' }} />
              ))}
              <div className="absolute top-1/2 left-0 h-full w-px" style={{ background: 'rgba(200,161,90,0.18)' }} />
              {[
                { left: '22%', top: '30%' },
                { left: '68%', top: '30%' },
                { left: '44%', top: '60%' },
              ].map((pos, i) => (
                <motion.div
                  key={i}
                  className="absolute w-10 h-10 -translate-x-1/2 -translate-y-1/2 rounded-full border"
                  style={{ borderColor: 'rgba(200,161,90,0.6)' }}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: [0.9, 0.2, 0.9], scale: [1, 0.85, 1] }}
                  transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.5, ease: 'easeInOut' }}
                />
              ))}
            </div>
          ) : (
            <div aria-hidden className="absolute inset-0 pointer-events-none flex items-center justify-center">
              <motion.div
                className="rounded-full"
                style={{ background: 'radial-gradient(circle, rgba(180,83,9,0.28), transparent 65%)' }}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 2.2, delay: 1.4 }}
              />
            </div>
          )}

          {/* Kinetic data streams (dark) */}
          {isDark &&
            STREAMS.map((s, i) => (
              <motion.div
                key={i}
                aria-hidden
                className="absolute w-px"
                style={{
                  left: s.left,
                  top: s.top,
                  height: '34vh',
                  background: 'linear-gradient(180deg, transparent, rgba(200,161,90,0.5), transparent)',
                }}
                animate={{ opacity: [0, 1, 0], y: [-40, 40, -40] }}
                transition={{ duration: 3.4 + i * 0.7, repeat: Infinity, ease: 'easeInOut' }}
              />
            ))}

          {/* Copy */}
          <motion.div
            className="relative z-10 text-center px-6 max-w-3xl"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
          >
            <ScriptText className="block font-script text-4xl md:text-6xl" style={{ color: textColor }}>
              Tamesh Bhave
            </ScriptText>
            <motion.h2
              className="mt-6 font-display text-4xl md:text-6xl font-bold tracking-widest"
              style={{ color: textColor }}
              initial={{ opacity: 0, y: 24, letterSpacing: '0.5em' }}
              animate={{ opacity: 1, y: 0, letterSpacing: '0.3em' }}
              transition={{ duration: 1.2, delay: 0.9, ease: 'easeOut' }}
            >
              {isDark ? 'DARK APEX' : 'THE CONQUEROR'}
            </motion.h2>
            <motion.p
              className="mt-6 text-xs uppercase tracking-[0.35em]"
              style={{ color: isDark ? '#9a97a3' : '#475569' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.6 }}
            >
              {isDark ? 'BOOT SEQUENCE // INITIATING IDENTITY' : 'RENDER SEQUENCE // DEPLOYING IDENTITY'}
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
