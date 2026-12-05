import { useState, type FormEvent } from 'react';
import { CONTACT, SHEETS_WEBHOOK_URL } from '../../data/portfolioData';
import { STORAGE_KEYS, readJSON, writeJSON } from '../../lib/storage';
import { exportInquiryToXlsx, sendInquiryToSheetsWebhook } from '../../lib/xlsxExport';
import type { Inquiry } from '../../lib/types';

const EMPTY_FORM = { name: '', email: '', phone: '', budget: '', message: '' };

export default function ContactDesk() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle');

  const update =
    (key: keyof typeof EMPTY_FORM) =>
    (e: { target: { value: string } }) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const inquiry: Inquiry = {
      id: `inq-${Date.now()}`,
      ...form,
      createdAt: new Date().toISOString(),
    };
    setStatus('sending');
    exportInquiryToXlsx(inquiry);
    await sendInquiryToSheetsWebhook(SHEETS_WEBHOOK_URL || undefined, inquiry);
    writeJSON(STORAGE_KEYS.inquiries, [...readJSON<Inquiry[]>(STORAGE_KEYS.inquiries, []), inquiry]);
    setStatus('done');
  };

  return (
    <section id="contact" className="max-w-7xl mx-auto px-6 py-28 scroll-mt-28">
      <p className="text-xs uppercase tracking-[0.35em] mb-3" style={{ color: 'var(--accent)' }}>
        Contact Desk — Excel & Sheets Sync
      </p>
      <h2 className="font-display text-5xl mb-14">Let’s Architect Something</h2>
      <div className="grid lg:grid-cols-2 gap-12">
        <form
          className="rounded-3xl border p-8 space-y-5"
          style={{ background: 'var(--card)', borderColor: 'var(--border)' }}
          onSubmit={handleSubmit}
        >
          {status === 'done' && (
            <p className="text-sm" style={{ color: 'var(--accent)' }}>
              Inquiry received — .xlsx exported and queued to the Google Sheet ledger.
            </p>
          )}
          <label className="block text-xs uppercase tracking-[0.2em] mb-2" style={{ color: 'var(--muted)' }}>
            Name
          </label>
          <input required value={form.name} onChange={update('name')} className="w-full rounded-xl border px-4 py-3 text-sm" style={{ background: 'var(--bg-elev)', borderColor: 'var(--border)', color: 'var(--text)' }} />

          <label className="block text-xs uppercase tracking-[0.2em] mb-2" style={{ color: 'var(--muted)' }}>
            Email
          </label>
          <input required type="email" value={form.email} onChange={update('email')} className="w-full rounded-xl border px-4 py-3 text-sm" style={{ background: 'var(--bg-elev)', borderColor: 'var(--border)', color: 'var(--text)' }} />

          <label className="block text-xs uppercase tracking-[0.2em] mb-2" style={{ color: 'var(--muted)' }}>
            Budget / Timeline
          </label>
          <input value={form.budget} onChange={update('budget')} className="w-full rounded-xl border px-4 py-3 text-sm" style={{ background: 'var(--bg-elev)', borderColor: 'var(--border)', color: 'var(--text)' }} />

          <label className="block text-xs uppercase tracking-[0.2em] mb-2" style={{ color: 'var(--muted)' }}>
            Message
          </label>
          <textarea required rows={5} value={form.message} onChange={update('message')} className="w-full rounded-xl border px-4 py-3 text-sm" style={{ background: 'var(--bg-elev)', borderColor: 'var(--border)', color: 'var(--text)' }} />

          <button
            type="submit"
            disabled={status === 'sending'}
            className="w-full px-5 py-3 rounded-full text-xs uppercase tracking-[0.2em]"
            style={{ background: 'var(--accent)', color: 'var(--bg)', opacity: status === 'sending' ? 0.6 : 1 }}
          >
            {status === 'sending' ? 'Transmitting…' : 'Send Inquiry'}
          </button>
        </form>

        <div className="space-y-6">
          <div className="rounded-3xl border p-8" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
            <h3 className="font-display text-3xl mb-4">Direct Lines</h3>
            <a href={`mailto:${CONTACT.email}`} className="block text-sm mb-2" style={{ color: 'var(--text)' }}>{CONTACT.email}</a>
            <a href={`mailto:${CONTACT.emailSecondary}`} className="block text-sm mb-4" style={{ color: 'var(--muted)' }}>{CONTACT.emailSecondary}</a>
            <a href={CONTACT.whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-block px-5 py-3 rounded-full text-xs uppercase tracking-[0.2em]" style={{ background: 'var(--accent)', color: 'var(--bg)' }}>
              WhatsApp {CONTACT.whatsappDisplay}
            </a>
          </div>
          <div className="rounded-3xl border p-8" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
            <h3 className="font-display text-3xl mb-2">Moderated Quotes Wall</h3>
            <p className="text-sm mb-4" style={{ color: 'var(--muted)' }}>Share a word from builders, clients and gym-goers.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
