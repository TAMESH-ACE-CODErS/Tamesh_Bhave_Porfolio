import type { Social } from '../../data/portfolioData';
import { SOCIALS } from '../../data/readmeSocials';
import { SocialMark } from '../../components/ui/SocialMark';
import ArrowUpRight from '../../components/ui/ArrowUpRight';

type Tier = 'core' | 'compact' | 'pill';

interface Funnel {
  n: string;
  label: string;
  tier: Tier;
  ids: string[];
}

/**
 * Priority funnel: highest-signal platforms first, archives last.
 * Platform ids not listed here are appended to FUNNEL 03 so nothing disappears.
 */
const FUNNELS: Funnel[] = [
  {
    n: '01',
    label: 'Core Executive & Engineering',
    tier: 'core',
    ids: ['github', 'linkedin', 'peerlist', 'youtube'],
  },
  {
    n: '02',
    label: 'Technical Writing, Launches & Algorithmic Proof',
    tier: 'compact',
    ids: ['producthunt', 'hashnode', 'substack', 'leetcode', 'devto'],
  },
  {
    n: '03',
    label: 'Competitive Archives & Social Presence',
    tier: 'pill',
    ids: ['stackoverflow', 'hackerrank', 'codechef', 'geeksforgeeks', 'instagram'],
  },
];

function buildFunnels(): Array<Funnel & { items: Social[] }> {
  const byId = new Map(SOCIALS.map((s) => [s.id, s]));
  const claimed = new Set(FUNNELS.flatMap((f) => f.ids));
  const leftovers = SOCIALS.filter((s) => !claimed.has(s.id));
  return FUNNELS.map((f, i) => {
    const items = f.ids.map((id) => byId.get(id)).filter((s): s is Social => Boolean(s));
    return { ...f, items: i === FUNNELS.length - 1 ? [...items, ...leftovers] : items };
  }).filter((f) => f.items.length > 0);
}

const GOLD = 'rgba(212, 175, 55, 0.4)';

function TierHeader({ n, label, tier }: Pick<Funnel, 'n' | 'label' | 'tier'>) {
  return (
    <div className="mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
      <span
        className="font-telemetry text-[10px] uppercase tracking-[0.3em]"
        style={{ color: tier === 'core' ? '#D4AF37' : 'var(--accent)' }}
      >
        Funnel {n}
      </span>
      <span className="font-telemetry text-[9px] uppercase tracking-[0.18em]" style={{ color: 'var(--muted)' }}>
        {label}
      </span>
    </div>
  );
}

function CoreCard({ social }: { social: Social }) {
  return (
    <a
      href={social.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${social.name} — ${social.handle}`}
      className="group flex min-w-0 flex-col gap-3 rounded-xl border p-4 transition-colors hover:bg-[var(--surface)]"
      style={{ borderColor: GOLD }}
    >
      <span className="flex items-start justify-between gap-3">
        <span
          className="grid h-12 w-12 shrink-0 place-items-center border transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
          style={{ borderColor: GOLD, background: 'var(--badge-bg)' }}
        >
          <SocialMark id={social.id} size={22} />
        </span>
        <span className="shrink-0 transition-transform group-hover:translate-x-0.5" style={{ color: 'var(--accent)' }} aria-hidden>
          <ArrowUpRight size={16} />
        </span>
      </span>
      <span className="min-w-0">
        <span className="block font-display text-lg leading-tight" style={{ color: 'var(--text)' }}>{social.name}</span>
        <span className="mt-1 block break-words font-telemetry text-[10px] tracking-[0.08em]" style={{ color: 'var(--muted)' }}>
          {social.handle}
        </span>
      </span>
    </a>
  );
}

function CompactCard({ social }: { social: Social }) {
  return (
    <a
      href={social.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${social.name} — ${social.handle}`}
      className="group flex min-w-0 items-center gap-2.5 rounded-lg border px-3.5 py-2.5 transition-colors hover:bg-[var(--surface)]"
      style={{ borderColor: 'var(--border)' }}
    >
      <span
        className="grid h-8 w-8 shrink-0 place-items-center border transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
        style={{ borderColor: 'var(--border)', background: 'var(--badge-bg)' }}
      >
        <SocialMark id={social.id} size={15} />
      </span>
      <span className="min-w-0 flex-1 text-xs leading-tight">
        <span className="font-medium" style={{ color: 'var(--text)' }}>{social.name}</span>
        <span className="break-words" style={{ color: 'var(--muted)' }}> • {social.handle}</span>
      </span>
      <span className="shrink-0 transition-transform group-hover:translate-x-0.5" style={{ color: 'var(--accent)' }} aria-hidden>
        <ArrowUpRight size={12} />
      </span>
    </a>
  );
}

function Pill({ social }: { social: Social }) {
  return (
    <a
      href={social.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${social.name} — ${social.handle}`}
      className="group inline-flex max-w-full items-center gap-1.5 rounded-full border px-3 py-1.5 font-telemetry text-[9px] uppercase tracking-[0.12em] transition-colors hover:border-[var(--accent)]"
      style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
    >
      <span className="shrink-0" style={{ color: 'var(--accent)' }}><SocialMark id={social.id} size={12} /></span>
      <span className="shrink-0" style={{ color: 'var(--text)' }}>{social.name}</span>
      <span className="min-w-0 break-all">• {social.handle}</span>
      <span className="shrink-0" aria-hidden><ArrowUpRight size={10} /></span>
    </a>
  );
}

/**
 * Compact 3-tier Connections funnel shared by the home section and /inquire.
 * FUNNEL 01 spotlight cards → FUNNEL 02 compact cards → FUNNEL 03 pill strip.
 */
export default function ConnectionsFunnel() {
  return (
    <div className="space-y-8">
      {buildFunnels().map((funnel) => (
        <div key={funnel.n}>
          <TierHeader n={funnel.n} label={funnel.label} tier={funnel.tier} />
          {funnel.tier === 'core' && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {funnel.items.map((social) => <CoreCard key={social.id} social={social} />)}
            </div>
          )}
          {funnel.tier === 'compact' && (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {funnel.items.map((social) => <CompactCard key={social.id} social={social} />)}
            </div>
          )}
          {funnel.tier === 'pill' && (
            <div className="flex flex-wrap gap-2">
              {funnel.items.map((social) => <Pill key={social.id} social={social} />)}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
