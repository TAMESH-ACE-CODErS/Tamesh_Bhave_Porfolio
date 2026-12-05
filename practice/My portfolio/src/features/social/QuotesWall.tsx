import { useState, type FormEvent } from 'react';
import { ADMIN_PIN } from '../../data/portfolioData';
import { STORAGE_KEYS, readJSON, writeJSON } from '../../lib/storage';
import type { Quote } from '../../lib/types';

export default function QuotesWall() {
  const [quotes, setQuotes] = useState<Quote[]>(() => readJSON<Quote[]>(STORAGE_KEYS.quotes, []));
  const [authed, setAuthed] = useState(false);
  const [pin, setPin] = useState('');
  const [author, setAuthor] = useState('');
  const [text, setText] = useState('');

  const addQuote = (e: FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !text.trim()) return;
    const quote: Quote = { id: `q-${Date.now()}`, author: author.trim(), quote: text.trim(), createdAt: new Date().toISOString() };
    const next = [quote, ...quotes];
    setQuotes(next);
    writeJSON(STORAGE_KEYS.quotes, next);
    setAuthor('');
    setText('');
  };

  const removeQuote = (id: string) => {
    if (!authed) return;
    const next = quotes.filter((q) => q.id !== id);
    setQuotes(next);
    writeJSON(STORAGE_KEYS.quotes, next);
  };

  return (
    <section id="wall" className="max-w-7xl mx-auto px-6 pb-32 scroll-mt-24">
      <div className="rounded-3xl border p-8" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
        <h2 className="font-display text-4xl mb-6">Quotes Wall</h2>
        <form onSubmit={addQuote} className="flex flex-col md:flex-row gap-3 mb-8">
          <input required placeholder="Name" value={author} onChange={(e) => setAuthor(e.target.value)} className="flex-1 rounded-xl border px-4 py-3 text-sm" style={{ background: 'var(--bg-elev)', borderColor: 'var(--border)', color: 'var(--text)' }} />
          <input required placeholder="Quote" value={text} onChange={(e) => setText(e.target.value)} className="flex-2 rounded-xl border px-4 py-3 text-sm" style={{ background: 'var(--bg-elev)', borderColor: 'var(--border)', color: 'var(--text)' }} />
          <button type="submit" className="px-5 py-3 rounded-full text-xs uppercase tracking-[0.2em]" style={{ background: 'var(--accent)', color: 'var(--bg)' }}>
            Post
          </button>
        </form>
        <div className="flex gap-3 items-center mb-8">
          <input
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            placeholder="Admin PIN"
            type="password"
            className="w-40 rounded-xl border px-4 py-3 text-sm"
            style={{ background: 'var(--bg-elev)', borderColor: 'var(--border)', color: 'var(--text)' }}
          />
          <button
            type="button"
            onClick={() => setAuthed(pin === ADMIN_PIN)}
            className="px-5 py-3 rounded-full text-xs uppercase tracking-[0.2em] border"
            style={{ borderColor: authed ? 'var(--accent)' : 'var(--border)', color: 'var(--text)' }}
          >
            {authed ? 'Unlocked' : 'Verify PIN'}
          </button>
        </div>
        <ul className="space-y-3">
          {quotes.length === 0 && <li className="text-sm" style={{ color: 'var(--muted)' }}>No quotes yet — be the first.</li>}
          {quotes.map((q) => (
            <li key={q.id} className="flex items-center justify-between gap-4 rounded-2xl border p-4" style={{ borderColor: 'var(--border)' }}>
              <div>
                <p className="text-sm" style={{ color: 'var(--text)' }}>“{q.quote}”</p>
                <p className="mt-1 text-xs" style={{ color: 'var(--muted)' }}>— {q.author}</p>
              </div>
              {authed && (
                <button type="button" onClick={() => removeQuote(q.id)} className="text-xs uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>
                  Delete
                </button>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
