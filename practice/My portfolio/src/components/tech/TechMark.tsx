import type { ReactNode } from 'react';
import {
  siClaude,
  siCss3,
  siDjango,
  siDocker,
  siFastapi,
  siFlask,
  siFramer,
  siGithub,
  siGithubactions,
  siGnubash,
  siHtml5,
  siJavascript,
  siLinux,
  siMongodb,
  siNumpy,
  siOpencv,
  siPandas,
  siPostgresql,
  siPostman,
  siPython,
  siReact,
  siScikitlearn,
  siTailwindcss,
  siThreedotjs,
  siTypescript,
  siVercel,
  siVite,
  type SimpleIcon,
} from 'simple-icons';

const SIMPLE: Record<string, SimpleIcon> = {
  python: siPython,
  ponytail: siPython,
  opencv: siOpencv,
  numpy: siNumpy,
  pandas: siPandas,
  sklearn: siScikitlearn,
  fastapi: siFastapi,
  django: siDjango,
  flask: siFlask,
  react: siReact,
  html5: siHtml5,
  css3: siCss3,
  javascript: siJavascript,
  typescript: siTypescript,
  mongodb: siMongodb,
  postgresql: siPostgresql,
  tailwind: siTailwindcss,
  github: siGithub,
  git: siGithub,
  githubactions: siGithubactions,
  vercel: siVercel,
  claude: siClaude,
  vite: siVite,
  docker: siDocker,
  threejs: siThreedotjs,
  framermotion: siFramer,
  postman: siPostman,
  linux: siLinux,
  bash: siGnubash,
};

const CUSTOM: Record<string, ReactNode> = {
  vscode: (
    <g>
      <path fill="#007ACC" d="M23.15 2.587 18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352Zm-5.146 14.861L10.826 12l7.178-5.448Z" />
      <path fill="#1F9CF0" d="M18.004 12 10.826 6.552v10.896Z" />
    </g>
  ),
  opencode: (
    <g>
      <rect x="2" y="2" width="20" height="20" rx="6" fill="#0B0B12" />
      <rect x="2.6" y="2.6" width="18.8" height="18.8" rx="5.5" fill="none" stroke="#5EEAD4" strokeOpacity="0.55" />
      <path d="M7.4 8.4 4.7 12l2.7 3.6M16.6 8.4l2.7 3.6-2.7 3.6M13.4 7.8l-2.8 8.4" stroke="#5EEAD4" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  ),
  mcp: (
    <g>
      <path d="M12 1.8 21 6.9v10.2L12 22.2 3 17.1V6.9Z" fill="#8B5CF6" />
      <path d="M12 4.4 18.6 8.2v7.6L12 19.6 5.4 15.8V8.2Z" fill="none" stroke="#EDE9FE" strokeOpacity="0.55" strokeWidth="1.1" />
      <circle cx="12" cy="7.6" r="1.45" fill="#fff" />
      <circle cx="8.1" cy="14.7" r="1.45" fill="#fff" />
      <circle cx="15.9" cy="14.7" r="1.45" fill="#fff" />
      <path d="M12 9.1v3.4m-2.7-1 2.7 1 2.7-1" stroke="#fff" strokeWidth="1.1" fill="none" strokeLinecap="round" />
    </g>
  ),
  agentskills: (
    <g>
      <path d="M12 2 14.4 8.2 21 9.3l-4.6 4.5 1.1 6.5L12 17.2 6.5 20.3l1.1-6.5L3 9.3l6.6-1.1Z" fill="#F59E0B" />
      <circle cx="12" cy="12" r="2.4" fill="#0B0B12" />
    </g>
  ),
  playwright: (
    <g>
      <circle cx="12" cy="12" r="10" fill="#1D2D1F" />
      <path d="M7 8.2c2.1-.9 4.2-.9 6.3 0 2.1-.9 4.2-.9 6.3 0l-1.1 7.6c-1.7.8-3.5.8-5.2 0-1.7.8-3.5.8-5.2 0L7 8.2Z" fill="#2EAD33" opacity="0.9" />
      <path d="M9 10.2c1.4-.6 2.8-.6 4.2 0 1.4-.6 2.8-.6 4.2 0" stroke="#D8F5D8" strokeWidth="1.1" fill="none" strokeLinecap="round" />
      <path d="M10 12.3c.8.9 1.7 1.3 2.7 1.3s1.9-.4 2.7-1.3" stroke="#D8F5D8" strokeWidth="1.1" fill="none" strokeLinecap="round" />
    </g>
  ),
  webaudio: (
    <g>
      <circle cx="12" cy="12" r="10" fill="#0B2230" />
      <path d="M5 12h2l1.5-4 3 8 2-6 1.5 2H19" stroke="#22D3EE" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="19" cy="12" r="1" fill="#22D3EE" />
    </g>
  ),
  taste: (
    <g>
      <circle cx="12" cy="12" r="10" fill="#1A1410" />
      <path d="M12 6 13.4 9.4 17 10.2 14.2 12.9 15 16.6 12 14.5 9 16.6 9.8 12.9 7 10.2 10.6 9.4 12 6Z" fill="#E6C37A" />
      <circle cx="12" cy="11.5" r="5.8" stroke="#E6C37A" strokeOpacity="0.35" fill="none" />
    </g>
  ),
};

function isVeryDark(hex: string): boolean {
  const value = hex.replace('#', '');
  if (value.length !== 6) return false;
  const r = Number.parseInt(value.slice(0, 2), 16);
  const g = Number.parseInt(value.slice(2, 4), 16);
  const b = Number.parseInt(value.slice(4, 6), 16);
  const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return luminance < 0.3;
}

export function TechMark({ id, size = 26 }: { id: string; size?: number }) {
  const icon = SIMPLE[id];

  if (icon) {
    const color = isVeryDark(icon.hex) ? '#eceae6' : `#${icon.hex}`;
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} role="img" aria-label={icon.title} style={{ color }}>
        <path fill="currentColor" d={icon.path} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" width={size} height={size} role="img" aria-label={id} focusable="false">
      {CUSTOM[id] ?? CUSTOM.opencode}
    </svg>
  );
}
