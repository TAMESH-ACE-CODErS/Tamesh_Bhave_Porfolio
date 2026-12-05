export interface Certificate {
  id: string;
  src: string;
  title: string;
  scriptDate: string;
}

const modules = import.meta.glob('/src/images/certificate , acknoledgement , offer , etc letters/*.{png,jpg,jpeg,webp,gif}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

export const CERTIFICATES: Certificate[] = Object.entries(modules).map(([path, src], i) => ({
  id: path,
  src,
  title: path.split('/').pop()?.replace(/\.[^.]+$/, '') ?? `Certificate ${i + 1}`,
  scriptDate: i % 2 === 0 ? 'March 2025' : 'August 2026',
}));
