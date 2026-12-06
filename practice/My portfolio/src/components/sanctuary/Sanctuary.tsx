import { motion } from 'framer-motion';
import { ACHIEVEMENTS } from '../../data/portfolioData';

const SECTIONS = [
  { id: 'art', label: 'Art & Sketches', hint: 'Studio sketches, gestures, visual notes from the build.' },
  { id: 'journal', label: 'Journals & Diary', hint: 'Field notes from engineering, training and craft.' },
  { id: 'diet', label: 'Diet & Nutrition', hint: 'Fuel logs for performance and recovery discipline.' },
  { id: 'timetable', label: 'Daily Timetable & Logs', hint: 'Day structure, deep-work blocks, delivery cadence.' },
  { id: 'languages', label: 'Languages Known / Learning', hint: 'English, Hindi, Marathi, French and the current frontier.' },
] as const;

const LANGUAGES = ['English', 'Hindi', 'Marathi', 'French', 'Sanskrit'];

export default function Sanctuary() {
  return (
    <section id="sanctuary" className="relative mx-auto max-w-7xl scroll-mt-28 px-6 py-28">
      <div className="mb-14 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-3 font-telemetry text-xs uppercase tracking-[0.35em]" style={{ color: 'var(--accent)' }}>
            05 — Personal Sanctuary
          </p>
          <h2 className="font-display text-5xl">The Private Space</h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
          A private ledger of the human behind the build — art, writing, training, logs and languages.
        </p>
      </div>

      <div className="grid gap-x-10 gap-y-0 md:grid-cols-2">
        {SECTIONS.map((section, i) => (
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
              0{i + 1} — {section.label}
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
              {section.hint}
            </p>
          </motion.div>
        ))}
      </div>

      <div className="mt-16 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="border-t pt-8">
          <p className="font-telemetry text-[10px] uppercase tracking-[0.3em]" style={{ color: 'var(--accent)' }}>
            Achievements
          </p>
          <ul className="mt-4 space-y-3">
            {ACHIEVEMENTS.map((a) => (
              <li key={a} className="flex items-baseline gap-3 text-sm" style={{ color: 'var(--text)' }}>
                <span aria-hidden style={{ color: 'var(--accent)' }}>—</span>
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
                className="border px-3 py-1.5 font-telemetry text-[9px] uppercase tracking-[0.18em]"
                style={{ borderColor: 'var(--border)', color: 'var(--text)', background: 'var(--surface)' }}
              >
                {lang}
              </span>
            ))}
          </div>
          <p className="mt-4 text-sm" style={{ color: 'var(--muted)' }}>
            Flagged in the personal ledger — English, Hindi, Marathi, French and the current Sanskrit-rooted frontier.
          </p>
        </div>
      </div>
    </section>
  );
}
