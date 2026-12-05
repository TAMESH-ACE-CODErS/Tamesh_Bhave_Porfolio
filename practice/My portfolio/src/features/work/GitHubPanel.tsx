import { useGitHub } from '../../hooks/useGitHub';
import { GITHUB_FALLBACK } from '../../lib/fallbacks';

export default function GitHubPanel() {
  const { loading, user, commits, repos } = useGitHub();

  if (loading || !user) {
    return <div className="rounded-3xl border p-8 text-sm" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>Loading GitHub telemetry…</div>;
  }

  const fallback = !user || user.login === GITHUB_FALLBACK.user.login;

  return (
    <div className="rounded-3xl border p-8 space-y-6" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
      <div className="flex items-center gap-4">
        <img src={user.avatar} alt={user.login} className="h-16 w-16 rounded-full" />
        <div>
          <p className="font-display text-3xl" style={{ color: 'var(--accent)' }}>
            {user.login}
          </p>
          <p className="text-xs" style={{ color: 'var(--muted)' }}>
            {fallback ? 'Cached fallback telemetry — live GitHub API unreachable' : 'Live GitHub telemetry'}
          </p>
        </div>
      </div>
      {commits.length > 0 && (
        <div>
          <h4 className="text-xs uppercase tracking-[0.25em] mb-3" style={{ color: 'var(--muted)' }}>
            Recent Commits
          </h4>
          <ul className="space-y-2">
            {commits.map((c) => (
              <li key={c.sha} className="flex justify-between text-xs" style={{ color: 'var(--text)' }}>
                <span className="font-mono">{c.sha}</span>
                <span>{c.message}</span>
                <span style={{ color: 'var(--muted)' }}>{c.date}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {repos.length > 0 && (
        <div>
          <h4 className="text-xs uppercase tracking-[0.25em] mb-3" style={{ color: 'var(--muted)' }}>
            Public Repos
          </h4>
          <div className="flex flex-wrap gap-2">
            {repos.map((r) => (
              <span key={r.name} className="px-3 py-1.5 rounded-full border text-xs" style={{ borderColor: 'var(--border)', color: 'var(--text)' }}>
                {r.name} · {r.language} · {r.stars}★
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
