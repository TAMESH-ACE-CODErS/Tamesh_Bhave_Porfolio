import { useState } from 'react';
import { TECH_STACK, type TechItem } from '../../data/techStack';
import { TechMark } from '../../components/tech/TechMark';

const LOOP = [...TECH_STACK];

export default function TechStackDock() {
  const [active, setActive] = useState<TechItem>(TECH_STACK[0]);

  const isTouch = () =>
    typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches;

  return (
    <div className="relative border-y py-8" style={{ borderColor: 'var(--border)' }}>
      <div className="mb-4 flex items-center justify-between gap-4 px-6">
        <p className="font-telemetry text-[9px] uppercase tracking-[0.28em]" style={{ color: 'var(--muted)' }}>
          Live stack · {TECH_STACK.length} tools
        </p>
        <p className="font-telemetry text-[9px] uppercase tracking-[0.24em]" style={{ color: 'var(--accent)' }}>
          Hover / tap → full card
        </p>
      </div>

      <div className="overflow-hidden">
        <div className="animate-marquee flex w-max items-center gap-12 py-3 hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]">
          {[...LOOP, ...LOOP].map((t, i) => {
            const selected = active.id === t.id;
            const duplicate = i >= LOOP.length;
            return (
              <a
                key={`${t.id}-${i}`}
                href={t.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-hidden={duplicate || undefined}
                tabIndex={duplicate ? -1 : undefined}
                aria-label={`${t.label} — show details`}
                className="group flex shrink-0 items-center gap-3.5 outline-none"
                onMouseEnter={() => setActive(t)}
                onFocus={() => setActive(t)}
                onClick={(e) => {
                  if (isTouch() && active.id !== t.id) {
                    e.preventDefault();
                    setActive(t);
                  }
                }}
              >
                <span
                  className="relative grid h-11 w-11 place-items-center rounded-2xl border transition-colors"
                  style={{
                    borderColor: selected ? t.color : 'var(--border)',
                    background: 'linear-gradient(145deg, #15151f 0%, #08080d 100%)',
                    boxShadow: selected ? `0 0 18px ${t.color}44` : 'none',
                  }}
                >
                  <span
                    aria-hidden
                    className="animate-tech-pulse absolute inset-1 rounded-full"
                    style={{ background: `${t.color}22`, animationDelay: `${(i % LOOP.length) * 0.22}s` }}
                  />
                  <span
                    className="animate-tech-float relative grid place-items-center"
                    style={{ animationDelay: `${(i % LOOP.length) * 0.18}s` }}
                  >
                    <TechMark id={t.id} size={26} />
                  </span>
                </span>
                <span className="font-display text-lg whitespace-nowrap" style={{ color: 'var(--text)' }}>
                  {t.label}
                </span>
              </a>
            );
          })}
        </div>
      </div>

      <div className="mt-5 min-h-[132px] px-6" aria-live="polite">
        <div
          className="relative mx-auto flex max-w-3xl gap-4 rounded-2xl border p-4"
          style={{ background: 'var(--card)', borderColor: 'var(--border)' }}
        >
          <button
            type="button"
            onClick={() => setActive(TECH_STACK[0])}
            className="absolute right-3 top-3 font-telemetry text-[9px] uppercase tracking-[0.18em]"
            style={{ color: 'var(--muted)' }}
            aria-label="Reset technology details"
          >
            Reset
          </button>

          <div className="shrink-0">
            <span
              className="grid h-12 w-12 place-items-center rounded-2xl border"
              style={{
                borderColor: active.color,
                background: 'linear-gradient(145deg, #15151f 0%, #08080d 100%)',
                boxShadow: `0 0 18px ${active.color}33`,
              }}
            >
              <TechMark id={active.id} size={28} />
            </span>
          </div>

          <div className="min-w-0 pr-12">
            <div className="flex flex-wrap items-baseline gap-2">
              <p className="font-display text-lg" style={{ color: 'var(--text)' }}>
                {active.label}
              </p>
              <span className="font-telemetry text-[9px] uppercase tracking-[0.22em]" style={{ color: active.color }}>
                ● brand
              </span>
            </div>
            <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>
              {active.blurb}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--accent)' }}>
              How Tamesh uses it: {active.builtWith}
            </p>
            <a
              href={active.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block font-telemetry text-[10px] uppercase tracking-[0.18em] underline underline-offset-4"
              style={{ color: 'var(--text)' }}
            >
              Open official docs / download ↗
            </a>
          </div>
        </div>
      </div>

      <p className="mt-3 text-center font-telemetry text-[9px] uppercase tracking-[0.2em]" style={{ color: 'var(--muted)' }}>
        The marquee never stops; the card stays visible until you pick another tool.
      </p>
    </div>
  );
}
