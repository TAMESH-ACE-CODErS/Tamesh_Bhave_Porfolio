import { useMemo, useState, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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

type ItemMeta = { label: string; description: string; usage: string; href: string; glyph: string };

const DEFAULT_INTEREST_META: ItemMeta[] = [
  { label: 'Capability Building', glyph: '◈', description: 'Continuously expanding what he can build, ship, and solve.', usage: 'Tamesh actively stacks new technical and execution skills to raise his real-world output.', href: 'https://github.com/TAMESH-ACE-CODErS' },
  { label: 'Dark Architecture', glyph: '◆', description: 'A love for dark, premium, high-contrast visual systems.', usage: 'Tamesh uses this taste to craft bold "Dark Apex" interfaces with depth and intent.', href: 'https://www.awwwards.com/websites/dark/' },
  { label: 'Possibility Mapping', glyph: '↗', description: 'Exploring future paths and turning ambiguity into options.', usage: 'Tamesh uses this mindset to plan product directions and career/skill roadmaps.', href: 'https://www.notion.so/' },
  { label: 'LeetCode', glyph: '⌬', description: 'Data structures and algorithms practice platform.', usage: 'Tamesh solves DSA problems to sharpen logic, speed, and interview readiness.', href: 'https://leetcode.com/u/Tamesh-1/' },
  { label: 'Product Builds', glyph: '⬡', description: 'Building real, usable products end-to-end.', usage: 'Tamesh ships demos and client projects like Aurel, PulseGym, and Sacred Circle.', href: 'https://aurel-pink.vercel.app/' },
  { label: 'Client Delivery', glyph: '◑', description: 'Turning requirements into shipped outcomes for real people.', usage: 'Tamesh applies this in freelance/client-style builds with clear communication and delivery.', href: '#contact' },
  { label: 'Execution Discipline', glyph: '⚡', description: 'Consistency and follow-through from idea to shipped result.', usage: 'Tamesh uses disciplined execution to finish and deploy projects, not just start them.', href: 'https://github.com/TAMESH-ACE-CODErS' },
  { label: 'Business Strategy', glyph: '▣', description: 'Thinking beyond code: positioning, value, and outcomes.', usage: 'Tamesh uses strategy to shape offers, product decisions, and practical growth moves.', href: 'https://www.ycombinator.com/library' },
  { label: 'Cooking', glyph: '♨', description: 'A practical creative outlet and life skill.', usage: 'Tamesh cooks to recharge, experiment, and maintain a balanced routine.', href: 'https://www.youtube.com/results?search_query=simple+healthy+cooking' },
  { label: 'Gym', glyph: '🏋', description: 'Strength training and physical discipline.', usage: 'Tamesh trains at the gym to build consistency, energy, and resilience.', href: 'https://musclewiki.com/' },
  { label: 'Fitness', glyph: '◔', description: 'Long-term health, stamina, and performance.', usage: 'Tamesh treats fitness as a system that supports high-focus engineering work.', href: 'https://www.nike.com/ntc' },
  { label: 'Dieting', glyph: '◎', description: 'Nutrition awareness for performance and recovery.', usage: 'Tamesh tracks food choices to support training and steady daily energy.', href: 'https://www.eatthismuch.com/' },
  { label: 'Planning', glyph: '◷', description: 'Structuring time and priorities with intent.', usage: 'Tamesh plans work blocks to balance learning, building, fitness, and delivery.', href: 'https://calendar.google.com/' },
  { label: 'Reading', glyph: '⌕', description: 'Learning through books and deep ideas.', usage: 'Tamesh reads self-development and craft books to improve mindset and execution.', href: '#mindset' },
  { label: 'Journaling', glyph: '✎', description: 'Writing to clarify thoughts and track growth.', usage: 'Tamesh journals to reflect, capture lessons, and stay mentally organized.', href: 'https://www.notion.so/' },
  { label: 'Tracking', glyph: '▤', description: 'Measuring habits and progress over time.', usage: 'Tamesh tracks routines and goals to make improvement visible and consistent.', href: 'https://docs.google.com/spreadsheets/' },
  { label: 'Podcast', glyph: '◉', description: 'Learning from conversations and real experiences.', usage: 'Tamesh uses podcasts for ideas on productivity, business, and engineering.', href: 'https://open.spotify.com/genre/podcasts-web' },
  { label: 'Productivity Mindset', glyph: '⚙', description: 'A focus on systems that create meaningful output.', usage: 'Tamesh applies productivity systems to ship faster without losing quality.', href: 'https://todoist.com/productivity-methods' },
  { label: 'Sketching', glyph: '✦', description: 'Visual thinking through drawing and rough ideation.', usage: 'Tamesh sketches to explore UI/layout ideas and creative concepts quickly.', href: 'https://drawabox.com/' },
  { label: 'Drawing', glyph: '✧', description: 'Art practice for observation and expression.', usage: 'Tamesh draws to strengthen creativity and visual taste for product design.', href: 'https://www.proko.com/' },
  { label: 'Optimisation', glyph: '⎈', description: 'Making systems faster, cleaner, and more effective.', usage: 'Tamesh optimizes workflows, UI performance, and personal routines.', href: 'https://web.dev/performance/' },
  { label: 'Efficiency', glyph: '⇢', description: 'Getting high-quality results with less waste.', usage: 'Tamesh looks for efficient ways to build, learn, and deliver.', href: 'https://zapier.com/blog/productivity-tips/' },
  { label: 'Studying', glyph: '⌘', description: 'Structured learning and skill deepening.', usage: 'Tamesh studies CS fundamentals, AI/CV, and modern web tools consistently.', href: 'https://www.geeksforgeeks.org/' },
  { label: 'Psychology', glyph: '◌', description: 'Understanding behavior, motivation, and thinking.', usage: 'Tamesh applies psychology to communication, UX, habits, and self-mastery.', href: 'https://www.coursera.org/browse/social-sciences/psychology' },
];

const DEFAULT_TECH_META: ItemMeta[] = [
  { label: 'OpenCV', glyph: '◉', description: 'Computer vision library for image/video processing.', usage: 'Tamesh uses OpenCV for vision experiments and real-time visual pipelines.', href: 'https://opencv.org/' },
  { label: 'NumPy', glyph: '▦', description: 'Numerical computing for arrays and fast math.', usage: 'Tamesh uses NumPy for data transforms and CV/ML preprocessing.', href: 'https://numpy.org/' },
  { label: 'Python', glyph: '⌁', description: 'Versatile language for AI, automation, and backends.', usage: 'Tamesh uses Python for AI/CV work, scripts, and backend prototypes.', href: 'https://www.python.org/' },
  { label: 'HTML', glyph: '</>', description: 'Semantic structure for the web.', usage: 'Tamesh uses semantic HTML for accessible, clean interfaces.', href: 'https://developer.mozilla.org/en-US/docs/Web/HTML' },
  { label: 'CSS', glyph: '#', description: 'Styling, layout, and motion for the web.', usage: 'Tamesh crafts premium responsive UI systems with modern CSS.', href: 'https://developer.mozilla.org/en-US/docs/Web/CSS' },
  { label: 'JavaScript', glyph: 'JS', description: 'The language of interactive web experiences.', usage: 'Tamesh uses JS/TS for dynamic UI behavior and product logic.', href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },
  { label: 'MERN', glyph: '⬡', description: 'MongoDB, Express, React, Node.js full-stack ecosystem.', usage: 'Tamesh builds full-stack product experiences using MERN patterns.', href: 'https://www.mongodb.com/mern-stack' },
  { label: 'Django', glyph: '⚙', description: 'Batteries-included Python web framework.', usage: 'Tamesh uses Django for structured, secure backend applications.', href: 'https://www.djangoproject.com/' },
  { label: 'FastAPI', glyph: '⚡', description: 'High-performance Python API framework.', usage: 'Tamesh builds fast backend endpoints for AI/product features with FastAPI.', href: 'https://fastapi.tiangolo.com/' },
  { label: 'Flask', glyph: '⌬', description: 'Lightweight Python microframework.', usage: 'Tamesh uses/experiments with Flask for quick services and prototypes.', href: 'https://flask.palletsprojects.com/' },
  { label: 'Scikit-Learn', glyph: '◌', description: 'Classical machine learning toolkit.', usage: 'Tamesh uses scikit-learn for ML experiments and model evaluation.', href: 'https://scikit-learn.org/' },
  { label: 'Pandas', glyph: '▥', description: 'Data analysis and tabular workflows.', usage: 'Tamesh uses Pandas to clean and explore datasets for ML/analysis.', href: 'https://pandas.pydata.org/' },
  { label: 'Claude CLI', glyph: '>_', description: 'AI coding assistant CLI workflow.', usage: 'Tamesh uses Claude CLI to accelerate coding and structured problem-solving.', href: 'https://claude.ai/' },
  { label: 'OpenCode CLI', glyph: '>_', description: 'Agentic coding CLI for development workflows.', usage: 'Tamesh uses OpenCode CLI to ship complex UI/3D changes efficiently.', href: 'https://opencode.ai/' },
  { label: 'Ponytail (Pythonic tooling)', glyph: '🧰', description: 'Modern Pythonic data/dev tooling approach for clean Python systems.', usage: 'Tamesh explores Pythonic tooling patterns to write cleaner, more productive Python systems.', href: 'https://docs.python.org/3/' },
  { label: 'Postman / REST APIs', glyph: '📮', description: 'API testing and REST workflow tooling.', usage: 'Tamesh uses Postman/REST workflows to debug and validate endpoints and integrations.', href: 'https://www.postman.com/' },
  { label: 'Linux / Bash', glyph: '🐧', description: 'Command-line and shell workflow fundamentals.', usage: 'Tamesh uses Linux/Bash for developer productivity, automation, and environment control.', href: 'https://www.gnu.org/software/bash/' },
  { label: 'Git / GitHub Actions', glyph: '⚙️', description: 'Version control and CI automation workflows.', usage: 'Tamesh uses Git/GitHub and CI-minded automation to ship reliably.', href: 'https://github.com/features/actions' },
  { label: 'Playwright', glyph: '▶', description: 'End-to-end browser automation and testing.', usage: 'Tamesh uses Playwright to validate real UI flows and prevent regressions.', href: 'https://playwright.dev/' },
  { label: 'Three.js / R3F', glyph: '△', description: 'Web 3D rendering and React Three Fiber ecosystems.', usage: 'Tamesh builds interactive 3D hero/model experiences with Three.js and R3F.', href: 'https://threejs.org/' },
  { label: 'Framer Motion', glyph: '〰', description: 'Production-grade animation library for React.', usage: 'Tamesh uses Framer Motion for premium micro-interactions and cinematic UI motion.', href: 'https://www.framer.com/motion/' },
  { label: 'Web Audio API', glyph: '♫', description: 'Native browser audio synthesis and control.', usage: 'Tamesh uses Web Audio for immersive reel sound design (bass/chimes) with gesture-safe playback.', href: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API' },
  { label: 'Docker', glyph: '▣', description: 'Containerization for consistent dev/deploy environments.', usage: 'Tamesh uses container thinking to keep builds reproducible and deployment-ready.', href: 'https://www.docker.com/' },
  { label: 'Vercel', glyph: '▲', description: 'Frontend/cloud deployment platform.', usage: 'Tamesh deploys live demos and client sites on Vercel for fast, reliable shipping.', href: 'https://vercel.com/' },
  { label: 'Taste / Product Design', glyph: '✦', description: 'High-craft UI/UX taste: typography, spacing, motion, and aesthetic judgment.', usage: 'Tamesh applies taste to make products feel premium, clear, and intentional.', href: 'https://lawsofux.com/' },
];

const DEFAULT_INTERESTS = DEFAULT_INTEREST_META.map((i) => i.label);
const DEFAULT_TECH = DEFAULT_TECH_META.map((i) => i.label);

function metaFor(label: string, kind: 'interest' | 'tech'): ItemMeta {
  const base = (kind === 'interest' ? DEFAULT_INTEREST_META : DEFAULT_TECH_META).find((m) => m.label.toLowerCase() === label.toLowerCase());
  if (base) return base;
  return {
    label,
    glyph: kind === 'tech' ? '⌘' : '✧',
    description: kind === 'tech' ? `${label} is part of Tamesh's modern build toolkit.` : `${label} is part of Tamesh's personal growth and execution system.`,
    usage: kind === 'tech' ? `Tamesh uses ${label} in practical builds, experiments, and delivery workflows.` : `Tamesh practices ${label} to stay sharp, creative, and consistent.`,
    href: kind === 'tech' ? `https://www.google.com/search?q=${encodeURIComponent(label + ' official docs')}` : `https://www.google.com/search?q=${encodeURIComponent(label)}`,
  };
}

const DEFAULT_SECTIONS = [
  { id: 'art', label: 'Art & Sketches', hint: 'Studio sketches, gestures, visual notes from the build.' },
  { id: 'journal', label: 'Journals & Diary', hint: 'Field notes from engineering, training and craft.' },
  { id: 'diet', label: 'Diet & Nutrition', hint: 'Fuel logs for performance and recovery discipline.' },
  { id: 'timetable', label: 'Daily Timetable & Logs', hint: 'Day structure, deep-work blocks, delivery cadence.' },
  { id: 'languages', label: 'Languages Known / Learning', hint: 'English, Hindi, Marathi, French and the current frontier.' },
] as const;

const LANGUAGES = ['English', 'Hindi', 'Marathi', 'French', 'Sanskrit'];

function ItemCard({ meta, kind }: { meta: ItemMeta; kind: 'interest' | 'tech' }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => window.open(meta.href, '_blank', 'noopener,noreferrer')}
        className="group inline-flex items-center gap-2 border px-3 py-2 text-left font-telemetry text-[9px] uppercase tracking-[0.16em] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] focus-visible:outline-none"
        style={{ borderColor: open ? 'var(--accent)' : 'var(--border)', color: 'var(--text)', background: open ? 'var(--accent-soft)' : 'var(--surface)' }}
        aria-label={`${meta.label} details and open link`}
      >
        <span aria-hidden className="inline-flex h-5 min-w-5 items-center justify-center rounded-[2px] px-1 text-[10px] leading-none" style={{ color: 'var(--accent)', background: 'var(--accent-soft)', border: '1px solid var(--border)' }}>{meta.glyph}</span>
        <span>{meta.label}</span>
        <span aria-hidden className="text-[10px] transition-transform duration-200 group-hover:translate-x-0.5" style={{ color: 'var(--muted)' }}>↗</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            className="pointer-events-none absolute left-0 top-[calc(100%+10px)] z-30 w-[290px] border p-3 backdrop-blur-md"
            style={{ background: 'var(--card)', borderColor: 'var(--accent)', boxShadow: '0 18px 50px rgba(0,0,0,0.22)' }}
          >
            <p className="font-telemetry text-[8px] uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>{kind === 'tech' ? 'Tech & Tool' : 'Interest & Hobby'}</p>
            <p className="mt-1 font-display text-lg leading-tight" style={{ color: 'var(--text)' }}>{meta.label}</p>
            <p className="mt-2 text-[11px] leading-relaxed" style={{ color: 'var(--muted)' }}>{meta.description}</p>
            <p className="mt-2 text-[11px] leading-relaxed" style={{ color: 'var(--text)' }}><span style={{ color: 'var(--accent)' }}>How Tamesh uses it:</span> {meta.usage}</p>
            <p className="mt-2 font-telemetry text-[8px] uppercase tracking-[0.18em]" style={{ color: 'var(--muted)' }}>Click / tap to open web ↗</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Sanctuary({ onBack }: { onBack?: () => void }) {
  const interests = extractList(PROMPT_RAW, /interests|hobbies/i).map(cleanLabel).filter(Boolean);
  const techSkills = extractList(PROMPT_RAW, /tech skills/i).map(cleanLabel).filter(Boolean);

  const interestList = (interests.length > 0 ? interests : DEFAULT_INTERESTS).map(cleanLabel).filter(Boolean);
  const techList = Array.from(new Set([...(techSkills.length > 0 ? techSkills : DEFAULT_TECH), 'Ponytail (Pythonic tooling)', 'Playwright', 'Three.js / R3F', 'Framer Motion', 'Web Audio API', 'Docker', 'Postman / REST APIs', 'Linux / Bash', 'Vite', 'Git / GitHub Actions', 'Taste / Product Design'].map(cleanLabel))).filter(Boolean);

  const interestMeta = useMemo(() => interestList.map((l) => metaFor(l, 'interest')), [interestList.join('|')]);
  const techMeta = useMemo(() => techList.map((l) => metaFor(l, 'tech')), [techList.join('|')]);

  const sections = DEFAULT_SECTIONS.map((s) => {
    if (s.id === 'art') return { ...s, hint: `${s.hint} Interests: ${interestList.slice(0, 6).join(', ')}.` };
    if (s.id === 'diet') return { ...s, hint: `${s.hint} (${interestList.filter((x) => /gym|fitness|diet|cook/i.test(x)).join(', ') || 'gym, fitness, diet, cooking'}).` };
    return s;
  });

  return (
    <section id="sanctuary" className="relative mx-auto max-w-7xl scroll-mt-28 px-6 pb-28 pt-24 sm:pt-28">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <button type="button" onClick={onBack} className="inline-flex items-center gap-2 rounded-full border px-4 py-2 font-telemetry text-[10px] uppercase tracking-[0.2em] transition-colors hover:border-[var(--accent)]" style={{ borderColor: 'var(--border)', color: 'var(--text)', background: 'var(--surface)' }}>
          <span aria-hidden style={{ color: 'var(--accent)' }}>←</span>
          Back to Portfolio
        </button>
        <p className="font-telemetry text-[9px] uppercase tracking-[0.24em]" style={{ color: 'var(--muted)' }}>Private route · /sanctuary</p>
      </div>

      <div className="mb-14 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-3 font-telemetry text-xs uppercase tracking-[0.35em]" style={{ color: 'var(--accent)' }}>05 - Personal Sanctuary</p>
          <h2 className="font-display text-5xl">The Private Space</h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
          A private ledger of the human behind the build - art, writing, training, logs and languages. Sourced from <code>readme folder/</code>.
        </p>
      </div>

      <div className="grid gap-x-10 gap-y-0 md:grid-cols-2">
        {sections.map((section, i) => (
          <motion.div key={section.id} className="border-t pt-6" style={{ borderColor: 'var(--border)' }} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.45, delay: Math.min(i * 0.05, 0.3) }}>
            <p className="font-telemetry text-[10px] uppercase tracking-[0.3em]" style={{ color: 'var(--accent)' }}>0{i + 1} - {section.label}</p>
            <p className="mt-2 max-w-md text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>{section.hint}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-10 border-t pt-8" style={{ borderColor: 'var(--border)' }}>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <p className="font-telemetry text-[10px] uppercase tracking-[0.3em]" style={{ color: 'var(--accent)' }}>Interests & Hobbies (interactive)</p>
          <p className="font-telemetry text-[9px] uppercase tracking-[0.18em]" style={{ color: 'var(--muted)' }}>Hover for context · Click to open web</p>
        </div>
        <div className="flex flex-wrap gap-2">{interestMeta.map((item) => (<ItemCard key={item.label} meta={item} kind="interest" />))}</div>
      </div>

      <div className="mt-10 border-t pt-8" style={{ borderColor: 'var(--border)' }}>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <p className="font-telemetry text-[10px] uppercase tracking-[0.3em]" style={{ color: 'var(--accent)' }}>Tech & Tools (interactive)</p>
          <p className="font-telemetry text-[9px] uppercase tracking-[0.18em]" style={{ color: 'var(--muted)' }}>Hover for context · Click to open official web</p>
        </div>
        <div className="flex flex-wrap gap-2">{techMeta.map((item) => (<ItemCard key={item.label} meta={item} kind="tech" />))}</div>
      </div>

      <div className="mt-16 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="border-t pt-8">
          <p className="font-telemetry text-[10px] uppercase tracking-[0.3em]" style={{ color: 'var(--accent)' }}>Achievements</p>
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
          <p className="font-telemetry text-[10px] uppercase tracking-[0.3em]" style={{ color: 'var(--accent)' }}>Languages</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {LANGUAGES.map((lang) => (
              <a key={lang} href={lang === 'French' ? 'https://www.duolingo.com/course/fr/en/Learn-French' : `https://en.wikipedia.org/wiki/${encodeURIComponent(lang)}_language`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border px-3 py-1.5 font-telemetry text-[9px] uppercase tracking-[0.18em] transition-colors hover:border-[var(--accent)]" style={{ borderColor: 'var(--border)', color: 'var(--text)', background: 'var(--surface)' }}>
                <span aria-hidden className="inline-flex h-4 min-w-4 items-center justify-center rounded-[2px] px-1 text-[10px] leading-none" style={{ color: 'var(--accent)', background: 'var(--accent-soft)', border: '1px solid var(--border)' }}>文</span>
                {lang}
              </a>
            ))}
          </div>
          <p className="mt-4 text-sm" style={{ color: 'var(--muted)' }}>Flagged in the personal ledger - English, Hindi, Marathi, French and the current Sanskrit-rooted frontier.</p>
        </div>
      </div>
    </section>
  );
}


