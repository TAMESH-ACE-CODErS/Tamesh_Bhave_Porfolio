import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const MORPH_SEQUENCE = [
  { id: 'greek', label: 'Greek', text: 'ΤΑΜΕΣ ΜΠΑΒΕ' },
  { id: 'hindi', label: 'Hindi', text: 'तामेश भावे' },
  { id: 'english', label: 'English', text: 'TAMESH BHAVE' },
  { id: 'marathi', label: 'Marathi', text: 'तामेश भावे' },
  { id: 'english', label: 'English', text: 'TAMESH BHAVE' },
  { id: 'sanskrit', label: 'Sanskrit', text: 'तामेशः भावे' },
];

const RANDOM_SCRIPTS = [
  { id: 'japanese', label: 'Japanese', text: 'タメシュ・バハベ' },
  { id: 'arabic', label: 'Arabic', text: 'تاميش بهاف' },
  { id: 'cyrillic', label: 'Cyrillic', text: 'ТАМЕШ БАВЕ' },
  { id: 'korean', label: 'Korean', text: '타메시 바베' },
];

// Canonical arc: Greek → Hindi → English → Marathi → English → Sanskrit → Random → Hindi → repeat
const CYCLE = [...MORPH_SEQUENCE, ...RANDOM_SCRIPTS, MORPH_SEQUENCE[1]];

export default function NameMorpher() {
  const [display, setDisplay] = useState(MORPH_SEQUENCE[0].text);
  const [key, setKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    let timeout = 0;
    let i = 0;

    const step = () => {
      const entry = CYCLE[i % CYCLE.length];
      if (cancelled) return;
      setKey((k) => k + 1);
      setDisplay(entry.text);
      i += 1;
      timeout = window.setTimeout(step, 1800 + Math.random() * 1200);
    };

    timeout = window.setTimeout(step, 2600);
    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
    };
  }, []);

  return (
    <h1 className="font-display font-bold leading-[0.95] tracking-tight text-[clamp(2.5rem,4.8vw,4.8rem)]">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={key}
          initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -24, filter: 'blur(6px)' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          {display}
        </motion.span>
      </AnimatePresence>
    </h1>
  );
}
