import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SOCIALS, type Social } from '../../data/portfolioData';
import { audioEngine } from '../../audio/AudioEngine';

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
  const [active, setActive] = useState<Social | null>(null);
  const [muted, setMuted] = useState(audioEngine.isMuted);

  const close = () => setActive(null);

  const open = (s: Social) => {
    setActive(null);
    window.open(s.url, '_blank', 'noopener,noreferrer');
  };

  const toggleMute = () => {
    const next = !muted;
    audioEngine.setMuted(next);
    setMuted(next);
  };

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60]">
      <div
        className="flex items-center gap-1.5 rounded-full border p-2 backdrop-blur-xl"
        style={{ background: 'var(--card)', borderColor: 'var(--border)' }}
      >
        {SOCIALS.slice(0, 7).map((s) => (
          <button
            key={s.id}
            type="button"
            aria-label={s.name}
            onClick={() => open(s)}
            onMouseEnter={() => setActive(s)}
            onMouseLeave={close}
            className="h-10 w-10 rounded-full text-xs font-semibold transition-transform hover:scale-110"
            style={{
              background: active?.id === s.id ? 'var(--accent-soft)' : 'transparent',
              color: 'var(--text)',
              border: active?.id === s.id ? '1px solid var(--accent)' : '1px solid transparent',
            }}
          >
            {ICONS[s.id] ?? s.id.slice(0, 2).toUpperCase()}
          </button>
        ))}
        <button
          type="button"
          aria-label="Toggle audio"
          onClick={toggleMute}
          className="h-10 w-10 rounded-full text-xs flex items-center justify-center"
          style={{ background: 'transparent', color: muted ? 'var(--muted)' : 'var(--accent)', border: '1px solid transparent' }}
        >
          {muted ? '♪' : '🔊'}
        </button>
      </div>
      <AnimatePresence>
        {active && (
          <motion.div
            className="absolute bottom-16 left-1/2 -translate-x-1/2 w-64 rounded-2xl border p-4 z-[61]"
            style={{ background: 'var(--card)', borderColor: 'var(--border)' }}
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
          >
            <p className="font-display text-2xl" style={{ color: 'var(--accent)' }}>
              {active.handle}
            </p>
            <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>
              {active.preview}
            </p>
            <button
              type="button"
              onClick={() => open(active)}
              className="mt-3 text-xs underline"
              style={{ color: 'var(--text)' }}
            >
              Open {active.name}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
