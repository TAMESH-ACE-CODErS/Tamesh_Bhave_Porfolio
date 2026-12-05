import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import Modal from '../../components/ui/Modal';
import ScriptText from '../../components/ui/ScriptText';
import { CERTIFICATES } from './certificates';

export default function Credentials() {
  const [selected, setSelected] = useState<string | null>(null);

  const selectedCert = useMemo(() => CERTIFICATES.find((c) => c.id === selected) ?? null, [selected]);

  return (
    <section id="credentials" className="mx-auto max-w-7xl scroll-mt-28 px-6 py-28">
      <div className="mb-14 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-3 font-telemetry text-xs uppercase tracking-[0.35em]" style={{ color: 'var(--accent)' }}>
            02 — Credentials & Client Proof
          </p>
          <h2 className="font-display text-5xl">The Ledger</h2>
        </div>
        {CERTIFICATES.length > 0 && (
          <p className="font-telemetry text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--muted)' }}>
            {String(CERTIFICATES.length).padStart(2, '0')} documents · auto-indexed
          </p>
        )}
      </div>

      {CERTIFICATES.length === 0 ? (
        <div className="rounded-3xl border p-10 text-center" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
          <p className="font-display text-3xl" style={{ color: 'var(--accent)' }}>
            Credentials vault awaiting archival
          </p>
          <p className="mt-3 text-sm" style={{ color: 'var(--muted)' }}>
            Drop certificate imagery into <code>src/assets/certificates/</code> to populate this loop.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden">
          <div className="animate-marquee flex w-max gap-6 hover:[animation-play-state:paused]">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex gap-6" aria-hidden={copy === 1 ? true : undefined}>
                {CERTIFICATES.map((cert) => (
                  <motion.button
                    key={`${cert.id}-${copy}`}
                    type="button"
                    tabIndex={copy === 1 ? -1 : undefined}
                    onClick={() => setSelected(cert.id)}
                    whileHover={{ y: -5 }}
                    className="w-72 shrink-0 rounded-3xl border p-4 text-left"
                    style={{ background: 'var(--card)', borderColor: 'var(--border)' }}
                  >
                    <div
                      className="relative h-40 overflow-hidden rounded-2xl border"
                      style={{ borderColor: 'var(--border)', background: 'var(--bg-elev)' }}
                    >
                      <img
                        src={cert.src}
                        alt={cert.title}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                      <span
                        className="absolute left-2 top-2 rounded-full border px-2 py-0.5 font-telemetry text-[8px] uppercase tracking-[0.16em] backdrop-blur-sm"
                        style={{
                          borderColor: 'var(--border)',
                          background: 'var(--nav-bg)',
                          color: 'var(--accent)',
                        }}
                      >
                        {cert.category}
                      </span>
                    </div>
                    <p className="mt-4 line-clamp-2 font-display text-xl leading-tight" style={{ color: 'var(--text)' }}>
                      {cert.title}
                    </p>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <ScriptText className="block font-script text-xl" style={{ color: 'var(--muted)' }}>
                        {cert.scriptDate}
                      </ScriptText>
                      <span className="font-telemetry text-[9px] uppercase tracking-[0.16em]" style={{ color: 'var(--accent)' }}>
                        Open ↗
                      </span>
                    </div>
                  </motion.button>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      <Modal open={!!selectedCert} onClose={() => setSelected(null)}>
        {selectedCert && (
          <div>
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <p className="font-telemetry text-[9px] uppercase tracking-[0.22em]" style={{ color: 'var(--accent)' }}>
                  {selectedCert.category}
                </p>
                <h3 className="mt-1 font-display text-2xl">{selectedCert.title}</h3>
              </div>
              <button type="button" onClick={() => setSelected(null)} className="text-xs uppercase tracking-[0.2em]">
                Close
              </button>
            </div>
            <img
              src={selectedCert.src}
              alt={selectedCert.title}
              className="w-full rounded-2xl border"
              style={{ borderColor: 'var(--border)' }}
            />
            <ScriptText className="mt-4 block font-script text-3xl" style={{ color: 'var(--accent)' }}>
              {selectedCert.scriptDate}
            </ScriptText>
          </div>
        )}
      </Modal>
    </section>
  );
}
