import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SOCIALS, type Social } from '../../data/portfolioData';
import SocialTelemetry from './SocialTelemetry';

const ICONS: Record<string, string> = {
  github: 'GH',
  linkedin: 'in',
  peerlist: 'PL',
  producthunt: 'PH',
  youtube: 'YT',
  substack: 'SB',
  devto: 'D',
  hashnode: 'HN',
  stackoverflow: 'SO',
  instagram: 'IG',
  leetcode: 'LC',
  hackerrank: 'HR',
  codechef: 'CC',
  geeksforgeeks: 'GF',
};

export function AmbientDock() {
  const [hovered, setHovered] = useState<Social | null>(null);
  const [tapped, setTapped] = useState<Social | null>(null);
  const active = hovered ?? tapped;

  const close = () => {
    setHovered(null);
    setTapped(null);
  };

  const openExternal = (s: Social) => {
    setHovered(null);
    setTapped(null);
    window.open(s.url, '_blank', 'noopener,noreferrer');
  };

  const onTap = (s: Social) => {
    if (tapped?.id === s.id) {
      openExternal(s);
      return;
    }
    setTapped(s);
  };

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60]">
      <div
        className="flex items-center gap-1.5 rounded-full border p-2 backdrop-blur-xl max-w-[92vw] overflow-x-auto"
        style={{ background: 'var(--card)', borderColor: 'var(--border)' }}
      >
        {SOCIALS.map((s) => (
          <button
            key={s.id}
            type="button"
            aria-label={s.name}
            aria-pressed={active?.id === s.id}
            onClick={() => onTap(s)}
            onMouseEnter={() => setHovered(s)}
            onMouseLeave={close}
            className="h-10 w-10 shrink-0 rounded-full text-xs font-semibold transition-transform hover:scale-110"
            style={{
              background: active?.id === s.id ? 'var(--accent-soft)' : 'transparent',
              color: 'var(--text)',
              border: active?.id === s.id ? '1px solid var(--accent)' : '1px solid transparent',
            }}
          >
            {ICONS[s.id] ?? s.id.slice(0, 2).toUpperCase()}
          </button>
        ))}
      </div>
      <AnimatePresence>
        {active && (
          <motion.div
            className="absolute bottom-20 left-1/2 -translate-x-1/2 w-72 rounded-3xl border p-5 z-[61]"
            style={{ background: 'var(--card)', borderColor: 'var(--border)' }}
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            onMouseLeave={close}
          >
            <p className="font-display text-2xl" style={{ color: 'var(--accent)' }}>
              {active.name}
            </p>
            <p className="mt-1 text-xs" style={{ color: 'var(--muted)' }}>
              {active.handle}
            </p>
            <div className="mt-3">
              <SocialTelemetry social={active} />
            </div>
            <button
              type="button"
              onClick={() => openExternal(active)}
              className="mt-4 w-full px-4 py-2 rounded-full text-xs uppercase tracking-[0.2em] border transition-transform hover:scale-105"
              style={{ borderColor: 'var(--accent)', color: 'var(--text)' }}
            >
              Open {active.name} ↗
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
