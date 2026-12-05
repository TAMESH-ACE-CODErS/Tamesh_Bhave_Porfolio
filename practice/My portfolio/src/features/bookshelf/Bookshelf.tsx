import { BOOKS } from '../../data/portfolioData';

export default function Bookshelf() {
  return (
    <section id="mindset" className="max-w-7xl mx-auto px-6 py-28 scroll-mt-24">
      <p className="text-xs uppercase tracking-[0.35em] mb-3" style={{ color: 'var(--accent)' }}>
        03 — The Architect’s Mindset & Bookshelf
      </p>
      <h2 className="font-display text-5xl mb-14">Reading Ledger</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {BOOKS.map((b) => (
          <div key={b.title} className="rounded-3xl border p-6" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
            <div className="h-40 rounded-2xl border flex items-center justify-center font-display text-4xl" style={{ background: b.gradient, borderColor: 'var(--border)' }}>
              {b.cover}
            </div>
            <h3 className="mt-4 font-display text-2xl" style={{ color: 'var(--accent)' }}>{b.title}</h3>
            <p className="text-xs" style={{ color: 'var(--muted)' }}>by {b.author}</p>
            <p className="mt-3 text-sm" style={{ color: 'var(--text)' }}>{b.takeaway}</p>
            <span
              className="mt-4 inline-block px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.2em]"
              style={{
                background: b.status === 'Completed' ? 'var(--accent-soft)' : 'transparent',
                color: 'var(--accent)',
                border: '1px solid var(--accent)',
              }}
            >
              {b.status}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
