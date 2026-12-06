import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { IDENTITY_NAME } from '../../data/identity';

const CYCLE = [
  { id: 'english', text: IDENTITY_NAME.latin },
  { id: 'devanagari', text: IDENTITY_NAME.devanagari },
  { id: 'greek', text: IDENTITY_NAME.greek },
  { id: 'english-2', text: IDENTITY_NAME.latin },
  { id: 'marathi', text: IDENTITY_NAME.marathi },
  { id: 'english-3', text: IDENTITY_NAME.latin },
];

export default function NameMorpher() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    let cancelled = false;
    let timeout = 0;
    const step = () => {
      if (cancelled) return;
      setIndex((i) => (i + 1) % CYCLE.length);
      timeout = window.setTimeout(step, 2200);
    };
    timeout = window.setTimeout(step, 2600);
    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
    };
  }, []);

  const entry = CYCLE[index];

  return (
    <div>
      <h1 className="font-display font-bold leading-[0.95] tracking-tight text-[clamp(2.5rem,4.8vw,4.8rem)]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={entry.id}
            initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -24, filter: 'blur(6px)' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            style={entry.id.includes('devanagari') || entry.id.includes('marathi') ? { fontFamily: '"Noto Sans Devanagari", "Mukta", sans-serif' } : undefined}
          >
            {entry.text}
          </motion.span>
        </AnimatePresence>
      </h1>
      <p className="mt-3 font-telemetry text-[10px] uppercase tracking-[0.24em]" style={{ color: 'var(--muted)' }}>
        <span className="font-devanagari" style={{ color: 'var(--accent)', fontFamily: '"Noto Sans Devanagari", sans-serif' }}>{IDENTITY_NAME.petDevanagari}</span>
        <span className="mx-2" style={{ color: 'var(--silver-dim)' }}>•</span>
        <span>{IDENTITY_NAME.petLatin}</span>
      </p>
    </div>
  );
}
