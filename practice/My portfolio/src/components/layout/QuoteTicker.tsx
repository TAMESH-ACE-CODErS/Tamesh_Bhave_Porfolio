import { motion, type TargetAndTransition } from 'framer-motion';
import { useMemo, useRef, type PointerEvent as ReactPointerEvent, useState } from 'react';
import { readJSON, STORAGE_KEYS } from '../../lib/storage';
import type { Quote } from '../../lib/types';
import { useSheetTab } from '../../hooks/useSheetsDatabase';

const AUTO_MS = 60;
const LOOP = [0, '-50%'];

const FALLBACK_QUOTES: Quote[] = [
  { id: 'seed-1', author: 'Tamesh Bhave', quote: 'Craft compounds quietly, then all at once.', createdAt: new Date().toISOString() },
  { id: 'seed-2', author: 'Tamesh Bhave', quote: 'Relentless execution beats perfect plans.', createdAt: new Date().toISOString() },
  { id: 'seed-3', author: 'Samadhnya', quote: 'For contentment, for resolution, for stillness.', createdAt: new Date().toISOString() },
];

function useQuotes(): Quote[] {
  const { rows } = useSheetTab('Quotes_Ticker');
  return useMemo(() => {
    const fromSheet: Quote[] = (rows || [])
      .filter((q) => q.quote && q.approved !== false)
      .map((q, i) => ({
        id: q.id || `sheet-q-${i}`,
        author: q.author || 'Anonymous',
        quote: q.quote,
        createdAt: q.createdAt || new Date().toISOString(),
        approved: q.approved !== false,
        featured: q.featured,
        source: 'sheet' as const,
      }));
    if (fromSheet.length > 0) return fromSheet;
    const stored = readJSON<Quote[]>(STORAGE_KEYS.quotes, []);
    return stored.length > 0 ? stored : FALLBACK_QUOTES;
  }, [rows]);
}

/**
 * Static laser quote ticker — sits directly beneath the top navigation.
 * Quotes stream left -> right in an infinite loop (seamless duplicated track).
 * Pointer drag/swipe overrides the stream manually; release resumes the loop.
 */
export default function QuoteTicker() {
  const quotes = useQuotes();
  const [dragX, setDragX] = useState<number | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const width = () => trackRef.current?.getBoundingClientRect().width ?? 0;
  const normalize = (value: number) => {
    const w = width();
    if (!w) return 0;
    const loop = w / 2;
    return ((value % loop) + loop) % loop;
  };

  const finishDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    const node = trackRef.current;
    if (!node) { setDragX(null); return; }
    const rect = node.getBoundingClientRect();
    const base = rect.left - (node.parentElement?.getBoundingClientRect().left ?? 0);
    const current = base + e.clientX - (dragStart.current?.x ?? e.clientX);
    dragStart.current = null;
    setDragX(normalize(current));
  };

  const dragStart = useRef<{ x: number } | null>(null);
  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    const node = trackRef.current;
    if (!node) return;
    dragStart.current = { x: e.clientX };
    const rect = node.getBoundingClientRect();
    const base = rect.left - (node.parentElement?.getBoundingClientRect().left ?? 0);
    setDragX(normalize(base));
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (dragX === null || !dragStart.current) return;
    setDragX((prev) => normalize((prev ?? 0) + e.movementX));
  };

  return (
    <div
      className="relative z-20 w-full overflow-hidden border-y backdrop-blur-md"
      style={{
        borderColor: 'var(--border)',
        background: 'color-mix(in srgb, var(--bg-elev) 88%, transparent)',
      }}
      aria-label="Quote ticker"
    >
      <div className="mx-auto flex w-full max-w-7xl items-center gap-4 px-4 sm:px-6">
        <span
          className="hidden shrink-0 font-telemetry text-[9px] uppercase tracking-[0.35em] sm:inline"
          style={{ color: 'var(--accent)' }}
        >
          SIGNAL FEED
        </span>

        <div className="min-w-0 flex-1 overflow-hidden py-2" style={{ touchAction: 'pan-y' }}>
          <motion.div
            ref={trackRef}
            className="flex w-max cursor-grab items-center gap-8 whitespace-nowrap pr-8 active:cursor-grabbing"
            animate={dragX === null ? { x: LOOP } : { x: dragX }}
            transition={dragX === null ? { duration: AUTO_MS, ease: 'linear', repeat: Infinity } : { duration: 0 }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={finishDrag}
            onPointerCancel={() => { dragStart.current = null; setDragX(null); }}
            style={{ willChange: 'transform' }}
          >
            {[...quotes, ...quotes].map((q, i) => (
              <span
                key={`${q.id}-${i}`}
                className="inline-flex items-center gap-3 text-[11px] sm:text-xs"
              >
                <span
                  aria-hidden
                  className="inline-block h-1 w-1 rounded-full"
                  style={{ background: 'var(--accent)', boxShadow: '0 0 10px var(--glow)' }}
                />
                <span className="font-body italic" style={{ color: 'var(--text)' }}>
                  “{q.quote}”
                </span>
                <span
                  className="font-telemetry text-[9px] uppercase tracking-[0.2em]"
                  style={{ color: 'var(--muted)' }}
                >
                  �?" {q.author}
                </span>
              </span>
            ))}
          </motion.div>
        </div>

        <span
          className="hidden shrink-0 font-telemetry text-[9px] uppercase tracking-[0.3em] md:inline"
          style={{ color: 'var(--muted)' }}
        >
          DRAG / LIVE
        </span>
      </div>
    </div>
  );
}
