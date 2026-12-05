export interface FallbackGitHubUser {
  login: string;
  name: string;
  publicRepos: number;
  followers: number;
  avatar: string;
}

export interface FallbackGitHubEvent {
  id: number;
  type: string;
  repo: string;
  created_at: string;
}

export interface FallbackCommit {
  sha: string;
  message: string;
  date: string;
  repo: string;
}

export interface FallbackRepo {
  name: string;
  description: string;
  language: string;
  stars: number;
}

export const GITHUB_FALLBACK = {
  user: {
    login: 'TAMESH-ACE-CODErS',
    name: 'Tamesh Bhave',
    publicRepos: 12,
    followers: 128,
    avatar: 'https://github.com/TAMESH-ACE-CODErS.png',
  },
  events: [
    { id: 1, type: 'PushEvent', repo: 'portfolio', created_at: '2026-11-28T10:12:00Z' },
    { id: 2, type: 'PushEvent', repo: 'aurel', created_at: '2026-11-21T18:40:00Z' },
  ],
  commits: [
    { sha: 'a1b2c3d', message: 'feat: deploy daylight blueprint reel', date: '2026-11-28', repo: 'portfolio' },
  ],
  repos: [
    { name: 'portfolio', description: 'The Dark Architect — immersive 3D interactive portfolio', language: 'TypeScript', stars: 0 },
    { name: 'aurel', description: 'Ultra-premium cafe demo with 3D model', language: 'TypeScript', stars: 0 },
  ],
};
