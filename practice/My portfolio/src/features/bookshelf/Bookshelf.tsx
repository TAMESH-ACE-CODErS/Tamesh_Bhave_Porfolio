import { useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { motion } from 'framer-motion';
import { type Book, type BookCategory } from '../../data/portfolioData';
import { coverCandidates } from './bookCovers';
import { parseBooksLedger, ledgerToBooks } from './bookLedger';
import Modal from '../../components/ui/Modal';

const README_MODULES = {
  ...import.meta.glob('/readme/**/*.{txt,md}', { eager: true, query: '?raw', import: 'default' }),
  ...import.meta.glob('/readme folder/**/*.{txt,md}', { eager: true, query: '?raw', import: 'default' }),
  ...import.meta.glob('/src/assets/**/*.{txt,md}', { eager: true, query: '?raw', import: 'default' }),
} as Record<string, string>;

function scoreReadmePath(path: string): number {
  const p = path.toLowerCase();
  if (p.includes('/readme folder/')) return 0;
  if (p.includes('/readme/')) return 1;
  if (p.includes('/src/assets/')) return 2;
  return 3;
}

function pickReadmeText(match: RegExp): string {
  const entries = Object.entries(README_MODULES).filter(([path]) => match.test(path.toLowerCase()));
  entries.sort(([a], [b]) => scoreReadmePath(a) - scoreReadmePath(b));
  const value = entries[0]?.[1];
  return typeof value === 'string' ? value : '';
}

const booksRaw = pickReadmeText(/books?.*read|reading.*ledger|book.*\.txt$/);

function BookCover({ book, compact = false }: { book: Book; compact?: boolean }) {
  const candidates = useMemo(() => coverCandidates(book), [book]);
  const [index, setIndex] = useState(0);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const src = candidates[index];
  const loaded = !!src && loadedSrc === src;

  const nextCandidate = () => {
    setLoadedSrc(null);
    setIndex((i) => (i + 1 < candidates.length ? i + 1 : candidates.length));
  };

  return (
    <div className={`relative mx-auto w-full ${compact ? 'max-w-[170px]' : 'max-w-[220px]'} [perspective:1400px]`}>
      <motion.div
        className="relative aspect-[2/3] w-full overflow-hidden rounded-[5px] rounded-r-2xl border shadow-[0_18px_40px_-18px_rgba(0,0,0,0.65)]"
        style={{ background: book.gradient, borderColor: 'var(--border)', transformStyle: 'preserve-3d' }}
        whileHover={{ rotateY: -10, rotateX: 2, x: 2 }}
        transition={{ type: 'spring', stiffness: 220, damping: 24 }}
      >
        {src && (
          <img
            key={src}
            src={src}
            alt={`${book.title} - cover`}
            loading="lazy"
            draggable={false}
            onLoad={() => setLoadedSrc(src)}
            onError={nextCandidate}
            style={{ visibility: loaded ? 'visible' : 'hidden' }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}

        {!loaded && (
          <div className="absolute inset-0 z-10 flex flex-col justify-between p-4 pl-7">
            <div className="flex items-start justify-between gap-2 pr-10">
              <span className="font-telemetry text-[7px] uppercase tracking-[0.28em] text-white/60">Dark Apex Library</span>
            </div>
            <div>
              <span className="inline-grid h-11 w-11 place-items-center rounded-full border font-editorial text-sm text-white/90" style={{ borderColor: `${book.accent}aa`, background: 'rgba(0,0,0,0.28)' }}>
                {book.cover}
              </span>
              <h4 className="mt-4 font-editorial text-[clamp(1rem,2vw,1.35rem)] leading-[1.02] text-white" style={{ textShadow: '0 2px 18px rgba(0,0,0,0.45)' }}>
                {book.title}
              </h4>
              <p className="mt-2 font-telemetry text-[7px] uppercase tracking-[0.24em] text-white/75">{book.author}</p>
              <span className="mt-3 block h-[2px] w-10" style={{ background: book.accent }} />
            </div>
            <span className="font-telemetry text-[7px] uppercase tracking-[0.26em] text-white/55">DARK APEX · 2026</span>
          </div>
        )}

        <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.28) 0%, transparent 30%, transparent 52%, rgba(0,0,0,0.68) 100%)' }} />
        <div aria-hidden className="absolute inset-y-0 left-0 w-3" style={{ background: `linear-gradient(90deg, rgba(0,0,0,0.6) 0%, ${book.accent}66 55%, rgba(255,255,255,0.16) 100%)` }} />
        <div aria-hidden className="absolute inset-y-0 left-3 w-px bg-white/20" />
        <div aria-hidden className="pointer-events-none absolute inset-3 left-6 rounded-[2px] border" style={{ borderColor: `${book.accent}66` }} />
        <span className="absolute right-3 top-3 z-20 inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-telemetry text-[7px] uppercase tracking-[0.18em] backdrop-blur-sm" style={{ borderColor: book.status === 'Completed' ? `${book.accent}cc` : 'rgba(255,255,255,0.28)', background: 'rgba(0,0,0,0.34)', color: 'rgba(255,255,255,0.88)' }}>
          <span aria-hidden>{book.status === 'Completed' ? '●' : '◌'}</span>
          {book.status === 'Completed' ? 'Read' : 'Reading'}
        </span>
      </motion.div>
    </div>
  );
}

function badgeFor(book: Book, index: number): string {
  const prefix = book.category === 'self-development' ? '1' : '2';
  return `${prefix}.${String(index + 1).padStart(2, '0')}`;
}

export default function Bookshelf() {
  const [selected, setSelected] = useState<{ book: Book; badge: string } | null>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const halfRef = useRef(0);
  const draggingRef = useRef(false);
  const dragRef = useRef<{ x: number; startOffset: number; moved: number; id: number } | null>(null);
  const movedRef = useRef(0);
  const suppressClickRef = useRef(false);
  const lastInteractRef = useRef(0);
  const [paused, setPaused] = useState(false);

  const ledgerBooks = useMemo(() => ledgerToBooks(parseBooksLedger(booksRaw)), []);

  const sections = (['self-development', 'comic-story'] as BookCategory[]).map((category) => {
    const books = ledgerBooks.filter((b) => b.category === category);
    const label = category === 'self-development' ? 'Self-Development / Self-Guide / Learning' : 'Comic / Story Book / Just for Fun';
    return { category, label, books };
  }).filter((s) => s.books.length > 0);

  const measure = () => {
    const track = trackRef.current;
    if (!track) return;
    const first = track.children[0] as HTMLElement | undefined;
    halfRef.current = first ? first.offsetWidth : 0;
  };

  const apply = () => {
    const track = trackRef.current;
    const half = halfRef.current;
    if (!track || half <= 0) return;
    let value = offsetRef.current % half;
    if (value > 0) value -= half;
    offsetRef.current = value;
    track.style.transform = `translate3d(${value}px,0,0)`;
  };

  useEffect(() => {
    measure();
    apply();
    window.addEventListener('resize', measure);
    let raf = 0;
    let last = performance.now();
    const speed = 32; // brisk continuous drift (~45% faster)
    const tick = (now: number) => {
      const delta = Math.min((now - last) / 1000, 0.05);
      last = now;
      const idle = now - lastInteractRef.current > 1200;
      if (!draggingRef.current && !paused && !selected && idle) {
        offsetRef.current -= speed * delta;
        apply();
      }
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => { window.removeEventListener('resize', measure); window.cancelAnimationFrame(raf); };
  }, [paused, selected, ledgerBooks.length]);

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    draggingRef.current = true;
    movedRef.current = 0;
    lastInteractRef.current = performance.now();
    dragRef.current = { x: e.clientX, startOffset: offsetRef.current, moved: 0, id: e.pointerId };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== e.pointerId) return;
    const moved = e.clientX - drag.x;
    drag.moved = Math.abs(moved);
    movedRef.current = drag.moved;
    if (drag.moved > 8) suppressClickRef.current = true;
    offsetRef.current = drag.startOffset + moved;
    lastInteractRef.current = performance.now();
    apply();
  };
  const endDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== e.pointerId) return;
    if (drag.moved > 8) suppressClickRef.current = true;
    draggingRef.current = false;
    dragRef.current = null;
    lastInteractRef.current = performance.now();
    window.setTimeout(() => { if (!draggingRef.current) suppressClickRef.current = false; }, 0);
  };
  const onWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (delta === 0) return;
    e.preventDefault();
    lastInteractRef.current = performance.now();
    offsetRef.current -= delta;
    apply();
  };

  const onCardClick = (book: Book, badge: string) => {
    if (suppressClickRef.current || movedRef.current > 8) return;
    setSelected({ book, badge });
  };

  const allBooks = sections.flatMap((s) => s.books.map((book, i) => ({ book, badge: badgeFor(book, i), label: s.category === 'self-development' ? 'Self-Development' : 'Comic / Story' })));

  return (
    <section id="mindset" className="mx-auto max-w-7xl scroll-mt-28 px-6 py-28">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-3 font-telemetry text-xs uppercase tracking-[0.35em]" style={{ color: 'var(--accent)' }}>03 - The Architect's Mindset & Bookshelf</p>
          <h2 className="font-display text-5xl">Reading Ledger</h2>
        </div>
        <p className="max-w-sm font-telemetry text-[10px] uppercase leading-relaxed tracking-[0.2em]" style={{ color: 'var(--muted)' }}>
          Slow continuous drift · hover to inspect · drag/scroll to browse · tap a book for full takeaway.
        </p>
      </div>

      {ledgerBooks.length === 0 ? (
        <p className="text-sm" style={{ color: 'var(--muted)' }}>Reading ledger will appear here once a books file is added to <code>readme folder/</code>.</p>
      ) : null}

      <div className="mb-6 flex flex-wrap gap-3">
        {sections.map((s) => (
          <span key={s.category} className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-telemetry text-[9px] uppercase tracking-[0.18em]" style={{ borderColor: 'var(--border)', color: 'var(--muted)', background: 'var(--surface)' }}>
            <span style={{ color: 'var(--accent)' }}>{s.category === 'self-development' ? '1.xx' : '2.xx'}</span>
            {s.label}
            <span style={{ color: 'var(--text)' }}>{s.books.length}</span>
          </span>
        ))}
      </div>

      {allBooks.length > 0 && (
        <div ref={viewportRef} className="relative cursor-grab overflow-hidden active:cursor-grabbing" onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={endDrag} onPointerCancel={endDrag} onPointerLeave={() => { lastInteractRef.current = performance.now(); }} onWheel={onWheel} onMouseEnter={() => setPaused(true)} onMouseLeave={() => { setPaused(false); lastInteractRef.current = performance.now(); }} style={{ touchAction: 'pan-y' }}>
          <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10" style={{ background: 'linear-gradient(90deg, var(--bg) 0%, transparent 100%)' }} />
          <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10" style={{ background: 'linear-gradient(270deg, var(--bg) 0%, transparent 100%)' }} />

          <div ref={trackRef} className="flex w-max gap-6 py-2 will-change-transform">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 gap-6 pr-6" aria-hidden={copy === 1}>
                {allBooks.map(({ book, badge, label }) => (
                  <button key={`${copy}-${book.slug}`} type="button" data-cursor="hover" tabIndex={copy === 1 ? -1 : 0} onClick={() => onCardClick(book, badge)} className="group w-[240px] shrink-0 border p-4 text-left transition-all duration-300 hover:-translate-y-1" style={{ borderColor: 'var(--border)', background: 'color-mix(in srgb, var(--card) 72%, transparent)' }}>
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="rounded-full border px-2 py-0.5 font-telemetry text-[8px] uppercase tracking-[0.18em]" style={{ borderColor: 'var(--accent)', color: 'var(--accent)', background: 'var(--accent-soft)' }}>{badge}</span>
                      <span className="font-telemetry text-[7px] uppercase tracking-[0.16em]" style={{ color: 'var(--muted)' }}>{label}</span>
                    </div>
                    <BookCover book={book} compact />
                    <div className="mt-4">
                      <h3 className="font-display text-xl leading-tight transition-colors duration-300 group-hover:text-[var(--accent)]" style={{ color: 'var(--text)' }}>{book.title}</h3>
                      <p className="mt-1 font-telemetry text-[9px] uppercase tracking-[0.16em]" style={{ color: 'var(--muted)' }}>{book.author}</p>
                    </div>
                    <p className="mt-3 line-clamp-2 text-xs leading-relaxed" style={{ color: 'var(--text)' }}>{book.taught || book.takeaway}</p>
                    <div className="mt-3 flex items-center justify-between font-telemetry text-[8px] uppercase tracking-[0.18em]" style={{ color: 'var(--muted)' }}>
                      <span style={{ color: 'var(--accent)' }}>{book.status}</span>
                      <span className="transition-transform duration-300 group-hover:translate-x-1">Open ↗</span>
                    </div>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      <Modal open={!!selected} onClose={() => setSelected(null)}>
        {selected && (
          <div>
            <div className="grid gap-6 sm:grid-cols-[220px_minmax(0,1fr)]">
              <BookCover book={selected.book} />
              <div>
                <p className="font-telemetry text-[9px] uppercase tracking-[0.22em]" style={{ color: 'var(--accent)' }}>{selected.badge} · {selected.book.category === 'self-development' ? 'Self-Development / Learning' : 'Comic / Story / Fun'}</p>
                <h3 className="mt-2 font-display text-4xl leading-tight" style={{ color: 'var(--text)' }}>{selected.book.title}</h3>
                <p className="mt-1 font-telemetry text-[10px] uppercase tracking-[0.18em]" style={{ color: 'var(--muted)' }}>{selected.book.author}</p>
                <span className="mt-3 inline-flex rounded-full border px-2.5 py-1 font-telemetry text-[9px] uppercase tracking-[0.16em]" style={{ borderColor: selected.book.status === 'Completed' ? 'var(--accent)' : 'var(--border)', color: selected.book.status === 'Completed' ? 'var(--accent)' : 'var(--muted)', background: selected.book.status === 'Completed' ? 'var(--accent-soft)' : 'transparent' }}>{selected.book.status}</span>
                <div className="mt-6 space-y-4 border-t pt-4" style={{ borderColor: 'var(--border)' }}>
                  <div>
                    <p className="font-telemetry text-[9px] uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>What it taught</p>
                    <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text)' }}>{selected.book.taught || selected.book.takeaway}</p>
                  </div>
                  <div>
                    <p className="font-telemetry text-[9px] uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>Personal significance</p>
                    <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>{selected.book.significance || "A meaningful part of Tamesh's reading ledger and growth mindset."}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}


