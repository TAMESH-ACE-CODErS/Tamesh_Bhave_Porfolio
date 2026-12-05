import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import Modal from '../../components/ui/Modal';
import ScriptText from '../../components/ui/ScriptText';
import { CERTIFICATES } from './certificates';

export default function Credentials() {
  const [selected, setSelected] = useState<string | null>(null);

  const selectedCert = useMemo(() => CERTIFICATES.find((c) => c.id === selected) ?? null, [selected]);

  return (
    <section id="credentials" className="max-w-7xl mx-auto px-6 py-28 scroll-mt-24">
      <p className="text-xs uppercase tracking-[0.35em] mb-3" style={{ color: 'var(--accent)' }}>
        02 — Credentials & Client Proof
      </p>
      <h2 className="font-display text-5xl mb-14">The Ledger</h2>
      {CERTIFICATES.length === 0 ? (
        <div className="rounded-3xl border p-10 text-center" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
          <p className="font-display text-3xl" style={{ color: 'var(--accent)' }}>Credentials vault awaiting archival</p>
          <p className="mt-3 text-sm" style={{ color: 'var(--muted)' }}>
            Drop certificate imagery into <code>src/assets/certificates/</code> to populate this loop.
          </p>
        </div>
      ) : (
      <div className="animate-marquee flex w-max gap-8">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex gap-8">
            {CERTIFICATES.map((c) => (
              <button
                key={`${c.id}-${copy}`}
                type="button"
                onClick={() => setSelected(c.id)}
                className="w-72 shrink-0 rounded-3xl border p-6 text-left"
                style={{ background: 'var(--card)', borderColor: 'var(--border)' }}
              >
                <img src={c.src} alt={c.title} className="w-full h-40 object-cover rounded-2xl" />
                <p className="mt-4 font-display text-2xl" style={{ color: 'var(--accent)' }}>{c.title}</p>
                <ScriptText className="block font-script text-2xl" style={{ color: 'var(--text)' }}>{c.scriptDate}</ScriptText>
              </button>
            ))}
          </div>
        ))}
      </div>
      )}
      <Modal open={!!selectedCert} onClose={() => setSelected(null)}>
        {selectedCert && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-2xl">{selectedCert.title}</h3>
              <button type="button" onClick={() => setSelected(null)} className="text-xs uppercase tracking-[0.2em]">Close</button>
            </div>
            <img src={selectedCert.src} alt={selectedCert.title} className="w-full rounded-2xl" />
            <ScriptText className="mt-4 block font-script text-3xl" style={{ color: 'var(--accent)' }}>{selectedCert.scriptDate}</ScriptText>
          </div>
        )}
      </Modal>
    </section>
  );
}
