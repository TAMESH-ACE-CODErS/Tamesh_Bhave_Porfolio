import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { NAME_MEANING } from '../../data/portfolioData';
import ScriptText from '../ui/ScriptText';

export default function MeaningBadge() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Meaning of the name"
        className="h-9 w-9 rounded-full border flex items-center justify-center font-display text-lg"
        style={{ background: 'var(--card)', borderColor: 'var(--border)', color: 'var(--accent)' }}
      >
        ?
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            className="absolute left-1/2 bottom-full mb-4 -translate-x-1/2 w-72 rounded-2xl border p-4 z-50 text-left"
            style={{ background: 'var(--card)', borderColor: 'var(--border)' }}
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-[10px] uppercase tracking-widest mb-2" style={{ color: 'var(--muted)' }}>
              The Name
            </p>
            <p className="font-display text-2xl" style={{ color: 'var(--accent)' }}>
              {NAME_MEANING.word}
            </p>
            <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--text)' }}>
              {NAME_MEANING.meaning}
            </p>
            <p className="mt-2 text-[11px] leading-relaxed" style={{ color: 'var(--muted)' }}>
              Root: {NAME_MEANING.root}
            </p>
            <p className="mt-2 text-[11px]" style={{ color: 'var(--muted)' }}>
              {NAME_MEANING.origin}
            </p>
            <ScriptText className="mt-3 block font-script text-2xl" style={{ color: 'var(--accent)' }}>
              {NAME_MEANING.meaning}
            </ScriptText>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
