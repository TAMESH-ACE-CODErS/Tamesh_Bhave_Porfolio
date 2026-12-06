import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { ACHIEVEMENTS } from '../../data/portfolioData';

const README_MODULES = {
  ...import.meta.glob('/readme folder/**/*.{txt,md}', { eager: true, query: '?raw', import: 'default' }),
  ...import.meta.glob('/readme/**/*.{txt,md}', { eager: true, query: '?raw', import: 'default' }),
  ...import.meta.glob('/src/assets/**/*.{txt,md}', { eager: true, query: '?raw', import: 'default' }),
} as Record<string, string>;

function pickReadmeText(match: RegExp): string {
  const entry = Object.entries(README_MODULES).find(([path]) => match.test(path.toLowerCase()));
  return typeof entry?.[1] === 'string' ? entry[1] : '';
}

const PROMPT_RAW = pickReadmeText(/prompt|hobb|interest|persona|about/);

function extractList(raw: string, label: RegExp): string[] {
  const lines = raw.split(/\r?\n/);
  const start = lines.findIndex((l) => label.test(l));
  if (start < 0) return [];
  const collected: string[] = [];
  for (let i = start; i < Math.min(lines.length, start + 8); i += 1) {
    const line = lines[i].replace(/^[^:]*:\s*/, '').trim();
    if (!line) continue;
    line.split(/,|·/).forEach((part) => {
      const v = part.trim().replace(/\.$/, '');
      if (v && v.length < 48 && !/^(my|the|and|it|currently)\b/i.test(v)) collected.push(v);
    });
  }
  return Array.from(new Set(collected)).slice(0, 24);
}

function cleanLabel(value: string): string {
  return value
    .replace(/\s+/g, ' ')
    .replace(/[—–]+/g, '-')
    .replace(/\b(it|and|best in the work|make ai agent to get my work done)\b/gi, '')
    .replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9+.)]+$/g, '')
    .trim();
}

const interests = extractList(PROMPT_RAW, /interests|hobbies/i).map(cleanLabel).filter(Boolean);
const techSkills = extractList(PROMPT_RAW, /tech skills/i).map(cleanLabel).filter(Boolean);

const DEFAULT_INTERESTS = ['Capability Building', 'Dark Architecture', 'Possibility Mapping', 'LeetCode', 'Product Builds', 'Client Delivery', 'Execution Discipline', 'Business Strategy', 'Cooking', 'Gym', 'Fitness', 'Dieting', 'Planning', 'Reading', 'Journaling', 'Tracking', 'Podcast', 'Productivity Mindset', 'Sketching', 'Drawing', 'Optimisation', 'Efficiency', 'Studying', 'Psychology'];
const DEFAULT_TECH = ['OpenCV', 'NumPy', 'Python', 'HTML', 'CSS', 'JavaScript', 'MERN', 'Django', 'FastAPI', 'Flask', 'Scikit-Learn', 'Pandas', 'Claude CLI', 'OpenCode CLI', '.mcp', 'Vercel'];

const DEFAULT_SECTIONS = [
  { id: 'art', label: 'Art & Sketches', hint: 'Studio sketches, gestures, visual notes from the build.' },
  { id: 'journal', label: 'Journals & Diary', hint: 'Field notes from engineering, training and craft.' },
  { id: 'diet', label: 'Diet & Nutrition', hint: 'Fuel logs for performance and recovery discipline.' },
  { id: 'timetable', label: 'Daily Timetable & Logs', hint: 'Day structure, deep-work blocks, delivery cadence.' },
  { id: 'languages', label: 'Languages Known / Learning', hint: 'English, Hindi, Marathi, French and the current frontier.' },
] as const;

const LANGUAGES = ['English', 'Hindi', 'Marathi', 'French', 'Sanskrit'];

function glyphFor(label: string, kind: 'interest' | 'tech'): string {
  const l = label.toLowerCase();
  if (kind === 'tech') {
    if (/opencv|vision/.test(l)) return '◉';
    if (/numpy|pandas|scikit|data/.test(l)) return '▦';
    if (/python/.test(l)) return '⌁';
    if (/html|css|js|javascript|mern/.test(l)) return '</>';
    if (/django|fastapi|flask|api|server/.test(l)) return '⚙';
    if (/claude|opencode|cli/.test(l)) return '>_';
    if (/mcp/.test(l)) return '⇄';
    if (/vercel|deploy/.test(l)) return '▲';
    return '⌘';
  }
  if (/cook/.test(l)) return '♨';
  if (/gym|fitness|workout/.test(l)) return '🏋';
  if (/diet|nutrition/.test(l)) return '◔';
  if (/read|book/.test(l)) return '⌕';
  if (/journal|diary|log|track/.test(l)) return '✎';
  if (/plan|time|timetable|productivity|efficien|optim/.test(l)) return '◷';
  if (/podcast/.test(l)) return '◎';
  if (/sketch|draw|art/.test(l)) return '✦';
  if (/study|learn|skill|capab/.test(l)) return '◈';
  if (/psych/.test(l)) return '◌';
  if (/leetcode|code|problem/.test(l)) return '⌬';
  if (/project|build/.test(l)) return '⬡';
  if (/client/.test(l)) return '◑';
  if (/business|strategy/.test(l)) return '▣';
  if (/work|execution|delivery/.test(l)) return '⚡';
  if (/dark/.test(l)) return '◆';
  if (/possib|future/.test(l)) return '↗';
  return '✧';
}

function Chip({ label, kind }: { label: string; kind: 'interest' | 'tech' }) {
  const glyph = glyphFor(label, kind);
  return (
    <span className="inline-flex items-center gap-2 border px-3 py-1.5 font-telemetry text-[9px] uppercase tracking-[0.16em]" style={{ borderColor: 'var(--border)', color: 'var(--text)', background: 'var(--surface)' }}>
      <span aria-hidden className="inline-flex h-4 min-w-4 items-center justify-center rounded-[2px] px-1 text-[10px] leading-none" style={{ color: 'var(--accent)', background: 'var(--accent-soft)', border: '1px solid var(--border)' }}>{glyph}</span>
      <span>{label}</span>
    </span>
  );
}

export default function Sanctuary({ onBack }: { onBack?: () => void }) {
  const interestList = (interests.length > 0 ? interests : DEFAULT_INTERESTS).map(cleanLabel).filter(Boolean);
  const techList = (techSkills.length > 0 ? techSkills : DEFAULT_TECH).map(cleanLabel).filter(Boolean);
  const sections = DEFAULT_SECTIONS.map((s) => {
    if (s.id === 'art') return { ...s, hint: `${s.hint} Interests: ${interestList.slice(0, 6).join(', ')}.` };
    if (s.id === 'diet') return { ...s, hint: `${s.hint} (${interestList.filter((x) => /gym|fitness|diet|cook/i.test(x)).join(', ') || 'gym, fitness, diet, cooking'}).` };
    return s;
  });

  return (
    <section id="sanctuary" className="relative mx-auto max-w-7xl scroll-mt-28 px-6 pb-28 pt-24 sm:pt-28">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-full border px-4 py-2 font-telemetry text-[10px] uppercase tracking-[0.2em] transition-colors hover:border-[var(--accent)]"
          style={{ borderColor: 'var(--border)', color: 'var(--text)', background: 'var(--surface)' }}
        >
          <span aria-hidden style={{ color: 'var(--accent)' }}>←</span>
          Back to Portfolio
        </button>
        <p className="font-telemetry text-[9px] uppercase tracking-[0.24em]" style={{ color: 'var(--muted)' }}>
          Private route · /sanctuary
        </p>
      </div>

      <div className="mb-14 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-3 font-telemetry text-xs uppercase tracking-[0.35em]" style={{ color: 'var(--accent)' }}>
            05 - Personal Sanctuary
          </p>
          <h2 className="font-display text-5xl">The Private Space</h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
          A private ledger of the human behind the build - art, writing, training, logs and languages. Sourced from <code>readme folder/</code>.
        </p>
      </div>

      <div className="grid gap-x-10 gap-y-0 md:grid-cols-2">
        {sections.map((section, i) => (
          <motion.div
            key={section.id}
            className="border-t pt-6"
            style={{ borderColor: 'var(--border)' }}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: Math.min(i * 0.05, 0.3) }}
          >
            <p className="font-telemetry text-[10px] uppercase tracking-[0.3em]" style={{ color: 'var(--accent)' }}>
              0{i + 1} - {section.label}
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
              {section.hint}
            </p>
          </motion.div>
        ))}
      </div>

      <div className="mt-10 border-t pt-8" style={{ borderColor: 'var(--border)' }}>
        <p className="font-telemetry text-[10px] uppercase tracking-[0.3em]" style={{ color: 'var(--accent)' }}>
          Interests & Hobbies (from readme)
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {interestList.map((item) => (
            <Chip key={item} label={item} kind="interest" />
          ))}
        </div>
      </div>

      <div className="mt-10 border-t pt-8" style={{ borderColor: 'var(--border)' }}>
        <p className="font-telemetry text-[10px] uppercase tracking-[0.3em]" style={{ color: 'var(--accent)' }}>
          Tech & Tools (from readme)
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {techList.map((item) => (
            <Chip key={item} label={item} kind="tech" />
          ))}
        </div>
      </div>

      <div className="mt-16 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="border-t pt-8">
          <p className="font-telemetry text-[10px] uppercase tracking-[0.3em]" style={{ color: 'var(--accent)' }}>
            Achievements
          </p>
          <ul className="mt-4 space-y-3">
            {ACHIEVEMENTS.map((a) => (
              <li key={a} className="flex items-baseline gap-3 text-sm" style={{ color: 'var(--text)' }}>
                <span aria-hidden style={{ color: 'var(--accent)' }}>-</span>
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="border-t pt-8">
          <p className="font-telemetry text-[10px] uppercase tracking-[0.3em]" style={{ color: 'var(--accent)' }}>
            Languages
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {LANGUAGES.map((lang) => (
              <span
                key={lang}
                className="inline-flex items-center gap-2 border px-3 py-1.5 font-telemetry text-[9px] uppercase tracking-[0.18em]"
                style={{ borderColor: 'var(--border)', color: 'var(--text)', background: 'var(--surface)' }}
              >
                <span aria-hidden className="inline-flex h-4 min-w-4 items-center justify-center rounded-[2px] px-1 text-[10px] leading-none" style={{ color: 'var(--accent)', background: 'var(--accent-soft)', border: '1px solid var(--border)' }}>文</span>
                {lang}
              </span>
            ))}
          </div>
          <p className="mt-4 text-sm" style={{ color: 'var(--muted)' }}>
            Flagged in the personal ledger - English, Hindi, Marathi, French and the current Sanskrit-rooted frontier.
          </p>
        </div>
      </div>
    </section>
  );
}
