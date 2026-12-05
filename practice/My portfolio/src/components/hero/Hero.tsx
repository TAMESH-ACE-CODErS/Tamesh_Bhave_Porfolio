import { motion } from 'framer-motion';
import NameMorpher from './NameMorpher';
import MeaningBadge from './MeaningBadge';
import SubBanner from './SubBanner';
import PortraitStage from './PortraitStage';
import { IDENTITY } from '../../data/portfolioData';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-40 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full opacity-25 blur-[140px]"
          style={{ background: 'var(--accent)' }}
        />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center w-full">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-display text-xl tracking-[0.35em] mb-6"
            style={{ color: 'var(--accent)' }}
          >
            DARK APEX
          </motion.p>
          <NameMorpher />
          <div className="mt-8 flex items-center gap-4">
            <MeaningBadge />
            <span className="text-xs uppercase tracking-[0.2em]" style={{ color: 'var(--muted)' }}>
              {IDENTITY.age} • {IDENTITY.degree} • {IDENTITY.college}
            </span>
          </div>
          <SubBanner />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6 }}
            className="mt-8 max-w-md text-sm leading-relaxed"
            style={{ color: 'var(--muted)' }}
          >
            {IDENTITY.focus} — architecting products, brands and intelligent systems.
          </motion.p>
        </div>
        <PortraitStage />
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.3em] z-10" style={{ color: 'var(--muted)' }}>
        scroll
      </div>
    </section>
  );
}
