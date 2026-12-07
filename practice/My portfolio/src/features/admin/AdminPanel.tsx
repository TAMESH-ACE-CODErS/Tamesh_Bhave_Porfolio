import { useMemo, useState } from 'react';
import { getSheetsConfig, postToSheets, setSheetsConfig, useSheetsDatabase } from '../../hooks/useSheetsDatabase';
import type { Quote } from '../../lib/types';
import { readJSON, STORAGE_KEYS, writeJSON } from '../../lib/storage';

const ADMIN_PIN = '200516';

const GREEK_MAP: Record<string, string> = {
  A: 'Α', B: 'Β', C: 'Ξ', D: 'Δ', E: 'Ε', G: 'Γ', H: 'Η', I: 'Ι', K: 'Κ', L: 'Λ',
  M: 'Μ', N: 'Ν', O: 'Ο', P: 'Π', R: 'Ρ', S: 'Σ', T: 'Τ', U: 'Υ', X: 'Χ', Y: 'Ψ', Z: 'Ζ',
};
const toGreek = (phrase: string): string => phrase.toUpperCase().split('').map((ch) => GREEK_MAP[ch] ?? ch).join('');
const GREEK_HINT = toGreek('YOUR BANK PIN');

interface AdminPanelProps { onExit: () => void; }

export default function AdminPanel({ onExit }: AdminPanelProps) {
  const { data, source, lastSyncAt, refresh } = useSheetsDatabase();
  const [pin, setPin] = useState('');
  const [masked, setMasked] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [hintOpen, setHintOpen] = useState(false);
  const cfg = getSheetsConfig();
  const [apiUrl, setApiUrl] = useState(cfg.apiUrl);
  const [token, setToken] = useState(cfg.token);
  const [status, setStatus] = useState<string>('');
  const [quotes, setQuotes] = useState<Quote[]>(() => readJSON<Quote[]>(STORAGE_KEYS.quotes, []));

  const [book, setBook] = useState({ title: '', author: '', category: 'self-development', status: 'Completed', takeaway: '', significance: '', coverUrl: '', readerUrl: '' });
  const [log, setLog] = useState({ title: '', category: 'Sanctuary', description: '', url: '', date: '' });

  const onPinChange = (e: { target: { value: string } }) => {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 6);
    setPin(digits);
    setMasked('•'.repeat(digits.length));
    if (digits.length === 6) setUnlocked(digits === ADMIN_PIN);
  };

  const saveConfig = () => {
    setSheetsConfig({ apiUrl, token });
    setStatus('Saved Apps Script URL + token locally. Live sync will use them.');
    void refresh(true);
  };

  const approveQuote = async (q: Quote) => {
    const res = await postToSheets('approve_quote', { id: q.id, author: q.author, quote: q.quote, approved: true });
    setStatus(res.ok ? 'Quote approved/pushed to Sheets.' : `Approve failed: ${res.error}`);
  };

  const pushLocalQuote = async (q: Quote) => {
    const res = await postToSheets('upsert_quote', { ...q, approved: q.approved ?? true });
    if (res.ok) {
      const next = quotes.map((x) => x.id === q.id ? { ...x, approved: true } : x);
      setQuotes(next); writeJSON(STORAGE_KEYS.quotes, next);
    }
    setStatus(res.ok ? 'Quote synced to Sheets.' : `Sync failed: ${res.error}`);
  };

  const addBook = async () => {
    if (!book.title.trim()) return;
    const res = await postToSheets('upsert_book', { ...book });
    setStatus(res.ok ? 'Book pushed to Google Sheets (Books_Library).' : `Book push failed: ${res.error}`);
    if (res.ok) setBook({ title: '', author: '', category: 'self-development', status: 'Completed', takeaway: '', significance: '', coverUrl: '', readerUrl: '' });
  };

  const addLog = async () => {
    if (!log.title.trim()) return;
    const res = await postToSheets('upsert_sanctuary_log', { ...log });
    setStatus(res.ok ? 'Sanctuary log pushed to Google Sheets.' : `Log push failed: ${res.error}`);
    if (res.ok) setLog({ title: '', category: 'Sanctuary', description: '', url: '', date: '' });
  };

  const pendingSheetQuotes = useMemo(() => (data.Quotes_Ticker || []).filter((q) => q.quote && q.approved === false), [data.Quotes_Ticker]);

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="mb-8 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] mb-2" style={{ color: 'var(--accent)' }}>Secret Admin</p>
          <h1 className="font-display text-4xl">Sheets Sync Console</h1>
          <p className="mt-2 text-sm" style={{ color: 'var(--muted)' }}>Automatic Google Sheets + Apps Script sync for quotes, books, sanctuary logs, shipped projects, and admin config.</p>
        </div>
        <button onClick={onExit} className="px-4 py-2 rounded-full text-xs border" style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}>Exit</button>
      </div>

      <div className="rounded-2xl border p-6" style={{ borderColor: 'var(--border)', background: 'var(--bg-elev)' }}>
        <label className="block text-xs uppercase tracking-[0.2em] mb-2" style={{ color: 'var(--muted)' }}>Enter 6-digit PIN</label>
        <div className="flex items-center gap-3">
          <input value={pin} onChange={onPinChange} inputMode="numeric" maxLength={6} className="w-48 rounded-xl border px-4 py-3 text-sm tracking-[0.4em]" style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }} placeholder="••••••" />
          <span className="text-xs" style={{ color: 'var(--muted)' }}>{masked || 'PIN masked'}</span>
          <button onClick={() => setHintOpen((v) => !v)} className="text-xs underline" style={{ color: 'var(--accent)' }}>Forgot PIN?</button>
        </div>
        {hintOpen && <p className="mt-3 text-sm" style={{ color: 'var(--muted)' }}>Hint (Greek script): <span style={{ color: 'var(--text)' }}>{GREEK_HINT}</span></p>}

        {unlocked ? (
          <div className="mt-8 space-y-8">
            <div className="grid gap-4 md:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-xs uppercase tracking-[0.2em]" style={{ color: 'var(--muted)' }}>Apps Script Web App URL (VITE_SHEETS_API_URL)</span>
                <input value={apiUrl} onChange={(e) => setApiUrl(e.target.value)} className="w-full rounded-xl border px-4 py-3 text-sm" style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }} placeholder="https://script.google.com/macros/s/.../exec" />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs uppercase tracking-[0.2em]" style={{ color: 'var(--muted)' }}>Write token (stored locally)</span>
                <input value={token} onChange={(e) => setToken(e.target.value)} className="w-full rounded-xl border px-4 py-3 text-sm" style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }} placeholder="optional secret token" />
              </label>
            </div>
            <div className="flex flex-wrap gap-3">
              <button onClick={saveConfig} className="px-5 py-3 rounded-full text-xs uppercase tracking-[0.2em]" style={{ background: 'var(--accent)', color: 'var(--bg)' }}>Save / Connect</button>
              <button onClick={() => { void refresh(true); setStatus('Refreshing sheets...'); }} className="px-5 py-3 rounded-full text-xs uppercase tracking-[0.2em] border" style={{ borderColor: 'var(--border)', color: 'var(--text)' }}>Refresh now</button>
              <span className="self-center font-telemetry text-[10px] uppercase tracking-[0.18em]" style={{ color: 'var(--muted)' }}>{source} {lastSyncAt ? `· ${new Date(lastSyncAt).toLocaleTimeString()}` : ''}</span>
            </div>
            {status && <p className="text-sm" style={{ color: 'var(--accent)' }}>{status}</p>}

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="border-t pt-6" style={{ borderColor: 'var(--border)' }}>
                <h2 className="font-display text-2xl mb-3">Add / Upsert Book (Books_Library)</h2>
                <div className="grid gap-3">
                  <input placeholder="Title" value={book.title} onChange={(e) => setBook({ ...book, title: e.target.value })} className="rounded-xl border px-4 py-3 text-sm" style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }} />
                  <input placeholder="Author" value={book.author} onChange={(e) => setBook({ ...book, author: e.target.value })} className="rounded-xl border px-4 py-3 text-sm" style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }} />
                  <input placeholder="Category (self-development / comic-story)" value={book.category} onChange={(e) => setBook({ ...book, category: e.target.value })} className="rounded-xl border px-4 py-3 text-sm" style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }} />
                  <input placeholder="Reader_Content_Or_PDF_URL" value={book.readerUrl} onChange={(e) => setBook({ ...book, readerUrl: e.target.value })} className="rounded-xl border px-4 py-3 text-sm" style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }} />
                  <input placeholder="Cover URL (optional)" value={book.coverUrl} onChange={(e) => setBook({ ...book, coverUrl: e.target.value })} className="rounded-xl border px-4 py-3 text-sm" style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }} />
                  <textarea placeholder="Takeaway / significance" value={book.takeaway} onChange={(e) => setBook({ ...book, takeaway: e.target.value })} className="rounded-xl border px-4 py-3 text-sm" style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }} />
                  <button onClick={addBook} className="justify-self-start px-5 py-3 rounded-full text-xs uppercase tracking-[0.2em]" style={{ background: 'var(--accent)', color: 'var(--bg)' }}>Push book</button>
                </div>
              </div>

              <div className="border-t pt-6" style={{ borderColor: 'var(--border)' }}>
                <h2 className="font-display text-2xl mb-3">Push Sanctuary Log (Sanctuary_Logs)</h2>
                <div className="grid gap-3">
                  <input placeholder="Title" value={log.title} onChange={(e) => setLog({ ...log, title: e.target.value })} className="rounded-xl border px-4 py-3 text-sm" style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }} />
                  <input placeholder="Category" value={log.category} onChange={(e) => setLog({ ...log, category: e.target.value })} className="rounded-xl border px-4 py-3 text-sm" style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }} />
                  <input placeholder="URL" value={log.url} onChange={(e) => setLog({ ...log, url: e.target.value })} className="rounded-xl border px-4 py-3 text-sm" style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }} />
                  <textarea placeholder="Description" value={log.description} onChange={(e) => setLog({ ...log, description: e.target.value })} className="rounded-xl border px-4 py-3 text-sm" style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }} />
                  <button onClick={addLog} className="justify-self-start px-5 py-3 rounded-full text-xs uppercase tracking-[0.2em]" style={{ background: 'var(--accent)', color: 'var(--bg)' }}>Push log</button>
                </div>
              </div>
            </div>

            <div className="border-t pt-6" style={{ borderColor: 'var(--border)' }}>
              <h2 className="font-display text-2xl mb-3">Pending / Local Quotes</h2>
              <ul className="space-y-3">
                {pendingSheetQuotes.map((q, i) => (
                  <li key={q.id || i} className="flex flex-wrap items-center justify-between gap-3 border-t py-3" style={{ borderColor: 'var(--border)' }}>
                    <span className="min-w-0 text-sm" style={{ color: 'var(--text)' }}>“{q.quote}” — {q.author}</span>
                    <button onClick={() => approveQuote({ id: q.id || `q-${i}`, author: q.author, quote: q.quote, createdAt: q.createdAt || new Date().toISOString() })} className="shrink-0 px-4 py-2 rounded-full text-xs uppercase tracking-[0.2em]" style={{ background: 'var(--accent)', color: 'var(--bg)' }}>Approve</button>
                  </li>
                ))}
                {quotes.map((q) => (
                  <li key={q.id} className="flex flex-wrap items-center justify-between gap-3 border-t py-3" style={{ borderColor: 'var(--border)' }}>
                    <span className="min-w-0 text-sm" style={{ color: 'var(--text)' }}>“{q.quote}” — {q.author} <span style={{ color: 'var(--muted)' }}>(local)</span></span>
                    <button onClick={() => pushLocalQuote(q)} className="shrink-0 px-4 py-2 rounded-full text-xs uppercase tracking-[0.2em]" style={{ background: 'var(--accent)', color: 'var(--bg)' }}>Sync</button>
                  </li>
                ))}
                {pendingSheetQuotes.length === 0 && quotes.length === 0 && <li className="text-sm" style={{ color: 'var(--muted)' }}>No pending quotes.</li>}
              </ul>
            </div>

            <div className="border-t pt-6" style={{ borderColor: 'var(--border)' }}>
              <h2 className="font-display text-2xl mb-3">Live Tab Counts</h2>
              <div className="flex flex-wrap gap-3 font-telemetry text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--muted)' }}>
                <span className="border px-3 py-2" style={{ borderColor: 'var(--border)' }}>Quotes: {data.Quotes_Ticker.length}</span>
                <span className="border px-3 py-2" style={{ borderColor: 'var(--border)' }}>Books: {data.Books_Library.length}</span>
                <span className="border px-3 py-2" style={{ borderColor: 'var(--border)' }}>Sanctuary: {data.Sanctuary_Logs.length}</span>
                <span className="border px-3 py-2" style={{ borderColor: 'var(--border)' }}>Projects: {data.Projects_Shipped.length}</span>
                <span className="border px-3 py-2" style={{ borderColor: 'var(--border)' }}>Config: {data.Admin_Config.length}</span>
              </div>
            </div>
          </div>
        ) : (
          <p className="mt-4 text-sm" style={{ color: 'var(--muted)' }}>Enter PIN to unlock sync controls.</p>
        )}
      </div>
    </section>
  );
}
