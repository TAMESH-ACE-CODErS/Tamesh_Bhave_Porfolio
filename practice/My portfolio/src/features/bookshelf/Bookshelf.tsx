import { useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { motion } from 'framer-motion';
import { type Book, type BookCategory } from '../../data/portfolioData';
import { coverCandidates } from './bookCovers';
import { parseBooksLedger, ledgerToBooks } from './bookLedger';
import Modal from '../../components/ui/Modal';
import { useSheetTab } from '../../hooks/useSheetsDatabase';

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

function getBooksFallbackText(): string { return pickReadmeText(/books[_\-\s]*list\.(txt|md)$/i); }
function getLedgerFallbackText(): string { return pickReadmeText(/books?\s*reading\s*data\.(txt|md)$/i); }

function slugify(title: string): string {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'book';
}

function parseBooksText(raw: string): Book[] {
  const blocks = raw.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
  return blocks.map((block, i) => {
    const lines = block.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const title = lines[0]?.replace(/^[-*]\s*/, '') || `Untitled ${i + 1}`;
    let author = 'Unknown';
    let takeaway = '';
    let significance = '';
    let status: Book['status'] = 'Completed';
    let category: BookCategory = 'self-development';
    for (const line of lines.slice(1)) {
      const [keyRaw, ...rest] = line.split(':');
      if (!rest.length) continue;
      const key = keyRaw.trim().toLowerCase();
      const value = rest.join(':').trim();
      if (key === 'author' || key === 'writer') author = value;
      if (key === 'takeaway' || key === 'notes') takeaway = value;
      if (key === 'significance' || key === 'why') significance = value;
      if (key === 'status' && /progress/i.test(value)) status = 'In Progress';
      if (key === 'category' && /comic|manga|story/i.test(value)) category = 'comic-story';
      if (key === 'category' && /self|development|non[-\s]?fiction/i.test(value)) category = 'self-development';
    }
    const accent = i % 2 === 0 ? '#d6b36a' : '#c89b5c';
    return {
      title, author, slug: slugify(title), cover: title.slice(0, 4).toUpperCase(), gradient: `linear-gradient(160deg, #121217 0%, ${accent}33 45%, #0a0a0c 100%)`,
      takeaway: takeaway || 'Logged in the reading ledger.', status, accent, category, taught: takeaway || undefined, significance,
    };
  });
}

function BookCover({ book, alt }: { book: Book; alt: string }) {
  const candidates = useMemo(() => coverCandidates(book), [book]);
  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState(false);
  const src = candidates[index];
  useEffect(() => { setIndex(0); setFailed(false); }, [book.slug, book.image]);

  if (!src || failed) {
    return (
      <div className="relative flex aspect-[3/4.35] w-full items-center justify-center overflow-hidden p-4" style={{ background: book.gradient }}>
        <div className="absolute inset-0 opacity-45 mix-blend-soft-light" style={{ backgroundImage: 'radial-gradient(circle at 20% 15%, rgba(255,255,255,0.35), transparent 38%), linear-gradient(120deg, transparent 20%, rgba(255,255,255,0.12) 50%, transparent 80%)' }} />
        <div className="absolute inset-[10px] border" style={{ borderColor: 'rgba(255,255,255,0.16)' }} />
        <div className="relative z-10 px-3 text-center">
          <p className="font-display text-xl leading-tight tracking-wide" style={{ color: '#f3eee6' }}>{book.cover}</p>
          <p className="mt-3 font-telemetry text-[9px] uppercase tracking-[0.24em]" style={{ color: 'rgba(243,238,230,0.72)' }}>{book.author}</p>
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-4" style={{ background: 'linear-gradient(90deg, rgba(0,0,0,0.42), transparent)' }} />
      </div>
    );
  }

  return (
    <div className="relative aspect-[3/4.35] w-full overflow-hidden" style={{ background: '#0a0a0c' }}>
      <img src={src} alt={alt} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]" onError={() => { if (index < candidates.length - 1) setIndex((v) => v + 1); else setFailed(true); }} />
      <div className="pointer-events-none absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.10) 0%, transparent 28%, transparent 62%, rgba(0,0,0,0.34) 100%)' }} />
      <div className="pointer-events-none absolute inset-y-0 left-0 w-4" style={{ background: 'linear-gradient(90deg, rgba(0,0,0,0.35), transparent)' }} />
    </div>
  );
}

const MARQUEE_MS = 38000; // brisk drift (faster than before)

export default function Bookshelf() {
  const [active, setActive] = useState<Book | null>(null);
  const [filter, setFilter] = useState<'all' | BookCategory>('all');
  const { rows: sheetRows } = useSheetTab('Books_Library');

  const localBooks = useMemo(() => {
    const ledgerParsed = parseBooksLedger(getLedgerFallbackText());
    const ledgerBooks = ledgerToBooks(ledgerParsed);
    if (ledgerBooks.length) return ledgerBooks;
    const parsed = parseBooksText(getBooksFallbackText());
    return parsed.length ? parsed : [];
  }, []);

  const books = useMemo(() => {
    const fromSheet: Book[] = (sheetRows || []).map((r, i) => {
      const title = r.title || `Untitled ${i + 1}`;
      const category: BookCategory = /comic|manga|story/i.test(String(r.category || '')) ? 'comic-story' : 'self-development';
      const status: Book['status'] = /progress/i.test(String(r.status || '')) ? 'In Progress' : 'Completed';
      const accent = i % 2 === 0 ? '#d6b36a' : '#7dd3c7';
      return {
        title,
        author: r.author || 'Unknown',
        slug: slugify(title),
        cover: title.slice(0, 4).toUpperCase(),
        gradient: `linear-gradient(160deg, #121217 0%, ${accent}33 45%, #0a0a0c 100%)`,
        takeaway: r.takeaway || 'Logged in the reading ledger.',
        status,
        accent,
        image: r.coverUrl || undefined,
        category,
        taught: r.takeaway || undefined,
        significance: r.significance || undefined,
        readerUrl: r.readerUrl || undefined,
      };
    }).filter((b) => b.title);
    // Merge: sheet first (live), then local entries not present in sheet (by title)
    const seen = new Set(fromSheet.map((b) => b.title.toLowerCase().trim()));
    const merged = [...fromSheet, ...localBooks.filter((b) => !seen.has(b.title.toLowerCase().trim()))];
    return merged.length ? merged : localBooks;
  }, [sheetRows, localBooks]);

  const visibleBooks = useMemo(() => (filter === 'all' ? books : books.filter((b) => b.category === filter)), [books, filter]);
  const loop = useMemo(() => (visibleBooks.length ? [...visibleBooks, ...visibleBooks] : []), [visibleBooks]);

  // RAF marquee (GPU transform) with drag/wheel/hover pause
  const trackRef = useRef<HTMLDivElement | null>(null);
  const posRef = useRef(0);
  const draggingRef = useRef(false);
  const hoverRef = useRef(false);
  const movedRef = useRef(0);
  const lastXRef = useRef(0);
  const lastTRef = useRef<number | null>(null);

  const setX = (v: number) => {
    const el = trackRef.current; if (!el) return;
    const half = el.scrollWidth / 2;
    if (half > 0) {
      // wrap
      while (v <= -half) v += half;
      while (v > 0) v -= half;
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
      const el = trackRef.current;
      if (el && !draggingRef.current && !hoverRef.current) {
        const half = el.scrollWidth / 2;
        const speed = half > 0 ? half / MARQUEE_MS : 0.03; // px/ms
        setX(posRef.current - speed * dt);
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [visibleBooks.length, filter]);

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    draggingRef.current = true; movedRef.current = 0; lastXRef.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    movedRef.current += Math.abs(dx);
    setX(posRef.current + dx);
  };
  const onPointerUp = () => { draggingRef.current = false; };

  const onWheel: React.WheelEventHandler<HTMLDivElement> = (e) => {
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (delta === 0) return;
    setX(posRef.current - delta);
  };

  const openBook = (book: Book) => {
    if (movedRef.current > 8) return; // suppress click after drag
    setActive(book);
  };

  return (
    <section id="books" className="max-w-7xl mx-auto px-6 py-28 scroll-mt-28 overflow-x-clip">
      <p className="font-telemetry text-xs uppercase tracking-[0.35em] mb-3" style={{ color: 'var(--accent)' }}>05 — Reading Ledger</p>
      <div className="flex items-end justify-between gap-8 mb-4">
        <h2 className="font-display text-5xl md:text-6xl leading-tight">The Bookshelf.</h2>
        <p className="hidden max-w-sm text-sm leading-relaxed md:block" style={{ color: 'var(--muted)' }}>
          Auto-synced from the local reading ledger and Google Sheets. Tap a book to read details or open the reader.
        </p>
      </div>

      <div className="mb-8 flex flex-wrap items-center gap-3">
        {(['all', 'self-development', 'comic-story'] as const).map((k) => (
          <button key={k} type="button" onClick={() => setFilter(k)} className="rounded-full border px-4 py-2 font-telemetry text-[10px] uppercase tracking-[0.18em] transition-colors" style={{ borderColor: filter === k ? 'var(--accent)' : 'var(--border)', color: filter === k ? 'var(--text)' : 'var(--muted)', background: filter === k ? 'var(--bg-elev)' : 'transparent' }}>
            {k === 'all' ? 'All' : k === 'self-development' ? 'Self-Development' : 'Comics & Storytelling'}
          </button>
        ))}
        <span className="ml-auto font-telemetry text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--muted)' }}>{visibleBooks.length} books · drifting</span>
      </div>

      <div className="relative overflow-hidden" onMouseEnter={() => { hoverRef.current = true; }} onMouseLeave={() => { hoverRef.current = false; draggingRef.current = false; }} onWheel={onWheel}>
        <div ref={trackRef} className="flex w-max gap-7 pr-7" style={{ willChange: 'transform', touchAction: 'pan-y' }} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp}>
          {loop.map((book, i) => {
            const seq = (i % visibleBooks.length) + 1;
            return (
              <motion.button key={`${book.slug}-${i}`} type="button" className="group w-[220px] shrink-0 text-left sm:w-[240px] md:w-[260px]" onClick={() => openBook(book)} whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 220, damping: 22 }}>
                <div className="relative border p-3 transition-[transform,box-shadow,border-color] duration-500 group-hover:-translate-y-1" style={{ borderColor: 'var(--border)', background: 'linear-gradient(180deg, color-mix(in srgb, var(--bg-elev) 88%, transparent), var(--bg))', boxShadow: '0 20px 48px -34px rgba(0,0,0,0.65)' }}>
                  <div className="pointer-events-none absolute -top-2 left-7 h-4 w-14 border-x border-t" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }} aria-hidden />
                  <div className="relative mb-4 overflow-hidden" style={{ perspective: '900px' }}>
                    <div className="origin-left transition-transform duration-500 ease-out group-hover:[transform:rotateY(-16deg)_rotateX(2deg)_translateZ(0)]" style={{ transformStyle: 'preserve-3d', boxShadow: '0 18px 35px -20px rgba(0,0,0,0.85)' }}>
                      <BookCover book={book} alt={`${book.title} by ${book.author} cover`} />
                      <div className="pointer-events-none absolute inset-y-0 left-0 w-[10%]" style={{ background: 'linear-gradient(90deg, rgba(255,255,255,0.28), rgba(0,0,0,0.18) 45%, transparent)', mixBlendMode: 'soft-light' }} />
                    </div>
                    <div className="pointer-events-none absolute right-3 top-3 border px-2 py-1 font-telemetry text-[8px] uppercase tracking-[0.18em]" style={{ borderColor: 'color-mix(in srgb, var(--accent) 40%, var(--border))', background: 'rgba(10,10,10,0.58)', color: 'var(--accent)' }}>
                      {seq < 10 ? `0${seq}` : seq}
                    </div>
                  </div>

                  <p className="font-telemetry text-[9px] uppercase tracking-[0.22em]" style={{ color: 'var(--accent)' }}>
                    {book.category === 'comic-story' ? 'Comic / Storytelling' : 'Self-Development'}
                  </p>
                  <h3 className="mt-2 font-display text-[1.7rem] leading-[0.95] tracking-tight" style={{ color: 'var(--text)' }}>{book.title}</h3>
                  <p className="mt-2 font-telemetry text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--muted)' }}>{book.author}</p>
                  <p className="mt-4 line-clamp-3 text-[12px] leading-relaxed" style={{ color: 'var(--muted)' }}>{book.takeaway}</p>
                  <div className="mt-4 flex items-center justify-between gap-3 border-t pt-3" style={{ borderColor: 'var(--border)' }}>
                    <span className="font-telemetry text-[9px] uppercase tracking-[0.18em]" style={{ color: 'var(--muted)' }}>{book.status}</span>
                    <span className="font-telemetry text-[9px] uppercase tracking-[0.18em]" style={{ color: 'var(--accent)' }}>{book.readerUrl ? 'Read / Open' : 'View details'}</span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10" style={{ background: 'linear-gradient(90deg, var(--bg), transparent)' }} />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10" style={{ background: 'linear-gradient(270deg, var(--bg), transparent)' }} />
      </div>

      <Modal open={!!active} onClose={() => setActive(null)} title={active?.title ?? 'Book'} wide>
        {active && (
          <div className="grid gap-8 md:grid-cols-[280px_minmax(0,1fr)] md:items-start">
            <div className="mx-auto w-full max-w-[300px] border p-3 md:mx-0" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
              <div className="overflow-hidden" style={{ boxShadow: '0 20px 40px -24px rgba(0,0,0,0.85)' }}>
                <BookCover book={active} alt={`${active.title} by ${active.author} cover`} />
              </div>
            </div>
            <div>
              <p className="font-telemetry text-[10px] uppercase tracking-[0.28em]" style={{ color: 'var(--accent)' }}>
                {active.category === 'comic-story' ? 'Comic / Manga / Storytelling' : 'Self-Development'}
              </p>
              <h3 className="mt-3 font-display text-4xl leading-[0.95] md:text-5xl" style={{ color: 'var(--text)' }}>{active.title}</h3>
              <p className="mt-3 font-telemetry text-[11px] uppercase tracking-[0.2em]" style={{ color: 'var(--muted)' }}>{active.author} · {active.status}</p>
              <div className="mt-8 space-y-6">
                <div>
                  <p className="mb-2 font-telemetry text-[9px] uppercase tracking-[0.22em]" style={{ color: 'var(--accent)' }}>What it taught</p>
                  <p className="text-base leading-relaxed" style={{ color: 'var(--text)' }}>{active.taught || active.takeaway}</p>
                </div>
                <div>
                  <p className="mb-2 font-telemetry text-[9px] uppercase tracking-[0.22em]" style={{ color: 'var(--accent)' }}>Why it mattered</p>
                  <p className="text-base leading-relaxed" style={{ color: 'var(--muted)' }}>{active.significance || 'A reference point that shaped taste, systems, and execution.'}</p>
                </div>
                {active.readerUrl ? (
                  <div className="border-t pt-5" style={{ borderColor: 'var(--border)' }}>
                    <a href={active.readerUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border px-5 py-3 font-telemetry text-[10px] uppercase tracking-[0.2em]" style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}>
                      Open Reader / PDF
                    </a>
                    <div className="mt-4 overflow-hidden border" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
                      <iframe title={`${active.title} reader`} src={active.readerUrl} className="h-[50vh] w-full" loading="lazy" />
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
