import type { ReactNode } from 'react';
import { TechMark, CUSTOM_TECH } from './TechMark';
import { siLeetcode } from 'simple-icons';

const EXTRA_TECH: Record<string, { path: string; color: string; title: string }> = {
  leetcode: { path: siLeetcode.path, color: `#${siLeetcode.hex}`, title: 'LeetCode' },
};

const GLYPHS: Record<string, ReactNode> = {
  sales: <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19h16M7 16V9m5 7V5m5 11v-7"/><path d="m6 10 3-3 4 4 5-6"/></g>,
  research: <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="10" cy="10" r="5.5"/><path d="m14.2 14.2 4.3 4.3M7.5 10h5M10 7.5v5"/></g>,
  speaking: <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v10a3 3 0 1 0 3-3"/><path d="M8 21h8M12 17v4"/></g>,
  leadership: <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3 13.8 7l4.2.4-3.2 2.8 1 4.1L12 12l-3.8 2.3 1-4.1L6 7.4 10.2 7z"/><path d="M6 20c0-2.2 2.7-4 6-4s6 1.8 6 4"/></g>,
  problem: <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.8.6 1.2 1.2 1.3 2.1h4.4c.1-.9.5-1.5 1.3-2.1A6 6 0 0 0 12 3Z"/></g>,
  aptitude: <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M7 4h7l3 3v13H7z"/><path d="M14 4v3h3M9.5 13.5 11 15l3.5-4"/></g>,
  planning: <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="7.5"/><path d="M12 7v5l3 2"/></g>,
  seo: <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="7.5"/><path d="M3 12h18M12 4.5c2.5 2 4 4.5 4 7.5s-1.5 5.5-4 7.5c-2.5-2-4-4.5-4-7.5s1.5-5.5 4-7.5Z"/></g>,
};

const NON_TECH_COLORS: Record<string, string> = {
  sales: '#d97706',
  research: '#3b82f6',
  speaking: '#ec4899',
  leadership: '#c8a15a',
  problem: '#10b981',
  aptitude: '#8b5cf6',
  planning: '#06b6d4',
  seo: '#f97316',
};

export function SkillMark({ id, size = 18 }: { id: string; size?: number }) {
  if (id === 'javascript-typescript') {
    return (
      <span className="inline-flex shrink-0 items-center -space-x-1" aria-label="JavaScript and TypeScript" role="img">
        <TechMark id="javascript" size={size} />
        <TechMark id="typescript" size={size} />
      </span>
    );
  }
  if (id in CUSTOM_TECH) return <TechMark id={id} size={size} />;
  const techIds = new Set(['python','ponytail','opencv','numpy','pandas','sklearn','fastapi','django','flask','react','html5','css3','javascript','typescript','mongodb','postgresql','tailwind','git','github','githubactions','vscode','vercel','claude','opencode','mcp','agentskills','docker','linux','bash','postman','playwright','threejs','framermotion','webaudio']);
  if (techIds.has(id)) return <TechMark id={id} size={size} />;
  const extra = EXTRA_TECH[id];
  if (extra) {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} aria-label={extra.title} role="img" style={{ color: extra.color, flexShrink: 0 }}>
        <path fill="currentColor" d={extra.path} />
      </svg>
    );
  }
  const glyph = GLYPHS[id];
  const color = NON_TECH_COLORS[id] ?? 'var(--accent)';
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false" style={{ color, flexShrink: 0 }}>
      {glyph ?? <g fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="5" y="5" width="14" height="14" rx="2" transform="rotate(45 12 12)"/><circle cx="12" cy="12" r="2" fill="currentColor" stroke="none"/></g>}
    </svg>
  );
}
