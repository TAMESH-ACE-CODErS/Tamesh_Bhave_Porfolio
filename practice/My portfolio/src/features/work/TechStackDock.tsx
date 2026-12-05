import { TECH_GROUPS } from '../../data/portfolioData';

export default function TechStackDock() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {TECH_GROUPS.map((g) => (
        <div
          key={g.group}
          className="rounded-3xl border p-6"
          style={{ background: 'var(--card)', borderColor: 'var(--border)' }}
        >
          <h3 className="font-display text-2xl mb-4" style={{ color: 'var(--accent)' }}>
            {g.group}
          </h3>
          <div className="flex flex-wrap gap-2">
            {g.items.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-full border text-xs transition-transform hover:scale-105"
                style={{ borderColor: 'var(--border)', color: 'var(--text)' }}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
