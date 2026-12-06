import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { type Book, type BookCategory } from '../../data/portfolioData';
import { coverCandidates } from './bookCovers';
import { parseBooksLedger, ledgerToBooks } from './bookLedger';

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

function BookCover({ book }: { book: Book }) {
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
    <div className="relative mx-auto w-full max-w-[200px] [perspective:1400px]">
      <motion.div
        className="relative aspect-[2/3] w-full overflow-hidden rounded-[5px] rounded-r-2xl border shadow-[0_18px_40px_-18px_rgba(0,0,0,0.65)]"
        style={{
          background: book.gradient,
          borderColor: 'var(--border)',
          transformStyle: 'preserve-3d',
        }}
        whileHover={{ rotateY: -9, rotateX: 2, x: 2 }}
        transition={{ type: 'spring', stiffness: 220, damping: 24 }}
      >
        {src && (
          <img
            key={src}
            src={src}
            alt={`${book.title} — cover`}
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
            <div className="flex items-start justify-between gap-2 pr-16">
              <span className="font-telemetry text-[7px] uppercase tracking-[0.28em] text-white/60">
                Dark Apex Library
              </span>
            </div>

            <div>
              <span
                className="inline-grid h-11 w-11 place-items-center rounded-full border font-editorial text-sm text-white/90"
                style={{ borderColor: `${book.accent}aa`, background: 'rgba(0,0,0,0.28)' }}
              >
                {book.cover}
              </span>
              <h4
                className="mt-4 font-editorial text-[clamp(1.05rem,2.2vw,1.5rem)] leading-[1.02] text-white"
                style={{ textShadow: '0 2px 18px rgba(0,0,0,0.45)' }}
              >
                {book.title}
              </h4>
              <p className="mt-2 font-telemetry text-[7px] uppercase tracking-[0.24em] text-white/75">
                {book.author}
              </p>
              <span className="mt-3 block h-[2px] w-10" style={{ background: book.accent }} />
            </div>

            <span className="font-telemetry text-[7px] uppercase tracking-[0.26em] text-white/55">
              DARK APEX • 2026
            </span>
          </div>
        )}

        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(0,0,0,0.28) 0%, transparent 30%, transparent 52%, rgba(0,0,0,0.62) 100%)',
          }}
        />

        <div
          aria-hidden
          className="absolute inset-y-0 left-0 w-3"
          style={{
            background: `linear-gradient(90deg, rgba(0,0,0,0.6) 0%, ${book.accent}66 55%, rgba(255,255,255,0.16) 100%)`,
          }}
        />
        <div aria-hidden className="absolute inset-y-0 left-3 w-px bg-white/20" />

        <div
          aria-hidden
          className="pointer-events-none absolute inset-3 left-6 rounded-[2px] border"
          style={{ borderColor: `${book.accent}66` }}
        />

        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.10] mix-blend-overlay"
          style={{
            backgroundImage:
              'repeating-linear-gradient(115deg, rgba(255,255,255,0.5) 0 1px, transparent 1px 3px)',
          }}
        />

        <span
          className="absolute right-3 top-3 z-20 inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-telemetry text-[7px] uppercase tracking-[0.18em] backdrop-blur-sm"
          style={{
            borderColor: book.status === 'Completed' ? `${book.accent}cc` : 'rgba(255,255,255,0.28)',
            background: 'rgba(0,0,0,0.34)',
            color: 'rgba(255,255,255,0.88)',
          }}
        >
          <span aria-hidden>{book.status === 'Completed' ? '●' : '◌'}</span>
          {book.status === 'Completed' ? 'Read' : 'Reading'}
        </span>
      </motion.div>
    </div>
  );
}

export default function Bookshelf() {
  const ledgerBooks = useMemo(() => {
    const parsed = ledgerToBooks(parseBooksLedger(booksRaw));
    return parsed;
  }, []);

  return (
    <section id="mindset" className="mx-auto max-w-7xl scroll-mt-28 px-6 py-28">
      <div className="mb-14 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-3 font-telemetry text-xs uppercase tracking-[0.35em]" style={{ color: 'var(--accent)' }}>
            03 — The Architect’s Mindset & Bookshelf
          </p>
          <h2 className="font-display text-5xl">Reading Ledger</h2>
        </div>
        <p className="max-w-sm font-telemetry text-[10px] uppercase leading-relaxed tracking-[0.2em]" style={{ color: 'var(--muted)' }}>
          Drop a real cover into <span style={{ color: 'var(--text)' }}>src/images/books/&lt;slug&gt;.jpg</span> — the typographic edition steps aside automatically.
        </p>
      </div>

      {ledgerBooks.length === 0 ? (
        <p className="text-sm" style={{ color: 'var(--muted)' }}>Reading ledger will appear here once a books file is added to <code>readme folder/</code>.</p>
      ) : null}

      {(['self-development', 'comic-story'] as BookCategory[]).map((category) => {
        const books = ledgerBooks.filter((b) => b.category === category);
        const label = category === 'self-development' ? 'Self-Development / Self-Guide / Learning' : 'Comic / Story Book / Just for Fun';
        return (
          <div key={category} className="mb-16 last:mb-0">
            <div className="mb-8 flex items-baseline justify-between gap-4 border-t pt-6" style={{ borderColor: 'var(--border)' }}>
              <h3 className="font-display text-3xl" style={{ color: 'var(--accent)' }}>{label}</h3>
              <p className="font-telemetry text-[9px] uppercase tracking-[0.2em]" style={{ color: 'var(--muted)' }}>{books.length} entr{books.length === 1 ? 'y' : 'ies'}</p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {books.map((book, i) => (
                <motion.article
                  key={book.slug}
                  className="border-t py-5"
                  style={{ borderColor: 'var(--border)' }}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.45, delay: i * 0.05 }}
                >
                  <BookCover book={book} />

                  <div className="mt-5 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-display text-2xl leading-tight" style={{ color: 'var(--accent)' }}>
                        {book.title}
                      </h3>
                      <p className="mt-0.5 font-telemetry text-[10px] uppercase tracking-[0.18em]" style={{ color: 'var(--muted)' }}>
                        {book.author}
                      </p>
                    </div>
                    <span
                      className="shrink-0 rounded-full border px-2.5 py-1 font-telemetry text-[9px] uppercase tracking-[0.16em]"
                      style={{
                        background: book.status === 'Completed' ? 'var(--accent-soft)' : 'transparent',
                        color: book.status === 'Completed' ? 'var(--accent)' : 'var(--muted)',
                        borderColor: book.status === 'Completed' ? 'var(--accent)' : 'var(--border)',
                      }}
                    >
                      {book.status}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text)' }}>
                    {book.taught}
                  </p>

                  {book.significance ? (
                    <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                      {book.significance}
                    </p>
                  ) : null}

                  <div
                    className="mt-4 flex items-center justify-between border-t pt-3 font-telemetry text-[9px] uppercase tracking-[0.2em]"
                    style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
                  >
                    <span>Takeaway</span>
                    <span>Ledger {String(i + 1).padStart(2, '0')} / {String(books.length).padStart(2, '0')}</span>
                  </div>

                  <a
                    href="#contact"
                    className="mt-4 inline-block font-telemetry text-[10px] uppercase tracking-[0.2em] transition-colors hover:text-[var(--accent)]"
                    style={{ color: 'var(--accent)' }}
                  >
                    Recommend a book · discuss takeaways ↓
                  </a>
                </motion.article>
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}


