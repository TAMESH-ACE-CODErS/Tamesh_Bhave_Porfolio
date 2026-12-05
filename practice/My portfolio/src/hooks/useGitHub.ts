import { useEffect, useState } from 'react';
import { GITHUB_FALLBACK, type FallbackGitHubUser } from '../lib/fallbacks';

export interface GitHubState {
  loading: boolean;
  user: FallbackGitHubUser | null;
  events: Array<{ id: number; type: string; repo: string; created_at: string }>;
  commits: Array<{ sha: string; message: string; date: string; repo: string }>;
  repos: Array<{ name: string; description: string; language: string; stars: number }>;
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
    fetch('https://api.github.com/users/TAMESH-ACE-CODErS', { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('github-user-failed'))))
      .then((data) => {
        setState({
          loading: false,
          user: {
            login: data.login,
            name: data.name,
            publicRepos: data.public_repos,
            followers: data.followers,
            avatar: data.avatar_url,
          },
          events: [],
          commits: [],
          repos: [],
        });
      })
      .catch(() => {
        setState(FALLBACK_STATE);
      })
      .finally(() => window.clearTimeout(timer));
    return () => window.clearTimeout(timer);
  }, []);

  return state;
}
