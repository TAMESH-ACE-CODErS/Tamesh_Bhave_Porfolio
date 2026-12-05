import { motion } from 'framer-motion';
import { useGitHub } from '../../hooks/useGitHub';
import { GITHUB_FALLBACK } from '../../lib/fallbacks';
import type { Social } from '../../data/portfolioData';

export default function SocialTelemetry({ social }: { social: Social }) {
  const { loading, user, commits } = useGitHub();
  const fallback = !user || user.login === GITHUB_FALLBACK.user.login;

  const isGithub = social.id === 'github';
  const isLeetCode = social.id === 'leetcode';
  const isCodeChef = social.id === 'codechef';

  return (
    <div className="space-y-3">
      {isGithub && (
        <>
          <img
            src={`https://github.com/${user?.login ?? 'TAMESH-ACE-CODErS'}.contrib.rocks`}
            alt="GitHub contribution heatmap"
            className="w-full rounded-xl border"
            style={{ borderColor: 'var(--border)' }}
          />
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em]" style={{ color: 'var(--muted)' }}>
              Recent Commits
            </p>
            {loading ? (
              <p className="mt-2 text-xs" style={{ color: 'var(--muted)' }}>Syncing live feed…</p>
            ) : commits.length > 0 ? (
              <ul className="mt-2 space-y-1">
                {commits.slice(0, 3).map((c) => (
                  <li key={c.sha} className="flex justify-between gap-2 text-[11px]" style={{ color: 'var(--text)' }}>
                    <span className="font-mono">{c.sha}</span>
                    <span>{c.message}</span>
                    <span style={{ color: 'var(--muted)' }}>{c.date}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-[11px]" style={{ color: 'var(--muted)' }}>Fallback telemetry — live feed pending.</p>
            )}
          </div>
        </>
      )}

      {isLeetCode && (
        <div className="rounded-xl border p-3" style={{ background: 'var(--bg-elev)', borderColor: 'var(--border)' }}>
          <p className="text-[10px] uppercase tracking-[0.25em]" style={{ color: 'var(--muted)' }}>
            LeetCode — DSA Solved
          </p>
          <p className="mt-2 font-display text-3xl" style={{ color: 'var(--accent)' }}>
            150+
          </p>
          <p className="text-[11px]" style={{ color: 'var(--muted)' }}>
            Problems solved across arrays, trees, graphs, dynamic programming and system design prep.
          </p>
        </div>
      )}

      {isCodeChef && (
        <div className="rounded-xl border p-3" style={{ background: 'var(--bg-elev)', borderColor: 'var(--border)' }}>
          <p className="text-[10px] uppercase tracking-[0.25em]" style={{ color: 'var(--muted)' }}>
            CodeChef — Quiz Funnel
          </p>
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
        <p className="text-[10px] uppercase tracking-[0.25em]" style={{ color: 'var(--muted)' }}>
          {social.name} — Live Signal
        </p>
        <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--text)' }}>
          {social.preview}
        </p>
        {isGithub && user && (
          <p className="mt-2 text-[11px]" style={{ color: 'var(--muted)' }}>
            {fallback ? 'Cached fallback telemetry — live GitHub API unreachable' : `Live profile: ${user.login}`} · {user.publicRepos} public repos · {user.followers} followers
          </p>
        )}
      </div>
    </div>
  );
}
