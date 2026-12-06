import { useMemo, useState, type FormEvent } from 'react';
import { STORAGE_KEYS, readJSON, writeJSON } from '../../lib/storage';
import type { Quote } from '../../lib/types';
import { postToSheets, useSheetTab } from '../../hooks/useSheetsDatabase';

export default function QuotesWall() {
  const { rows } = useSheetTab('Quotes_Ticker');
  const [localQuotes, setLocalQuotes] = useState<Quote[]>(() => readJSON<Quote[]>(STORAGE_KEYS.quotes, []));
  const [author, setAuthor] = useState('');
  const [text, setText] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const quotes = useMemo(() => {
    const sheet: Quote[] = (rows || []).filter((q) => q.quote && q.approved !== false).map((q, i) => ({ id: q.id || `sq-${i}`, author: q.author || 'Anonymous', quote: q.quote, createdAt: q.createdAt || new Date().toISOString(), approved: q.approved !== false, source: 'sheet' }));
    return sheet.length > 0 ? sheet : localQuotes;
  }, [rows, localQuotes]);

  const addQuote = async (e: FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !text.trim()) return;
    const quote: Quote = { id: `q-${Date.now()}`, author: author.trim(), quote: text.trim(), createdAt: new Date().toISOString(), approved: false, source: 'local' };
    const next = [quote, ...localQuotes];
    setLocalQuotes(next);
    writeJSON(STORAGE_KEYS.quotes, next);
    setStatus('sending');
    const res = await postToSheets('submit_quote', { author: quote.author, quote: quote.quote, approved: false, createdAt: quote.createdAt });
    setStatus(res.ok ? 'sent' : 'error');
    setAuthor('');
    setText('');
  };

  return (
    <section id="wall" className="max-w-7xl mx-auto px-6 pb-32 scroll-mt-24">
      <div className="border-t py-8" style={{ borderColor: 'var(--border)' }}>
        <h2 className="font-display text-4xl mb-6">Quotes Wall</h2>
        <form onSubmit={addQuote} className="flex flex-col md:flex-row gap-3 mb-4">
          <input required placeholder="Name" value={author} onChange={(e) => setAuthor(e.target.value)} className="flex-1 rounded-xl border px-4 py-3 text-sm" style={{ background: 'var(--bg-elev)', borderColor: 'var(--border)', color: 'var(--text)' }} />
          <input required placeholder="Quote" value={text} onChange={(e) => setText(e.target.value)} className="flex-2 rounded-xl border px-4 py-3 text-sm" style={{ background: 'var(--bg-elev)', borderColor: 'var(--border)', color: 'var(--text)' }} />
          <button type="submit" className="px-5 py-3 rounded-full text-xs uppercase tracking-[0.2em]" style={{ background: 'var(--accent)', color: 'var(--bg)' }}>
            {status === 'sending' ? 'Posting…' : 'Post'}
          </button>
        </form>
        <p className="mb-6 font-telemetry text-[10px] uppercase tracking-[0.18em]" style={{ color: 'var(--muted)' }}>
          {status === 'sent' ? 'Submitted to Google Sheets (pending approval).' : status === 'error' ? 'Saved locally; Sheets sync unavailable.' : 'Posts are submitted to Google Sheets for moderation/approval.'}
        </p>
        <ul className="space-y-3">
          {quotes.length === 0 && <li className="text-sm" style={{ color: 'var(--muted)' }}>No quotes yet — be the first.</li>}
          {quotes.map((q) => (
            <li key={q.id} className="flex items-center justify-between gap-4 border-t py-4" style={{ borderColor: 'var(--border)' }}>
              <div>
                <p className="text-sm" style={{ color: 'var(--text)' }}>“{q.quote}”</p>
                <p className="mt-1 text-xs" style={{ color: 'var(--muted)' }}>— {q.author}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
