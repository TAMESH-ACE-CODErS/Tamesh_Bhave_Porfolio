import { motion } from 'framer-motion';
import NameMorpher from './NameMorpher';
import MeaningBadge from './MeaningBadge';
import SubBanner from './SubBanner';
import PortraitStage from './PortraitStage';
import StageViewport from './StageViewport';
import { IDENTITY } from '../../data/portfolioData';

export default function Hero() {
  return (
    <section id="hero" className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-40 left-1/4 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full opacity-20 blur-[150px]"
          style={{ background: 'var(--accent)' }}
        />
        <div
          className="absolute -bottom-48 right-0 h-[30rem] w-[30rem] rounded-full opacity-10 blur-[150px]"
          style={{ background: 'var(--silver)' }}
        />
        <div
          className="reel-grid absolute inset-0 opacity-[0.18]"
          style={{
            maskImage: 'radial-gradient(ellipse 80% 70% at 50% 40%, black 10%, transparent 72%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 40%, black 10%, transparent 72%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.2fr)_minmax(0,0.95fr)] lg:gap-8">
        {/* Left — portrait / interactive stage. */}
        <motion.div
          className="order-2 w-full min-w-0 lg:order-1"
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
        >
          <p className="mb-3 font-telemetry text-[9px] uppercase tracking-[0.3em]" style={{ color: 'var(--muted)' }}>
            Stage 01 — Portrait · Tap to advance
          </p>
          <PortraitStage />
        </motion.div>

        {/* Center — identity. */}
        <div className="order-1 min-w-0 text-center lg:order-2">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-5 font-telemetry text-[10px] uppercase tracking-[0.42em]"
            style={{ color: 'var(--accent)' }}
          >
            Dark Apex — Portfolio 2026
          </motion.p>

          <NameMorpher />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-4"
          >
            <MeaningBadge />
            <span className="font-telemetry text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--muted)' }}>
              {IDENTITY.age} · {IDENTITY.degree} · {IDENTITY.college}
            </span>
          </motion.div>

          <SubBanner />

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="mx-auto mt-7 max-w-md text-sm leading-relaxed"
            style={{ color: 'var(--muted)' }}
          >
            {IDENTITY.focus} — architecting intelligent systems, 3D product experiences and high-leverage execution.
          </motion.p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <a
              href="#work"
              className="rounded-full border px-4 py-2 font-telemetry text-[10px] uppercase tracking-[0.2em]"
              style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent)', color: 'var(--text)' }}
            >
              Explore work ↓
            </a>
            <a
              href="#contact"
              className="rounded-full border px-4 py-2 font-telemetry text-[10px] uppercase tracking-[0.2em]"
              style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
            >
              Connect
            </a>
          </div>
        </div>

        {/* Right — dedicated 3D viewport. */}
        <motion.div
          className="order-3 w-full min-w-0"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: 'easeOut' }}
        >
          <StageViewport />
        </motion.div>
      </div>

      <div
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 font-telemetry text-[9px] uppercase tracking-[0.32em]"
        style={{ color: 'var(--muted)' }}
      >
        scroll
      </div>
    </section>
  );
}
