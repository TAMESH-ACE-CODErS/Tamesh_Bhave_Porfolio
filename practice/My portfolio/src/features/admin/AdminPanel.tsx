import { useState, type ChangeEvent, type FormEvent } from 'react';
import { readJSON, writeJSON, STORAGE_KEYS } from '../../lib/storage';
import { SHEETS_WEBHOOK_URL } from '../../data/portfolioData';
import type { Quote } from '../../lib/types';

const ADMIN_PIN = '200516';

const GREEK_MAP: Record<string, string> = {
  A: 'Α', B: 'Β', C: 'Χ', D: 'Δ', E: 'Ε', G: 'Γ', H: 'Η', I: 'Ι', K: 'Κ', L: 'Λ',
  M: 'Μ', N: 'Ν', O: 'Ο', P: 'Π', R: 'Ρ', S: 'Σ', T: 'Τ', X: 'Χ', Y: 'Υ', Z: 'Ζ',
};

const toGreek = (phrase: string): string =>
  phrase
    .toUpperCase()
    .split('')
    .map((ch) => GREEK_MAP[ch] ?? ch)
    .join('');

const GREEK_HINT = toGreek('Your bank PIN');

interface AdminPanelProps {
  onExit: () => void;
}

export default function AdminPanel({ onExit }: AdminPanelProps) {
  const [pin, setPin] = useState('');
  const [masked, setMasked] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [hintOpen, setHintOpen] = useState(false);
  const [quotes, setQuotes] = useState<Quote[]>(() => readJSON<Quote[]>(STORAGE_KEYS.quotes, []));
  const [syncState, setSyncState] = useState<'idle' | 'syncing' | 'synced' | 'failed'>('idle');

  const maskedValue = masked;

  const onPinChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPin(value);
    setMasked(value
      .split('')
      .map(() => '•')
      .join(''));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (pin === ADMIN_PIN) {
      setUnlocked(true);
      return;
    }
    setUnlocked(false);
  };

  const pushQuote = async (quote: Quote) => {
    if (!SHEETS_WEBHOOK_URL) return;
    try {
      await fetch(SHEETS_WEBHOOK_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify({ kind: 'quote', quote }),
      });
      setSyncState('synced');
    } catch {
      setSyncState('failed');
    }
  };

  const syncAll = async () => {
    setSyncState('syncing');
    for (const quote of quotes) {
      await pushQuote(quote);
    }
    setSyncState('synced');
  };

  if (!unlocked) {
    return (
      <section className="mx-auto max-w-2xl scroll-mt-28 px-6 py-32">
        <div className="border-t pt-10">
          <p className="mb-3 font-telemetry text-xs uppercase tracking-[0.35em]" style={{ color: 'var(--accent)' }}>
            09 — Private Control Room
          </p>
          <h2 className="font-display text-4xl">Admin</h2>
          <p className="mt-4 text-sm" style={{ color: 'var(--muted)' }}>
            Secret key entry — masked. Only the exact key may unlock this room.
          </p>
          <form onSubmit={submit} className="mt-8 space-y-4">
            <label className="block font-telemetry text-[10px] uppercase tracking-[0.28em]" style={{ color: 'var(--muted)' }}>
              Secret
              <input
                type="text"
                inputMode="text"
                autoComplete="off"
                value={maskedValue}
                onChange={onPinChange}
                className="mt-2 w-full rounded-xl border bg-transparent px-4 py-3 font-telemetry text-sm outline-none"
                style={{ borderColor: 'var(--border)', color: 'var(--text)' }}
              />
            </label>
            <div className="flex flex-wrap gap-3">
              <button type="submit" className="border px-5 py-2.5 font-telemetry text-[10px] uppercase tracking-[0.2em] transition-colors hover:border-[var(--accent)]" style={{ borderColor: 'var(--accent)', color: 'var(--text)' }}>
                Unlock
              </button>
              <button type="button" onClick={() => setHintOpen((v) => !v)} className="border px-5 py-2.5 font-telemetry text-[10px] uppercase tracking-[0.2em] transition-colors hover:border-[var(--accent)]" style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}>
                {hintOpen ? 'Hide hint' : 'Request hint'}
              </button>
            </div>
          </form>
          {hintOpen ? (
            <p className="mt-6 font-display text-2xl" style={{ color: 'var(--accent)' }}>
              {GREEK_HINT}
            </p>
          ) : null}
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-5xl scroll-mt-28 px-6 py-32">
      <div className="flex flex-wrap items-baseline justify-between gap-4 border-t pt-10" style={{ borderColor: 'var(--border)' }}>
        <div>
          <p className="mb-3 font-telemetry text-xs uppercase tracking-[0.35em]" style={{ color: 'var(--accent)' }}>
            09 — Private Control Room
          </p>
          <h2 className="font-display text-4xl">Admin</h2>
        </div>
        <button
          type="button"
          onClick={onExit}
          className="border px-4 py-2 font-telemetry text-[10px] uppercase tracking-[0.2em] transition-colors hover:border-[var(--accent)]"
          style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
        >
          Exit
        </button>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="border-t pt-6">
          <p className="font-telemetry text-[10px] uppercase tracking-[0.28em]" style={{ color: 'var(--accent)' }}>Quotes</p>
          <p className="mt-2 text-sm" style={{ color: 'var(--muted)' }}>{quotes.length} records in local ledger.</p>
          <button type="button" onClick={syncAll} disabled={syncState === 'syncing'} className="mt-4 border px-4 py-2 font-telemetry text-[10px] uppercase tracking-[0.2em] transition-colors hover:border-[var(--accent)] disabled:opacity-50" style={{ borderColor: 'var(--accent)', color: 'var(--text)' }}>
            {syncState === 'syncing' ? 'Syncing…' : syncState === 'synced' ? 'Synced ✓' : syncState === 'failed' ? 'Sync failed' : 'Sync to Sheets'}
          </button>
        </div>
        <div className="border-t pt-6">
          <p className="font-telemetry text-[10px] uppercase tracking-[0.28em]" style={{ color: 'var(--accent)' }}>Portfolio / Books / Logs</p>
          <p className="mt-2 text-sm" style={{ color: 'var(--muted)' }}>Static source of truth — Google Sheets webhook push target configured via VITE_SHEETS_WEBHOOK_URL.</p>
          <button
            type="button"
            onClick={() => {
              setSyncState('idle');
              void navigator.clipboard?.writeText(SHEETS_WEBHOOK_URL).catch(() => undefined);
            }}
            className="mt-4 border px-4 py-2 font-telemetry text-[10px] uppercase tracking-[0.2em] transition-colors hover:border-[var(--accent)]"
            style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
          >
            Sheets endpoint
          </button>
        </div>
      </div>
    </section>
  );
}
