import { useState } from 'react';
import { motion } from 'framer-motion';
import { SOCIALS, type Social } from '../../data/portfolioData';

export default function SocialMatrix() {
  const [preview, setPreview] = useState<Social | null>(null);

  return (
    <section id="social" className="max-w-7xl mx-auto px-6 py-28 scroll-mt-24">
      <p className="text-xs uppercase tracking-[0.35em] mb-3" style={{ color: 'var(--accent)' }}>
        04 — Social Matrix & Contact Desk
      </p>
      <h2 className="font-display text-5xl mb-14">Connections</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {SOCIALS.map((s) => (
          <div
            key={s.id}
            className="relative rounded-3xl border p-5 transition-colors"
            style={{ background: 'var(--card)', borderColor: preview?.id === s.id ? 'var(--accent)' : 'var(--border)' }}
            onMouseEnter={() => setPreview(s)}
            onMouseLeave={() => setPreview(null)}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl" style={{ color: 'var(--accent)' }}>{s.handle}</h3>
              <span
                className="text-[10px] uppercase tracking-[0.2em] px-2 py-1 rounded-full border"
                style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
              >
                {s.category}
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>{s.preview}</p>
            {preview?.id === s.id && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-3 text-xs"
                style={{ color: 'var(--text)' }}
              >
                Previewing live activity via the ambient dock — hover the orb below, click to open {s.name}.
              </motion.p>
            )}
            <button
              type="button"
              onClick={() => window.open(s.url, '_blank', 'noopener,noreferrer')}
              className="mt-4 w-full px-3 py-2 rounded-full text-xs uppercase tracking-[0.2em] border transition-transform hover:scale-105"
              style={{ borderColor: 'var(--accent)', color: 'var(--text)' }}
            >
              Connect / Follow ↗
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
