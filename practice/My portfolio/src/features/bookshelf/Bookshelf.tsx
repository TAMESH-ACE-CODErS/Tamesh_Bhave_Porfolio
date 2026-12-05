import { BOOKS } from '../../data/portfolioData';

function BookCover({ title, author, cover, gradient, accent, image }: { title: string; author: string; cover: string; gradient: string; accent: string; image?: string }) {
  return (
    <div className="relative h-56 rounded-2xl border overflow-hidden" style={{ background: gradient, borderColor: 'var(--border)' }}>
      {image ? (
        <img src={image} alt={`${title} cover`} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
      ) : (
        <>
          <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'linear-gradient(135deg, rgba(255,255,255,0.25) 0%, transparent 45%, rgba(0,0,0,0.25) 100%)' }} />
          <div className="absolute left-4 top-4 bottom-4 w-[3px] rounded-full" style={{ background: accent, opacity: 0.9 }} />
          <div className="absolute right-4 top-4 h-14 w-14 rounded-full border flex items-center justify-center font-display text-sm" style={{ borderColor: 'rgba(255,255,255,0.35)', color: 'rgba(255,255,255,0.9)', background: 'rgba(0,0,0,0.12)' }}>
            {cover}
          </div>
          <div className="absolute inset-0 flex flex-col justify-end p-5 pl-10">
            <p className="font-display text-2xl leading-tight" style={{ color: '#f8fafc', textShadow: '0 2px 18px rgba(0,0,0,0.35)' }}>
              {title}
            </p>
            <p className="mt-2 text-[10px] uppercase tracking-[0.25em]" style={{ color: 'rgba(248,250,252,0.82)' }}>
              {author}
            </p>
          </div>
        </>
      )}
    </div>
  );
}

export default function Bookshelf() {
  return (
    <section id="mindset" className="max-w-7xl mx-auto px-6 py-28 scroll-mt-24">
      <p className="text-xs uppercase tracking-[0.35em] mb-3" style={{ color: 'var(--accent)' }}>
        03 — The Architect’s Mindset & Bookshelf
      </p>
      <h2 className="font-display text-5xl mb-14">Reading Ledger</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {BOOKS.map((b) => (
          <article key={b.title} className="rounded-3xl border p-5" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
            <BookCover title={b.title} author={b.author} cover={b.cover} gradient={b.gradient} accent={b.accent} image={b.image} />
            <h3 className="mt-5 font-display text-2xl" style={{ color: 'var(--accent)' }}>{b.title}</h3>
            <p className="text-xs" style={{ color: 'var(--muted)' }}>by {b.author}</p>
            <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text)' }}>{b.takeaway}</p>
            <span
              className="mt-4 inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.2em] border"
              style={{
                background: b.status === 'Completed' ? 'var(--accent-soft)' : 'transparent',
                color: b.status === 'Completed' ? 'var(--accent)' : 'var(--muted)',
                borderColor: b.status === 'Completed' ? 'var(--accent)' : 'var(--border)',
              }}
            >
              <span aria-hidden="true">{b.status === 'Completed' ? '●' : '◐'}</span>
              {b.status}
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}
