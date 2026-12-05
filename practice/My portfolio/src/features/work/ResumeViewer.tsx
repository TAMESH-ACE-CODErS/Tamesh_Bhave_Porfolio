import { useState } from 'react';
import Modal from '../../components/ui/Modal';
import { RESUME_PUBLIC_PATH } from '../../data/portfolioData';

export default function ResumeViewer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [error, setError] = useState(false);

  return (
    <Modal open={open} onClose={onClose}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-2xl">Resume — Tamesh Bhave</h3>
        <button type="button" onClick={onClose} className="text-xs uppercase tracking-[0.2em]">
          Close
        </button>
      </div>
      {error ? (
        <p className="text-sm" style={{ color: 'var(--muted)' }}>
          Resume PDF is not deployed yet — download will be available after upload to <code>{RESUME_PUBLIC_PATH}</code>.
        </p>
      ) : (
        <iframe src={RESUME_PUBLIC_PATH} title="Tamesh Bhave resume" className="w-full h-[70vh] rounded-xl border" style={{ background: '#fff' }} />
      )}
      <a
        href={RESUME_PUBLIC_PATH}
        download
        className="inline-block mt-4 px-5 py-3 rounded-full border text-xs uppercase tracking-[0.2em]"
        style={{ borderColor: 'var(--accent)', color: 'var(--text)' }}
      >
        Download PDF
      </a>
    </Modal>
  );
}
