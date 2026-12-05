export interface Certificate {
  id: string;
  src: string;
  title: string;
  scriptDate: string;
  category: string;
}

/**
 * Certificate vault.
 *
 * Both folders are unioned and auto-discovered, so dropping images into either
 * location is enough — no code edits required:
 *
 *   src/images/certificate , acknoledgement , offer , etc letters/   (legacy)
 *   src/assets/certificates/                                        (preferred)
 */
const legacy = import.meta.glob(
  '/src/images/certificate , acknoledgement , offer , etc letters/*.{png,jpg,jpeg,webp,gif}',
  { eager: true, query: '?url', import: 'default' },
) as Record<string, string>;

const vault = import.meta.glob('/src/assets/certificates/*.{png,jpg,jpeg,webp,gif}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

/**
 * Union the folders, prefer the new vault on filename collisions, and skip
 * non-credential images (a resume JPEG can live in the legacy folder).
 */
const seen = new Set<string>();
const MODULES: Record<string, string> = Object.fromEntries(
  Object.entries({ ...legacy, ...vault }).filter(([path]) => {
    const base = fileName(path).toLowerCase();
    if (/(^|[-_ ])(resume|cv)([-_ .]|$)/.test(base)) return false;
    if (seen.has(base)) return false;
    seen.add(base);
    return true;
  }),
);

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

const SHORT_MONTHS = MONTHS.map((month) => month.slice(0, 3).toLowerCase());

function fileName(path: string): string {
  return path.split('/').pop()?.replace(/\.[^.]+$/, '') ?? '';
}

function humanize(path: string): string {
  const base = fileName(path)
    .replace(/[_\-.,]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!base) return 'Untitled credential';
  return base.replace(/\b[a-z]/g, (char) => char.toUpperCase());
}

function parseDate(path: string): string {
  const file = fileName(path).toLowerCase();
  const year = file.match(/(?:19|20)\d{2}/)?.[0];
  const longMonth = MONTHS.find((month) => file.includes(month.toLowerCase()));
  const shortIndex = SHORT_MONTHS.findIndex((short) => new RegExp(`\\b${short}`).test(file));
  const month = longMonth ?? (shortIndex >= 0 ? MONTHS[shortIndex] : undefined);

  if (month && year) return `${month} ${year}`;
  if (year) return year;
  if (month) return month;
  return 'Verified';
}

function categorize(path: string): string {
  const file = fileName(path).toLowerCase();
  if (/(acknowledg|acknoledg)/.test(file)) return 'Acknowledgement';
  if (/\boffer\b/.test(file)) return 'Offer letter';
  if (/(certificate|certification|completion|award)/.test(file)) return 'Certification';
  if (/(internship|training|course)/.test(file)) return 'Programme';
  return 'Credential';
}

export const CERTIFICATES: Certificate[] = Object.entries(MODULES)
  .map(([path, src]) => ({
    id: path,
    src,
    title: humanize(path),
    scriptDate: parseDate(path),
    category: categorize(path),
  }))
  .sort((a, b) => a.title.localeCompare(b.title));
