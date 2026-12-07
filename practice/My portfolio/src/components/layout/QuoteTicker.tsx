import { useEffect, useMemo, useRef, type PointerEvent as ReactPointerEvent } from 'react';
import { readJSON, STORAGE_KEYS } from '../../lib/storage';
import type { Quote } from '../../lib/types';
import { useSheetTab } from '../../hooks/useSheetsDatabase';
import { useTheme } from '../../theme/ThemeContext';
import { cleanText } from '../../lib/cleanText';

const SPEED_PX_PER_SEC = 42;
const RESUME_AFTER_MS = 900;

const FALLBACK_QUOTES: Quote[] = [
  { id: 'seed-1', author: 'Tamesh Bhave', quote: 'Craft compounds quietly, then all at once.', createdAt: new Date().toISOString() },
  { id: 'seed-2', author: 'Tamesh Bhave', quote: 'Relentless execution beats perfect plans.', createdAt: new Date().toISOString() },
  { id: 'seed-3', author: 'Samadhnya', quote: 'For contentment, for resolution, for stillness.', createdAt: new Date().toISOString() },
];

function useQuotes(): Quote[] {
  const { rows } = useSheetTab('Quotes');
  return useMemo(() => {
    const fromSheet: Quote[] = (rows || [])
      // Only rows explicitly approved in the sheet reach the ticker.
      .filter((q) => cleanText(q.quote) && q.approved === true)
      .map((q, i) => ({
        id: q.id || `sheet-q-${i}`,
        author: cleanText(q.author) || 'Anonymous',
        quote: cleanText(q.quote),
        createdAt: q.createdAt || new Date().toISOString(),
        approved: q.approved === true,
        featured: q.featured,
        source: 'sheet' as const,
      }));
    if (fromSheet.length > 0) return fromSheet;
    const stored = readJSON<Quote[]>(STORAGE_KEYS.quotes, []);
    return stored.length > 0 ? stored : FALLBACK_QUOTES;
  }, [rows]);
}

function DiamondSep() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden className="shrink-0">
      <rect x="2.2" y="2.2" width="5.6" height="5.6" rx="0.5" transform="rotate(45 5 5)" fill="var(--accent)" />
      <rect x="3.6" y="3.6" width="2.8" height="2.8" rx="0.25" transform="rotate(45 5 5)" fill="var(--bg)" opacity="0.55" />
    </svg>
  );
}

function QuoteItem({ q }: { q: Quote }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  return (
    <span className="inline-flex items-center gap-3 text-[10px] sm:text-xs">
      <DiamondSep />
      <span className="quote-hl font-body font-medium italic" style={{ color: isDark ? '#F8FAFC' : 'var(--text)' }}>
        &ldquo;{q.quote}&rdquo;
      </span>
      <span
        className={`shrink-0 rounded-full border px-2.5 py-1 font-telemetry text-[8px] font-semibold uppercase tracking-[0.18em] sm:text-[9px] ${
          isDark
            ? 'border-[#D4AF37]/45 bg-[#D4AF37]/15 text-[#F5D076]'
            : 'border-[#0F766E]/40 bg-[#0F766E]/10 text-[#0F766E]'
        }`}
      >
        {q.author}
      </span>
    </span>
  );
}

/**
 * Continuous laser quote ticker (never permanently pauses).
 * GPU transform marquee + drag/swipe scrub; resumes automatically.
 */
export default function QuoteTicker() {
  const quotes = useQuotes();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const posRef = useRef(0);
  const draggingRef = useRef(false);
  const pausedRef = useRef(false);
  const lastXRef = useRef(0);
  const lastTRef = useRef<number | null>(null);
  const resumeTimer = useRef<number | null>(null);

  const setX = (v: number) => {
    const el = trackRef.current;
    if (!el) return;
    const first = el.firstElementChild as HTMLElement | null;
    const width = first?.offsetWidth ?? 0;
    if (width > 0) {
      while (v <= -width) v += width;
      while (v > 0) v -= width;
    }
    posRef.current = v;
    el.style.transform = `translate3d(${v}px,0,0)`;
  };

  useEffect(() => {
    let raf = 0;
    const step = (t: number) => {
      const last = lastTRef.current ?? t;
      const dt = Math.min(48, t - last);
      lastTRef.current = t;
      if (!draggingRef.current && !pausedRef.current) {
        setX(posRef.current - (SPEED_PX_PER_SEC * dt) / 1000);
      }
      raf = window.requestAnimationFrame(step);
    };
    raf = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const scheduleResume = () => {
    if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => { pausedRef.current = false; }, RESUME_AFTER_MS);
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    pausedRef.current = true;
    lastXRef.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    setX(posRef.current + dx);
  };
  const onPointerUp = () => {
    draggingRef.current = false;
    scheduleResume();
  };

  return (
    <div
      className="relative z-20 w-full overflow-hidden border-y"
      style={{
        borderColor: 'var(--border)',
        background: 'color-mix(in srgb, var(--bg-elev) 94%, transparent)',
      }}
      aria-label="Quote ticker"
    >
      <div className="flex w-full items-center gap-3 px-4 sm:px-6">
        <span className="hidden shrink-0 font-telemetry text-[8px] uppercase tracking-[0.3em] sm:inline lg:text-[9px] lg:tracking-[0.35em]" style={{ color: 'var(--accent)' }}>
          SIGNAL FEED
        </span>

        <div className="min-w-0 w-full flex-1 overflow-hidden py-2" style={{ touchAction: 'pan-y' }}>
          <div
            ref={trackRef}
            className="flex w-max cursor-grab select-none items-center whitespace-nowrap active:cursor-grabbing"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onPointerLeave={onPointerUp}
            style={{ willChange: 'transform' }}
          >
            {[0, 1, 2].map((set) => (
              <div key={set} className="flex items-center gap-8 pr-8" aria-hidden={set > 0}>
                {quotes.map((q, i) => (
                  <QuoteItem key={`${q.id}-${set}-${i}`} q={q} />
                ))}
              </div>
            ))}
          </div>
        </div>

        <span className="hidden shrink-0 font-telemetry text-[8px] uppercase tracking-[0.24em] md:inline lg:text-[9px] lg:tracking-[0.3em]" style={{ color: 'var(--muted)' }}>
          DRAG / LIVE
        </span>
      </div>
    </div>
  );
}
