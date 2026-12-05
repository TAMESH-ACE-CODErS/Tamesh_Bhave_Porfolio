import { CONTACT, SOCIALS } from '../../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <p className="font-display text-3xl" style={{ color: 'var(--accent)' }}>
          “The best way to predict the future is to architect it.”
        </p>
        <p className="mt-6 text-xs uppercase tracking-[0.25em]" style={{ color: 'var(--muted)' }}>
          Designed & built by Tamesh Bhave
        </p>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs" style={{ color: 'var(--muted)' }}>
          {SOCIALS.slice(0, 5).map((s) => (
            <a key={s.id} href={s.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--muted)' }}>
              {s.name}
            </a>
          ))}
          <a href={`mailto:${CONTACT.email}`} style={{ color: 'var(--muted)' }}>
            {CONTACT.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
