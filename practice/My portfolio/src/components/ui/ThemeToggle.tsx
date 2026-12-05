import { motion } from 'framer-motion';
import { useTheme } from '../../theme/ThemeContext';
import { audioEngine } from '../../audio/AudioEngine';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <motion.button
      type="button"
      aria-label="Toggle color theme"
      onClick={() => {
        audioEngine.playToggle();
        toggleTheme();
      }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className="fixed top-5 right-5 z-[60] h-11 w-11 rounded-full border flex items-center justify-center text-lg"
      style={{ background: 'var(--card)', borderColor: 'var(--border)', color: 'var(--accent)' }}
    >
      <motion.span
        key={theme}
        initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        {isDark ? '☀' : '☾'}
      </motion.span>
    </motion.button>
  );
}
