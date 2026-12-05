import { motion } from 'framer-motion';
import { useTheme } from '../../theme/ThemeContext';

const LINKS = [
  { href: '#hero', label: 'Apex' },
  { href: '#work', label: 'Work' },
  { href: '#credentials', label: 'Credentials' },
  { href: '#mindset', label: 'Skills & Books' },
  { href: '#contact', label: 'Connect & Sheet' },
];

export default function TopNav() {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.header
      className="fixed top-0 inset-x-0 z-[70] border-b"
      style={{ background: 'var(--nav-bg)', borderColor: 'var(--border)' }}
      initial={{ y: -48, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, delay: 0.25, ease: 'easeOut' }}
    >
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between gap-4">
        <a
          href="#hero"
          className="font-display text-xs tracking-[0.3em] shrink-0"
          style={{ color: 'var(--text)' }}
        >
          DARK APEX
        </a>
        <nav className="hidden md:flex items-center gap-6 overflow-x-auto" aria-label="Primary">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[10px] uppercase tracking-[0.2em] whitespace-nowrap transition-opacity hover:opacity-70"
              style={{ color: 'var(--muted)' }}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle color theme"
          className="h-8 w-8 rounded-full border flex items-center justify-center text-sm shrink-0"
          style={{ background: 'var(--card)', borderColor: 'var(--border)', color: 'var(--accent)' }}
        >
          {theme === 'dark' ? '☀' : '☾'}
        </button>
      </div>
    </motion.header>
  );
}
