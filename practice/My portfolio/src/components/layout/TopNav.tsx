import { motion } from 'framer-motion';
import { useTheme } from '../../theme/ThemeContext';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import { audioEngine } from '../../audio/AudioEngine';

const LINKS = [
  { id: 'hero', href: '#hero', label: 'Apex', code: '00' },
  { id: 'work', href: '#work', label: 'Work', code: '01' },
  { id: 'credentials', href: '#credentials', label: 'Credentials', code: '02' },
  { id: 'mindset', href: '#mindset', label: 'Skills & Books', code: '03' },
  { id: 'contact', href: '#contact', label: 'Connect & Sheet', code: '04' },
] as const;

const SECTION_IDS = LINKS.map((link) => link.id);

export default function TopNav() {
  const { theme, toggleTheme } = useTheme();
  const { active, progress } = useScrollSpy(SECTION_IDS);
  const activeLink = LINKS.find((link) => link.id === active) ?? LINKS[0];
  const percent = Math.round(progress * 100);

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-[70] border-b backdrop-blur-xl"
      style={{ background: 'var(--nav-bg)', borderColor: 'var(--border)' }}
      initial={{ y: -56, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <a href="#hero" className="flex shrink-0 items-center gap-2.5" aria-label="DARK APEX — back to top">
          <span
            className="grid h-6 w-6 place-items-center rounded-[7px] border font-editorial text-sm leading-none"
            style={{ borderColor: 'var(--silver-dim)', color: 'var(--accent)' }}
          >
            A
          </span>
          <span className="font-display text-[11px] tracking-[0.3em]" style={{ color: 'var(--text)' }}>
            DARK APEX
          </span>
        </a>

        <nav className="hidden flex-1 items-center justify-center gap-1 md:flex" aria-label="Primary">
          {LINKS.map((link) => {
            const isActive = activeLink.id === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'true' : undefined}
                className="relative rounded-full px-3 py-1.5 font-telemetry text-[10px] uppercase tracking-[0.18em] transition-colors"
                style={{ color: isActive ? 'var(--text)' : 'var(--muted)' }}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 -z-10 rounded-full border"
                    style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent)' }}
                    transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                  />
                )}
                <span className="mr-1.5 opacity-60">{link.code}</span>
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <div className="hidden items-center gap-2 sm:flex" aria-live="polite">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ background: 'var(--accent)', boxShadow: '0 0 10px var(--accent)' }}
            />
            <span className="font-telemetry text-[9px] uppercase tracking-[0.2em]" style={{ color: 'var(--muted)' }}>
              {activeLink.code} — {activeLink.label} · {percent}%
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              const next = theme === 'dark' ? 'light' : 'dark';
              audioEngine.playThemeTransition(next);
              toggleTheme();
            }}
            aria-label="Toggle color theme"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-sm"
            style={{ background: 'var(--card)', borderColor: 'var(--border)', color: 'var(--accent)' }}
          >
            <motion.span
              key={theme}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              transition={{ duration: 0.35 }}
            >
              {theme === 'dark' ? '☀' : '☾'}
            </motion.span>
          </button>
        </div>
      </div>

      <nav
        className="flex gap-1 overflow-x-auto border-t px-4 py-2 md:hidden"
        style={{ borderColor: 'var(--border)' }}
        aria-label="Primary mobile"
      >
        {LINKS.map((link) => {
          const isActive = activeLink.id === link.id;
          return (
            <a
              key={link.href}
              href={link.href}
              aria-current={isActive ? 'true' : undefined}
              className="shrink-0 rounded-full border px-3 py-1 font-telemetry text-[9px] uppercase tracking-[0.18em]"
              style={{
                color: isActive ? 'var(--text)' : 'var(--muted)',
                background: isActive ? 'var(--accent-soft)' : 'transparent',
                borderColor: isActive ? 'var(--accent)' : 'var(--border)',
              }}
            >
              {link.label}
            </a>
          );
        })}
      </nav>

      <div className="relative h-[2px] w-full" style={{ background: 'var(--border)' }} aria-hidden>
        <motion.div
          className="absolute inset-y-0 left-0"
          style={{ background: 'linear-gradient(90deg, var(--accent), var(--silver))', boxShadow: '0 0 12px var(--accent)' }}
          animate={{ width: `${Math.max(progress * 100, 1.5)}%` }}
          transition={{ duration: 0.15, ease: 'linear' }}
        />
      </div>
    </motion.header>
  );
}
