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

export function IntroReel({ theme, open, onDone }: IntroReelProps) {
  const [finished, setFinished] = useState(false);
  const finishedRef = useRef(false);

  const finish = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setFinished(true);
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
  const accentBg = isDark ? '#050507' : '#f8fafc';
  const textColor = isDark ? '#eceae6' : '#101418';

  return (
    <AnimatePresence>
      {!finished && (
        <motion.div
          key="intro-reel"
          className="fixed inset-0 z-[80] flex items-center justify-center"
          style={{ background: accentBg }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={finish}
        >
          <motion.div
            className="text-center px-6 max-w-3xl"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: 'easeOut' }}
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
              {isDark ? 'THE DARK ARCHITECT' : 'DAYLIGHT BLUEPRINT'}
            </motion.h2>
            <motion.p
              className="mt-6 text-xs uppercase tracking-[0.35em]"
              style={{ color: isDark ? '#9a97a3' : '#5b6470' }}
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
