import { motion, type TargetAndTransition } from 'framer-motion';
import { useRef, type PointerEvent as ReactPointerEvent, useState } from 'react';
import { readJSON, STORAGE_KEYS } from '../../lib/storage';
import type { Quote } from '../../lib/types';

const AUTO_MS = 60;
const LOOP = [0, '-50%'];

const FALLBACK_QUOTES: Quote[] = [
  { id: 'seed-1', author: 'Tamesh Bhave', quote: 'Craft compounds quietly, then all at once.', createdAt: new Date().toISOString() },
  { id: 'seed-2', author: 'Tamesh Bhave', quote: 'Relentless execution beats perfect plans.', createdAt: new Date().toISOString() },
  { id: 'seed-3', author: 'Samadhnya', quote: 'For contentment, for resolution, for stillness.', createdAt: new Date().toISOString() },
];

function useQuotes(): Quote[] {
  const stored = readJSON<Quote[]>(STORAGE_KEYS.quotes, []);
  return stored.length > 0 ? stored : FALLBACK_QUOTES;
}

/**
 * Static laser quote ticker — sits directly beneath the top navigation.
 * Quotes stream left -> right in an infinite loop (seamless duplicated track).
 * Pointer drag/swipe overrides the stream manually; release resumes the loop.
 */
export default function QuoteTicker() {
  const quotes = useQuotes();
  const [dragX, setDragX] = useState<number | null>(null);
  const dragging = useRef(false);
  const startClientX = useRef(0);
  const startValue = useRef(0);

  const target: TargetAndTransition = dragX !== null ? { x: dragX } : { x: LOOP };

  const transition = {
    duration: dragX !== null ? 0.3 : AUTO_MS,
    repeat: dragX !== null ? 0 : Infinity,
    ease: 'linear' as const,
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    startClientX.current = e.clientX;
    startValue.current = 0;
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    setDragX(startValue.current - (e.clientX - startClientX.current));
  };

  const endDrag = () => {
    if (!dragging.current) return;
    dragging.current = false;
    setDragX(null);
  };

  const tokens: string[] = [];
  quotes.forEach((q) => {
    tokens.push(q.quote);
    tokens.push(`— ${q.author}`);
  });

  return (
    <div
      className="overflow-hidden border-y py-4"
      style={{ borderColor: 'var(--border)' }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onPointerLeave={endDrag}
    >
      <motion.div animate={target} transition={transition} className="flex w-max gap-10 whitespace-nowrap will-change-transform">
        {[...tokens, ...tokens].map((t, i) => (
          <span key={`${t}-${i}`} className="font-display text-2xl">
            {t}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
