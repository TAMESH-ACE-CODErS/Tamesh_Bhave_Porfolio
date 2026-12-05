import { useEffect, useState } from 'react';
import { GITHUB_FALLBACK, type FallbackGitHubUser } from '../lib/fallbacks';

export interface GitHubEvent {
  id: number;
  type: string;
  repo: string;
  created_at: string;
}

export interface GitHubCommit {
  sha: string;
  message: string;
  date: string;
  repo: string;
}

export interface GitHubRepo {
  name: string;
  description: string;
  language: string;
  stars: number;
}

export interface GitHubState {
  loading: boolean;
  user: FallbackGitHubUser | null;
  events: GitHubEvent[];
  commits: GitHubCommit[];
  repos: GitHubRepo[];
}

const FALLBACK_STATE: GitHubState = {
  loading: false,
  user: GITHUB_FALLBACK.user,
  events: GITHUB_FALLBACK.events,
  commits: GITHUB_FALLBACK.commits,
  repos: GITHUB_FALLBACK.repos,
};

export function useGitHub(): GitHubState {
  const [state, setState] = useState<GitHubState>({
    loading: true,
    user: null,
    events: [],
    commits: [],
    repos: [],
  });

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 7000);

    const run = async () => {
      try {
        const userRes = await fetch('https://api.github.com/users/TAMESH-ACE-CODErS', {
          signal: controller.signal,
        })
          .then((r) => (r.ok ? r.json() : Promise.reject(new Error('github-user-failed'))))
          .catch(() => null);
        const eventsRes = await fetch('https://api.github.com/users/TAMESH-ACE-CODErS/events/public', {
          signal: controller.signal,
        })
          .then((r) => (r.ok ? r.json() : Promise.reject(new Error('github-events-failed'))))
          .catch(() => null);
        const reposRes = await fetch('https://api.github.com/users/TAMESH-ACE-CODErS/repos?per_page=5', {
          signal: controller.signal,
        })
          .then((r) => (r.ok ? r.json() : Promise.reject(new Error('github-repos-failed'))))
          .catch(() => null);

        if (userRes) {
          const repos: GitHubRepo[] = Array.isArray(reposRes)
            ? reposRes.slice(0, 5).map((r: { name: string; description: string; language: string; stargazers_count?: number }) => ({
                name: r.name,
                description: r.description,
                language: r.language,
                stars: r.stargazers_count ?? 0,
              }))
            : FALLBACK_STATE.repos;
          setState({
            loading: false,
            user: {
              login: userRes.login,
              name: userRes.name,
              publicRepos: userRes.public_repos,
              followers: userRes.followers,
              avatar: userRes.avatar_url,
            },
            events: Array.isArray(eventsRes) ? eventsRes : FALLBACK_STATE.events,
            commits: FALLBACK_STATE.commits,
            repos,
          });
        } else {
          setState(FALLBACK_STATE);
        }
      } catch {
        setState(FALLBACK_STATE);
      } finally {
        window.clearTimeout(timer);
      }
    };

    void run();

    return () => window.clearTimeout(timer);
  }, []);

  return state;
}
