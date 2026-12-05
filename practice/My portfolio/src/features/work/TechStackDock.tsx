import { TECH_STACK, type TechItem } from '../../data/techStack';
import { TechMark } from '../../components/tech/TechMark';

const ROW = [...TECH_STACK, ...TECH_STACK];

function Tooltip({ tech }: { tech: TechItem }) {
  return (
    <div
      className="pointer-events-none absolute left-1/2 top-full mt-3 -translate-x-1/2 w-56 rounded-xl border p-3 text-left opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      style={{ background: 'var(--card)', borderColor: 'var(--border)' }}
    >
      <p className="text-xs font-semibold" style={{ color: 'var(--text)' }}>
        {tech.label}
      </p>
      <p className="mt-1 text-[11px] leading-relaxed" style={{ color: 'var(--muted)' }}>
        {tech.blurb}
      </p>
      <p className="mt-1 text-[11px] leading-relaxed" style={{ color: 'var(--muted)' }}>
        Built with: {tech.builtWith}
      </p>
    </div>
  );
}

export default function TechStackDock() {
  return (
    <div className="relative overflow-hidden border-y py-6" style={{ borderColor: 'var(--border)' }}>
      <div className="animate-marquee flex w-max gap-14">
        {ROW.map((t, i) => (
          <a
            key={`${t.id}-${i}`}
            href={t.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center gap-3.5 shrink-0"
          >
            <TechMark id={t.id} />
            <span className="font-display text-lg whitespace-nowrap" style={{ color: 'var(--text)' }}>
              {t.label}
            </span>
            <Tooltip tech={t} />
          </a>
        ))}
      </div>
    </div>
  );
}
