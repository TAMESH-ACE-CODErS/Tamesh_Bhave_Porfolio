import { motion } from 'framer-motion';
import NameMorpher from './NameMorpher';
import MeaningBadge from './MeaningBadge';
import PhotoStage from './PhotoStage';
import HeroModelStage from './HeroModelStage';
import { IDENTITY } from '../../data/portfolioData';
import { IDENTITY_NAME } from '../../data/identity';

const SUMMARY = [
  'Full-Stack & Applied AI Engineer',
  'Immersive 3D product builder',
  'B.Tech CSE, VIT-AP · Age 21',
  'IIT-B E-Summit Top 8 · 150+ DSA',
];

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-x-clip pt-24 pb-16">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        {/* Required flow: Photo -> Name (+ Samadhnya) -> dedicated 3D space. */}
        <div className="grid items-start gap-10 lg:grid-cols-2 xl:grid-cols-[minmax(0,0.82fr)_minmax(0,1.04fr)_minmax(0,0.92fr)] xl:gap-12">
          {/* 01 — Fixed first-frame portrait */}
          <motion.div
            className="order-1 w-full min-w-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <p className="mb-3 flex items-baseline justify-between gap-3 font-telemetry text-[9px] uppercase tracking-[0.3em]" style={{ color: 'var(--muted)' }}>
              <span>01 — Portrait</span>
              <span style={{ color: 'var(--accent)' }}>Fixed first frame</span>
            </p>
            <PhotoStage />
          </motion.div>

          {/* 02 — Name, Samadhnya and identity metrics */}
          <motion.div
            className="order-2 min-w-0 border-t pt-6 xl:pt-7"
            style={{ borderColor: 'var(--border)' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: 'easeOut' }}
          >
            <p className="mb-4 font-telemetry text-[10px] uppercase tracking-[0.42em]" style={{ color: 'var(--accent)' }}>
              Dark Apex — Portfolio Nº 00
            </p>
            <NameMorpher />

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <MeaningBadge />
              <span className="font-telemetry text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--muted)' }}>
                {IDENTITY.age} · {IDENTITY.degree} · {IDENTITY.college}
              </span>
            </div>

            <p className="mt-6 max-w-xl text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
              {IDENTITY.focus} — Best-in-Class Craft • Relentless Execution • High-Velocity Delivery.
              <span className="mt-1 block" style={{ fontFamily: '"Noto Sans Devanagari", sans-serif', color: 'var(--accent)' }}>
                {IDENTITY_NAME.petDevanagari}
              </span>
            </p>

            <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-1.5 border-t pt-5 sm:grid-cols-2" style={{ borderColor: 'var(--border)' }} aria-label="Summary">
              {SUMMARY.map((line, i) => (
                <li key={line} className="group flex items-baseline gap-2 text-xs" style={{ color: 'var(--text)' }}>
                  <span className="font-telemetry text-[9px] transition-transform duration-300 group-hover:translate-x-0.5" style={{ color: 'var(--accent)' }}>0{i + 1}</span>
                  <span className="transition-colors duration-300 group-hover:text-[var(--accent)]">{line}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* 03 — Dedicated 3D space */}
          <motion.div
            className="order-3 w-full min-w-0 lg:col-span-2 xl:col-span-1 xl:sticky xl:top-24 xl:self-start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease: 'easeOut' }}
          >
            <p className="mb-3 flex items-baseline justify-between gap-3 font-telemetry text-[9px] uppercase tracking-[0.3em]" style={{ color: 'var(--muted)' }}>
              <span>03 — Dedicated 3D space</span>
              <span style={{ color: 'var(--accent)' }}>Stays until toggled</span>
            </p>
            <HeroModelStage />
          </motion.div>
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-2 border-t pt-6" style={{ borderColor: 'var(--border)' }}>
          <a href="#work" className="border-b pb-1 font-telemetry text-[10px] uppercase tracking-[0.2em] transition-colors hover:text-[var(--accent)]" style={{ borderColor: 'var(--accent)', color: 'var(--text)' }}>
            Explore work ↓
          </a>
          <span aria-hidden style={{ color: 'var(--silver-dim)' }}>·</span>
          <a href="#contact" className="border-b pb-1 font-telemetry text-[10px] uppercase tracking-[0.2em] transition-colors hover:text-[var(--accent)]" style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}>
            Connect
          </a>
        </div>
      </div>
    </section>
  );
}
