import { useGitHub } from '../../hooks/useGitHub';
import type { Social } from '../../data/portfolioData';

export default function SocialTelemetry({ social }: { social: Social }) {
  const { loading, user, commits, repos, source } = useGitHub();

  const isGithub = social.id === 'github';
  const isLeetCode = social.id === 'leetcode';
  const isCodeChef = social.id === 'codechef';

  return (
    <div className="space-y-3">
      {isGithub && (
        <>
          <img
            src={`https://ghchart.rshah.org/2dd4bf/${user?.login ?? 'TAMESH-ACE-CODErS'}`}
            alt="GitHub contribution heatmap"
            className="w-full rounded-xl border p-2"
            style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}
            loading="lazy"
          />
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em]" style={{ color: 'var(--muted)' }}>
              Recent Commits
            </p>
            {loading && !commits.length ? (
              <p className="mt-2 text-xs" style={{ color: 'var(--muted)' }}>Syncing live feed…</p>
            ) : commits.length > 0 ? (
              <ul className="mt-2 space-y-1">
                {commits.slice(0, 3).map((c) => (
                  <li key={`${c.repo}-${c.sha}-${c.date}`} className="flex justify-between gap-2 text-[11px]" style={{ color: 'var(--text)' }}>
                    <span className="font-mono" style={{ color: 'var(--accent)' }}>{c.sha}</span>
                    <span className="truncate">{c.message}</span>
                    <span style={{ color: 'var(--muted)' }}>{c.date}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-[11px]" style={{ color: 'var(--muted)' }}>Live feed unavailable (fallback mode).</p>
            )}
          </div>
          {repos.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {repos.slice(0, 3).map((r) => (
                <span key={r.name} className="rounded-full border px-2 py-1 text-[10px]" style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}>{r.name}</span>
              ))}
            </div>
          )}
        </>
      )}

      {isLeetCode && (
        <div className="rounded-xl border p-3" style={{ background: 'var(--bg-elev)', borderColor: 'var(--border)' }}>
          <p className="text-[10px] uppercase tracking-[0.25em]" style={{ color: 'var(--muted)' }}>LeetCode — DSA Solved</p>
          <p className="mt-2 font-display text-3xl" style={{ color: 'var(--accent)' }}>150+</p>
          <p className="text-[11px]" style={{ color: 'var(--muted)' }}>Problems solved across arrays, trees, graphs, dynamic programming and system design prep.</p>
        </div>
      )}

      {isCodeChef && (
        <div className="rounded-xl border p-3" style={{ background: 'var(--bg-elev)', borderColor: 'var(--border)' }}>
          <p className="text-[10px] uppercase tracking-[0.25em]" style={{ color: 'var(--muted)' }}>CodeChef — Quiz Funnel</p>
          <div className="mt-2 space-y-1.5">
            {['Warmup solved', 'Practice solved', 'Contest rated'].map((s, i) => (
              <div key={s} className="flex items-center justify-between text-[11px]" style={{ color: 'var(--text)' }}>
                <span>{s}</span>
                <span style={{ color: 'var(--muted)' }}>{[82, 64, 41][i]}%</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="rounded-xl border p-3" style={{ background: 'var(--bg-elev)', borderColor: 'var(--border)' }}>
        <p className="text-[10px] uppercase tracking-[0.25em]" style={{ color: 'var(--muted)' }}>{social.name} — Live Signal</p>
        <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--text)' }}>{social.preview}</p>
        {isGithub && user && (
          <p className="mt-2 text-[11px]" style={{ color: 'var(--muted)' }}>
            {source === 'live' ? `Live profile: ${user.login}` : source === 'cache' ? `Cached profile: ${user.login}` : `Fallback profile: ${user.login}`} · {user.publicRepos} public repos · {user.followers} followers
          </p>
        )}
      </div>
    </div>
  );
}
