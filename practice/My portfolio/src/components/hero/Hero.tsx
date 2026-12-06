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
    <section id="hero" className="relative overflow-hidden pt-28 pb-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        {/* Masthead */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="border-b pb-8" style={{ borderColor: 'var(--border)' }}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="min-w-0">
              <p className="mb-4 font-telemetry text-[10px] uppercase tracking-[0.42em]" style={{ color: 'var(--accent)' }}>
                Dark Apex — Portfolio Nº 00
              </p>
              <NameMorpher />
            </div>
            <div className="flex items-center gap-4 pb-2">
              <MeaningBadge />
              <span className="font-telemetry text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--muted)' }}>
                {IDENTITY.age} · {IDENTITY.degree} · {IDENTITY.college}
              </span>
            </div>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
            <p className="max-w-xl text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
              {IDENTITY.focus} — Best-in-Class Craft • Relentless Execution • High-Velocity Delivery.
              <span className="mt-1 block" style={{ fontFamily: '"Noto Sans Devanagari", sans-serif', color: 'var(--accent)' }}>
                {IDENTITY_NAME.petDevanagari}
              </span>
            </p>
            <ul className="grid grid-cols-1 gap-x-6 gap-y-1.5 sm:grid-cols-2" aria-label="Summary">
              {SUMMARY.map((line, i) => (
                <li key={line} className="flex items-baseline gap-2 text-xs" style={{ color: 'var(--text)' }}>
                  <span className="font-telemetry text-[9px]" style={{ color: 'var(--accent)' }}>0{i + 1}</span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Stage row: image left, blended 3D right */}
        <div className="grid items-start gap-10 pt-10 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:gap-14">
          <motion.div className="w-full min-w-0" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}>
            <p className="mb-3 font-telemetry text-[9px] uppercase tracking-[0.3em]" style={{ color: 'var(--muted)' }}>
              Portrait — tap to switch model
            </p>
            <PhotoStage />
          </motion.div>

          <motion.div className="w-full min-w-0 lg:pt-2" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}>
            <HeroModelStage />
          </motion.div>
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-2 border-t pt-6" style={{ borderColor: 'var(--border)' }}>
          <a href="#work" className="border-b pb-1 font-telemetry text-[10px] uppercase tracking-[0.2em]" style={{ borderColor: 'var(--accent)', color: 'var(--text)' }}>
            Explore work ↓
          </a>
          <span aria-hidden style={{ color: 'var(--silver-dim)' }}>·</span>
          <a href="#contact" className="border-b pb-1 font-telemetry text-[10px] uppercase tracking-[0.2em]" style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}>
            Connect
          </a>
        </div>
      </div>
    </section>
  );
}
