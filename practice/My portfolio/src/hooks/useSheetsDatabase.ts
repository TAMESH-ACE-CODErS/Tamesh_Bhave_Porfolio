import { useCallback, useEffect, useMemo, useState } from 'react';
import { SHEETS_API_URL, SHEETS_SPREADSHEET_ID } from '../data/portfolioData';
import type { AdminConfigRow, BookRow, ProjectRow, QuoteRow, SanctuaryLogRow, SheetTab } from '../lib/types';

type Row = Record<string, unknown>;
type SheetData = {
  Quotes_Ticker: QuoteRow[];
  Books_Library: BookRow[];
  Sanctuary_Logs: SanctuaryLogRow[];
  Projects_Shipped: ProjectRow[];
  Admin_Config: AdminConfigRow[];
};

const TABS: SheetTab[] = ['Quotes_Ticker', 'Books_Library', 'Sanctuary_Logs', 'Projects_Shipped', 'Admin_Config'];
const CACHE_KEY = 'tamesh_sheets_db_v1';
const CACHE_TTL = 5 * 60 * 1000;
const POLL_MS = 60 * 1000;
const API_URL_KEY = 'tamesh_sheets_api_url';
const TOKEN_KEY = 'tamesh_sheets_write_token';

const EMPTY: SheetData = {
  Quotes_Ticker: [],
  Books_Library: [],
  Sanctuary_Logs: [],
  Projects_Shipped: [],
  Admin_Config: [],
};

let memory: { at: number; data: SheetData; source: 'cache' | 'sheets' | 'fallback' } | null = null;
const listeners = new Set<() => void>();
let poller: number | null = null;
let inflight: Promise<void> | null = null;

function readLocalConfig() {
  if (typeof window === 'undefined') return { apiUrl: SHEETS_API_URL, token: '' };
  const apiUrl = (localStorage.getItem(API_URL_KEY) || SHEETS_API_URL || '').trim();
  const token = (localStorage.getItem(TOKEN_KEY) || '').trim();
  return { apiUrl, token };
}

export function getSheetsConfig() { return readLocalConfig(); }
export function setSheetsConfig(next: { apiUrl?: string; token?: string }) {
  if (typeof window === 'undefined') return;
  if (typeof next.apiUrl === 'string') localStorage.setItem(API_URL_KEY, next.apiUrl.trim());
  if (typeof next.token === 'string') localStorage.setItem(TOKEN_KEY, next.token.trim());
}

function notify() { listeners.forEach((l) => l()); }

function readCache(): { at: number; data: SheetData } | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { at: number; data: SheetData };
    if (!parsed?.at || !parsed?.data) return null;
    return parsed;
  } catch { return null; }
}

function writeCache(data: SheetData) {
  try { localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data })); } catch { /* noop */ }
}

function normKey(key: string) {
  return key.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
}

function normalizeRow(row: Row): Row {
  const out: Row = {};
  for (const [k, v] of Object.entries(row)) out[normKey(k)] = v;
  return out;
}

function asBool(v: unknown) {
  if (typeof v === 'boolean') return v;
  const s = String(v ?? '').trim().toLowerCase();
  return s === 'true' || s === 'yes' || s === '1' || s === 'approved';
}

function asText(v: unknown) { return String(v ?? '').trim(); }

function parseGviz(text: string): Row[] {
  const m = text.match(/google\.visualization\.Query\.setResponse\(([\s\S]*?)\);?\s*$/);
  if (!m) return [];
  const json = JSON.parse(m[1]) as { table?: { cols?: Array<{ label?: string }>; rows?: Array<{ c?: Array<{ v?: unknown; f?: string } | null> }> } };
  const cols = (json.table?.cols || []).map((c, i) => normKey(c.label || `col_${i}`));
  const rows = json.table?.rows || [];
  return rows.map((r) => {
    const out: Row = {};
    cols.forEach((col, i) => { const cell = r.c?.[i]; out[col] = cell?.v ?? cell?.f ?? ''; });
    return out;
  }).filter((r) => Object.values(r).some((v) => asText(v) !== ''));
}

async function fetchGvizTab(tab: SheetTab): Promise<Row[]> {
  const url = `https://docs.google.com/spreadsheets/d/${SHEETS_SPREADSHEET_ID}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent(tab)}`;
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) throw new Error(`gviz ${tab} ${res.status}`);
  const text = await res.text();
  return parseGviz(text);
}

async function fetchApiAll(apiUrl: string): Promise<Partial<SheetData> | null> {
  const clean = apiUrl.trim().replace(/\/+$/, '');
  if (!clean) return null;
  try {
    const res = await fetch(`${clean}${clean.includes('?') ? '&' : '?'}action=readAll`, { method: 'GET' });
    if (!res.ok) return null;
    const json = await res.json() as any;
    // Accept either {ok,data:{...}} or direct tab map
    const data = (json?.data && typeof json.data === 'object') ? json.data : json;
    if (!data || typeof data !== 'object') return null;
    return data as Partial<SheetData>;
  } catch {
    // Apps Script often needs no-cors from browser for simple GETs; gviz is our reliable public read fallback.
    return null;
  }
}

function mapQuotes(rows: Row[]): QuoteRow[] {
  return rows.map((r, i) => {
    const n = normalizeRow(r);
    return {
      id: asText(n.id || n.quote_id || `q-${i}`),
      author: asText(n.author || n.name || n.by || 'Anonymous'),
      quote: asText(n.quote || n.text || n.message || n.content),
      approved: asBool(n.approved ?? n.status === 'approved' ?? true),
      featured: asBool(n.featured),
      createdAt: asText(n.created_at || n.date || n.timestamp) || undefined,
    };
  }).filter((q) => q.quote.length > 0);
}

function mapBooks(rows: Row[]): BookRow[] {
  return rows.map((r, i) => {
    const n = normalizeRow(r);
    return {
      id: asText(n.id || `b-${i}`),
      title: asText(n.title || n.book || n.name),
      author: asText(n.author || n.writer || 'Unknown'),
      category: asText(n.category || n.type || n.shelf),
      status: asText(n.status || n.reading_status),
      takeaway: asText(n.takeaway || n.lesson || n.notes),
      significance: asText(n.significance || n.why || n.impact),
      coverUrl: asText(n.cover_url || n.cover || n.image || n.image_url),
      readerUrl: asText(n.reader_content_or_pdf_url || n.reader_url || n.pdf_url || n.url || n.link),
      order: asText(n.order || n.index || n.no || n.number),
    };
  }).filter((b) => b.title.length > 0);
}

function mapLogs(rows: Row[]): SanctuaryLogRow[] {
  return rows.map((r, i) => {
    const n = normalizeRow(r);
    return {
      id: asText(n.id || `s-${i}`),
      title: asText(n.title || n.name || n.item),
      category: asText(n.category || n.type || n.section),
      description: asText(n.description || n.note || n.notes || n.details),
      url: asText(n.url || n.link || n.href),
      date: asText(n.date || n.created_at),
      image: asText(n.image || n.image_url || n.cover_url),
    };
  }).filter((x) => x.title.length > 0);
}

function mapProjects(rows: Row[]): ProjectRow[] {
  return rows.map((r, i) => {
    const n = normalizeRow(r);
    return {
      id: asText(n.id || `p-${i}`),
      name: asText(n.name || n.title || n.project),
      url: asText(n.url || n.link || n.href),
      tagline: asText(n.tagline || n.subtitle),
      description: asText(n.description || n.summary || n.details),
      accent: asText(n.accent || n.color),
      status: asText(n.status),
    };
  }).filter((x) => x.name.length > 0);
}

function mapConfig(rows: Row[]): AdminConfigRow[] {
  return rows.map((r) => {
    const n = normalizeRow(r);
    return { key: asText(n.key || n.name || n.setting), value: asText(n.value || n.val || n.config) };
  }).filter((x) => x.key.length > 0);
}

function coerceData(input: Partial<Record<SheetTab, Row[]>>): SheetData {
  return {
    Quotes_Ticker: mapQuotes(input.Quotes_Ticker || []),
    Books_Library: mapBooks(input.Books_Library || []),
    Sanctuary_Logs: mapLogs(input.Sanctuary_Logs || []),
    Projects_Shipped: mapProjects(input.Projects_Shipped || []),
    Admin_Config: mapConfig(input.Admin_Config || []),
  };
}

async function fetchAll(): Promise<SheetData> {
  const { apiUrl } = readLocalConfig();
  const api = await fetchApiAll(apiUrl);
  const base: Partial<Record<SheetTab, Row[]>> = {};
  if (api) {
    for (const tab of TABS) {
      const v = (api as any)[tab];
      if (Array.isArray(v)) base[tab] = v as Row[];
    }
  }
  // Always try gviz for any missing/empty tab (public reliable read fallback)
  await Promise.all(TABS.map(async (tab) => {
    if (base[tab] && (base[tab] as Row[]).length > 0) return;
    try { base[tab] = await fetchGvizTab(tab); } catch { base[tab] = base[tab] || []; }
  }));
  return coerceData(base);
}

export async function refreshSheets(force = false): Promise<void> {
  if (inflight) return inflight;
  if (!force && memory && Date.now() - memory.at < CACHE_TTL) return;
  inflight = (async () => {
    try {
      const data = await fetchAll();
      memory = { at: Date.now(), data, source: 'sheets' };
      writeCache(data);
    } catch {
      if (!memory) {
        const cached = readCache();
        memory = { at: cached?.at || Date.now(), data: cached?.data || EMPTY, source: cached ? 'cache' : 'fallback' };
      }
    } finally {
      inflight = null;
      notify();
    }
  })();
  return inflight;
}

function ensureBoot() {
  if (!memory) {
    const cached = readCache();
    if (cached) memory = { at: cached.at, data: cached.data, source: 'cache' };
    else memory = { at: 0, data: EMPTY, source: 'fallback' };
  }
  if (typeof window !== 'undefined' && poller === null) {
    void refreshSheets(true);
    poller = window.setInterval(() => { void refreshSheets(true); }, POLL_MS);
  }
}

export function useSheetsDatabase() {
  const [, tick] = useState(0);
  useEffect(() => {
    ensureBoot();
    const l = () => tick((n) => n + 1);
    listeners.add(l);
    return () => { listeners.delete(l); };
  }, []);
  return {
    data: memory?.data || EMPTY,
    source: memory?.source || 'fallback',
    lastSyncAt: memory?.at || 0,
    refresh: refreshSheets,
  };
}

export async function postToSheets(action: string, payload: Record<string, unknown>): Promise<{ ok: boolean; error?: string }> {
  const { apiUrl, token } = readLocalConfig();
  const clean = apiUrl.trim();
  if (!clean) return { ok: false, error: 'Missing Apps Script Web App URL (VITE_SHEETS_API_URL).' };
  const body = JSON.stringify({ action, token, ...payload });
  try {
    const res = await fetch(clean, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body });
    if (res.ok) {
      // best effort parse
      try { const j = await res.json(); if (j && j.ok === false) return { ok: false, error: String(j.error || 'Request rejected') }; } catch { /* ok */ }
      void refreshSheets(true);
      return { ok: true };
    }
  } catch {
    // fall through to no-cors
  }
  try {
    await fetch(clean, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body });
    void refreshSheets(true);
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : 'Network error' };
  }
}

export function useSheetTab<T extends SheetTab>(tab: T) {
  const db = useSheetsDatabase();
  return { ...db, rows: db.data[tab] as SheetData[T] };
}

export function sheetsStatusLabel(source: 'cache' | 'sheets' | 'fallback') {
  if (source === 'sheets') return 'Live Google Sheets sync';
  if (source === 'cache') return 'Cached Sheets data';
  return 'Local fallback data';
}
