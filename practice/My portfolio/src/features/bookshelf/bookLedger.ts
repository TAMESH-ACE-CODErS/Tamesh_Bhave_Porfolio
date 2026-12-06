import type { Book, BookCategory } from '../../data/portfolioData';

export interface LedgerBook {
  category: BookCategory;
  title: string;
  author: string;
  taught: string;
  significance: string;
}

const LINE_RE = /^([12])\.(\d+)\s*>\s*(.*)$/;

const TAUGHT: Record<string, string> = {
  'Deep Work': 'Focused blocks beat fragmented effort for deep engineering.',
  'Atomic Habits': 'Small repeatable systems compound into identity-level change.',
  'The Design of Everyday Things': 'Clarity of affordance is the core of good product design.',
  'Meditations': 'Practiced stoicism for resilience under delivery pressure.',
  'The Alchemist': 'Personal legend work — listening before building.',
};

const SIGNIFICANCE: Record<string, string> = {
  'Deep Work': 'Protected deep work became the engine behind the delivery bar.',
  'Atomic Habits': 'Identity-level habits shifted how Tamesh trains craft.',
  'The Design of Everyday Things': 'Affordance thinking raised craft bar for client builds.',
  'Meditations': 'Stoic practice held focus together during high-velocity delivery.',
  'The Alchemist': 'Personal legend framing kept the work meaningful.',
};

const DEFAULT_TAUGHT = 'A disciplined read that sharpened a real engineering or craft habit.';
const DEFAULT_SIG = 'Personal significance tracked through the reading ledger.';

export function parseBooksLedger(text: string): LedgerBook[] {
  const entries: LedgerBook[] = [];
  const lines = text.split(/\r?\n/);
  for (let i = 0; i < lines.length; i += 1) {
    const raw = lines[i] ?? '';
    const line = raw.trim();
    const m = line.match(LINE_RE);
    if (!m) continue;
    const category: BookCategory = m[1] === '1' ? 'self-development' : 'comic-story';
    const body = (m[3] ?? '').trim();
    if (!body) continue;

    // Support "Title - Author" and "Title : Author"; also capture "Book by ..." on next line.
    const split = body.split(/\s[-–:]\s|\s+by\s+/i);
    const title = (split[0] ?? body).trim();
    let author = split.slice(1).join(' - ').replace(/^Book by\s+/i, '').trim();

    if (!author) {
      const next = (lines[i + 1] ?? '').trim();
      if (next && !LINE_RE.test(next) && /^book by\s+/i.test(next)) {
        author = next.replace(/^book by\s+/i, '').trim();
        i += 1;
      } else if (next && !LINE_RE.test(next) && !/^\d/.test(next) && next.length < 90 && /[A-Za-z]/.test(next)) {
        // e.g. "Book by Tom Venuto" (no prefix match due case) handled above; otherwise ignore.
      }
    }

    if (!title) continue;

    entries.push({
      category,
      title,
      author,
      taught: TAUGHT[title] ?? DEFAULT_TAUGHT,
      significance: SIGNIFICANCE[title] ?? DEFAULT_SIG,
    });
  }
  return entries;
}

export function ledgerToBooks(entries: LedgerBook[]): Book[] {
  return entries.map((entry) => {
    const slug = entry.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    const accent = entry.category === 'comic-story' ? '#0d9488' : '#0f766e';
    return {
      id: `ledger-${slug}`,
      title: entry.title,
      author: entry.author,
      slug,
      cover: (entry.title.trim()[0] ?? 'B').toUpperCase(),
      gradient:
        entry.category === 'comic-story'
          ? 'linear-gradient(160deg,#0f766e 0%,#2dd4bf 55%,#0b2523 100%)'
          : 'linear-gradient(160deg,#0b2523 0%,#115e59 55%,#0f766e 100%)',
      takeaway: entry.taught,
      status: 'Completed' as const,
      accent,
      category: entry.category,
      taught: entry.taught,
      significance: entry.significance,
    };
  });
}
