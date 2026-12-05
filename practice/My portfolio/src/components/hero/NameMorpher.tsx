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

export default function NameMorpher() {
  const [display, setDisplay] = useState(MORPH_SEQUENCE[0].text);
  const [key, setKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    let timeout = 0;

    const run = () => {
      const pool = MORPH_SEQUENCE.slice(1);
      let next;
      if (Math.random() < 0.3) {
        next = RANDOM_SCRIPTS[Math.floor(Math.random() * RANDOM_SCRIPTS.length)];
      } else {
        next = pool[Math.floor(Math.random() * pool.length)];
      }
      if (cancelled) return;
      setKey((k) => k + 1);
      setDisplay(next.text);
      timeout = window.setTimeout(run, 1800 + Math.random() * 1200);
    };

    timeout = window.setTimeout(run, 2600);
    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
    };
  }, []);

  return (
    <h1 className="font-display text-5xl md:text-8xl font-bold tracking-wide leading-none">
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
