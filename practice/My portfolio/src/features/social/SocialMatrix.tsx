import { type Social } from '../../data/portfolioData';
import { SOCIALS } from '../../data/readmeSocials';
import { SocialMark } from '../../components/ui/SocialMark';
import ArrowUpRight from '../../components/ui/ArrowUpRight';

const GROUPS: Array<{ label: string; filter: Social['category'] }> = [
  { label: 'Developer', filter: 'Developer' },
  { label: 'Learning', filter: 'Learning' },
  { label: 'Social', filter: 'Social' },
];

function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

function SocialRow({ social }: { social: Social }) {
  return (
    <a
      href={social.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${social.name} — ${social.handle} — ${hostOf(social.url)}`}
      className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 border-t py-4 transition-colors last:border-b hover:bg-[var(--surface)] sm:gap-5 sm:px-3"
      style={{ borderColor: 'var(--border)' }}
    >
      <span className="grid h-11 w-11 place-items-center border transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110" style={{ borderColor: 'var(--border)', background: 'var(--badge-bg)' }}>
        <SocialMark id={social.id} size={20} />
      </span>
      <span className="min-w-0">
        <span className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
          <span className="font-display text-xl leading-none transition-colors duration-300 group-hover:text-[var(--accent)]" style={{ color: 'var(--text)' }}>{social.name}</span>
          <span className="font-telemetry text-[9px] uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>{social.category}</span>
        </span>
        <span className="mt-1 block truncate text-xs" style={{ color: 'var(--muted)' }}>
          {social.handle} · {hostOf(social.url)}
        </span>
        <span className="mt-1 hidden text-xs sm:block" style={{ color: 'var(--muted)' }}>{social.preview}</span>
      </span>
      <span className="font-telemetry text-sm transition-transform group-hover:translate-x-0.5" style={{ color: 'var(--accent)' }} aria-hidden><ArrowUpRight size={14} /></span>
    </a>
  );
}

export default function SocialMatrix() {
  return (
    <section id="social" className="mx-auto max-w-7xl scroll-mt-28 px-6 py-28">
      <p className="mb-3 font-telemetry text-xs uppercase tracking-[0.35em]" style={{ color: 'var(--accent)' }}>
        04 — Index of Platforms
      </p>
      <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-display text-5xl">Connections</h2>
        <p className="max-w-sm text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
          Every entry names its platform outright — icon, platform, handle, and destination — before you click.
        </p>
      </div>

      {GROUPS.map((group) => {
        const items = SOCIALS.filter((s) => s.category === group.filter);
        if (items.length === 0) return null;
        return (
          <div key={group.label} className="mb-10 last:mb-0">
            <p className="mb-2 font-telemetry text-[10px] uppercase tracking-[0.3em]" style={{ color: 'var(--muted)' }}>
              {group.label} — {items.length}
            </p>
            <div>
              {items.map((social) => (
                <SocialRow key={social.id} social={social} />
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}
