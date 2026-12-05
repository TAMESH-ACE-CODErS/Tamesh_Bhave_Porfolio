import type { ReactNode } from 'react';

const GLYPHS: Record<string, ReactNode> = {
  python: (
    <g>
      <circle cx="12" cy="12" r="10" fill="#3776ab" />
      <circle cx="8.6" cy="9.6" r="1.7" fill="#fff" />
      <circle cx="15.4" cy="9.6" r="1.7" fill="#fff" />
      <path d="M8.6 14.4c1.6 1.4 3.4 2.1 3.4 3.6s-1.8 2.2-3.4 3.6" stroke="#fff" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    </g>
  ),
  opencv: (
    <g>
      <rect x="2" y="2" width="20" height="20" rx="5" fill="#ee3124" />
      <circle cx="12" cy="12" r="4.5" fill="#fff" />
    </g>
  ),
  numpy: (
    <g>
      <polygon points="12,2 22,12 12,22 2,12" fill="#013258" />
      <polygon points="12,6 18,12 12,18 6,12" fill="#2f6f9f" />
    </g>
  ),
  pandas: (
    <g>
      <circle cx="12" cy="12" r="10" fill="#377c8e" />
      <path d="M12 7l5 5-5 5-5-5z" fill="#fff" />
    </g>
  ),
  sklearn: (
    <g>
      <polygon points="12,2 22,12 12,22 2,12" fill="#f89939" />
      <polygon points="12,7 17,12 12,17 7,12" fill="#fff" />
    </g>
  ),
  fastapi: (
    <g>
      <path d="M13 2 L4.5 13.5 H11 L10 22 L19.5 10.5 H13 Z" fill="#009688" />
    </g>
  ),
  django: (
    <g>
      <circle cx="12" cy="12" r="10" fill="#44b78b" />
      <circle cx="12" cy="12" r="5" fill="#fff" />
    </g>
  ),
  flask: (
    <g>
      <path d="M8.5 2h7l4.5 9v10a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2V11z" fill="#00b14f" />
      <path d="M8.5 2v8h7V2M11 11h2" stroke="#eafff3" strokeWidth="1.2" fill="none" />
    </g>
  ),
  react: (
    <g>
      <circle cx="12" cy="12" r="10" fill="#61dafb" />
      <ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="#087ea4" strokeWidth="1.6" />
      <ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="#087ea4" strokeWidth="1.6" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="#087ea4" strokeWidth="1.6" transform="rotate(120 12 12)" />
      <circle cx="12" cy="12" r="3" fill="#087ea4" />
    </g>
  ),
  html5: (
    <g>
      <path d="M12 2C6.5 2 2.5 5.6 2.5 10c0 5 3.5 9 9.5 11.2C17 18.6 20 15 20 10 20 5.6 16 2 12 2z" fill="#e34f26" />
      <path d="M7 12h10M7 15h10M7 9h4" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
    </g>
  ),
  css3: (
    <g>
      <path d="M8 3L3 8l5 5M16 3l5 5-5 5M13 6l-2 12" stroke="#1572b6" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  ),
  javascript: (
    <g>
      <rect x="6" y="6" width="12" height="12" rx="2" fill="#f7df1e" />
      <rect x="9" y="9" width="6" height="6" rx="1" fill="#1e1e1e" />
    </g>
  ),
  typescript: (
    <g>
      <rect x="6" y="6" width="12" height="12" rx="2" fill="#3178c6" />
      <path d="M9 9l3 6M12 9l3 6" stroke="#fff" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </g>
  ),
  mongodb: (
    <g>
      <ellipse cx="12" cy="5.5" rx="8" ry="3" fill="#47a248" />
      <path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3V5.5z" fill="#2f7d32" />
      <ellipse cx="12" cy="5.5" rx="8" ry="3" fill="none" stroke="#1e5c20" strokeWidth="1.2" />
    </g>
  ),
  postgresql: (
    <g>
      <ellipse cx="12" cy="5.5" rx="8" ry="3" fill="#336791" />
      <path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3V5.5z" fill="#24465f" />
      <ellipse cx="12" cy="5.5" rx="8" ry="3" fill="none" stroke="#16283a" strokeWidth="1.2" />
    </g>
  ),
  tailwind: (
    <g>
      <path d="M4 19V9l8-6v16M12 19V5l8-3v21" stroke="#06b6d4" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  ),
  git: (
    <g>
      <path d="M7 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm10 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM12 2a4 4 0 0 0-4 4v5a4 4 0 0 0 1 2.84V17h6v-2.84A4 4 0 0 0 16 11V6a4 4 0 0 0-4-4z" fill="#181717" />
    </g>
  ),
  vscode: (
    <g>
      <path d="M3 6c8-3 16 3 16 12a16 16 0 0 1-32 0c0-9 8-15 16-12z" fill="#007acc" />
    </g>
  ),
  vercel: (
    <g>
      <path d="M12 2l10 18H2z" fill="#111111" />
    </g>
  ),
  claude: (
    <g>
      <path d="M12 2l2.6 8.4L23 12l-8.4 2.6L12 22l-2.6-8.4L1 12l8.4-2.6z" fill="#d97757" />
    </g>
  ),
  opencode: (
    <g>
      <rect x="3" y="4" width="18" height="16" rx="3.5" fill="#0e7490" />
      <path d="M6 8l3 4-3 4M12 8l3 4-3 4M18 8l3 4-3 4" stroke="#a5f3fc" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  ),
  mcp: (
    <g>
      <path d="M12 2l9 5v10l-9 5-9-5V7z" fill="#8b5cf6" />
      <circle cx="12" cy="12" r="3" fill="#fff" />
    </g>
  ),
};

export function TechMark({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" className="tech-glow" aria-hidden="true" focusable="false">
      {GLYPHS[id] ?? GLYPHS.python}
    </svg>
  );
}
