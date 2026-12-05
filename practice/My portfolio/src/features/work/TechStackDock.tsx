import { useState } from 'react';
import { TECH_STACK, type TechItem } from '../../data/techStack';
import { TechMark } from '../../components/tech/TechMark';

const ROW = [...TECH_STACK, ...TECH_STACK];

export default function TechStackDock() {
  const [active, setActive] = useState<TechItem | null>(null);

  return (
    <div className="relative border-y py-8" style={{ borderColor: 'var(--border)' }}>
      <div className="overflow-hidden">
        <div className="animate-marquee flex w-max gap-14 items-center py-2" onMouseLeave={() => setActive(null)}>
          {ROW.map((t, i) => (
            <a
              key={`${t.id}-${i}`}
              href={t.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 shrink-0"
              onMouseEnter={() => setActive(t)}
              onFocus={() => setActive(t)}
              onClick={(e) => {
                // first tap shows tooltip on touch devices
                if (window.matchMedia('(hover: none)').matches && active?.id !== t.id) {
                  e.preventDefault();
                  setActive(t);
                }
              }}
            >
              <TechMark id={t.id} />
              <span className="font-display text-lg whitespace-nowrap" style={{ color: 'var(--text)' }}>
                {t.label}
              </span>
            </a>
          ))}
        </div>
      </div>

      <div className="min-h-[88px] mt-4 px-6">
        {active ? (
          <div
            className="max-w-3xl mx-auto rounded-2xl border p-4 flex flex-col sm:flex-row sm:items-start gap-3"
            style={{ background: 'var(--card)', borderColor: 'var(--border)' }}
          >
            <div className="shrink-0 mt-0.5">
              <TechMark id={active.id} />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold" style={{ color: 'var(--text)' }}>
                {active.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>
                {active.blurb}
              </p>
              <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--accent)' }}>
                How Tamesh uses it: {active.builtWith}
              </p>
              <a
                href={active.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-[11px] uppercase tracking-[0.18em] underline underline-offset-4"
                style={{ color: 'var(--text)' }}
              >
                Open official docs / download
              </a>
            </div>
          </div>
        ) : (
          <p className="text-center text-[11px] uppercase tracking-[0.2em]" style={{ color: 'var(--muted)' }}>
            Hover or tap a technology to see what it is, how Tamesh builds with it, and its official docs.
          </p>
        )}
      </div>
    </div>
  );
}
