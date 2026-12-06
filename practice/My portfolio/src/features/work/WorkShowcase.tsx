import { useState } from 'react';
import { motion } from 'framer-motion';
import { FUTURE_BADGES, PROJECTS, RESUME_PUBLIC_PATH, TECH_GROUPS, type Project } from '../../data/portfolioData';
import TechStackDock from './TechStackDock';
import GitHubPanel from './GitHubPanel';
import ResumeViewer from './ResumeViewer';
import { SkillMark } from '../../components/tech/SkillMark';

function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group -mx-3 flex flex-col gap-3 rounded-sm border-t border-[color:var(--border)] px-3 py-6 transition-colors duration-300 hover:border-[color:var(--accent)] hover:bg-[var(--surface)]"
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-display text-2xl transition-colors duration-300 group-hover:text-[var(--accent)]" style={{ color: 'var(--text)' }}>
          {project.name}
        </h3>
        <span className="text-xs" style={{ color: 'var(--muted)' }}>
          {project.tagline}
        </span>
      </div>
      <p className="text-sm" style={{ color: 'var(--muted)' }}>
        {project.description}
      </p>
      <span className="mt-2 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] transition-all duration-300 group-hover:gap-3" style={{ color: 'var(--accent)' }}>
        Launch site <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">↗</span>
      </span>
    </motion.a>
  );
}

export default function WorkShowcase() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <section id="work" className="max-w-7xl mx-auto px-6 py-28 scroll-mt-28">
      <div className="flex items-end justify-between gap-6 mb-14">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] mb-3" style={{ color: 'var(--accent)' }}>
            01 — Work & Solutions
          </p>
          <h2 className="font-display text-5xl">Shipped Work</h2>
        </div>
        <button
          type="button"
          onClick={() => setResumeOpen(true)}
          className="rounded-full px-5 py-3 text-xs uppercase tracking-[0.2em] transition-transform hover:-translate-y-0.5 hover:opacity-90"
          style={{ background: 'var(--accent)', border: '1px solid var(--accent)', color: 'var(--bg)' }}
        >
          View / Download Resume
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {PROJECTS.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>

      <div className="mt-16">
        <h3 className="font-display text-3xl mb-6">Live Telemetry — GitHub</h3>
        <GitHubPanel />
      </div>

      <div className="mt-16">
        <h3 className="font-display text-3xl mb-2">Tech Stack</h3>
        <p className="text-sm mb-6" style={{ color: 'var(--muted)' }}>Hover or tap a mark for what it is, how Tamesh builds with it, and official docs.</p>
        <TechStackDock />
      </div>

      <div className="mt-16">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <h3 className="font-display text-3xl">Technical & Non-Technical Skills</h3>
          <p className="font-telemetry text-[9px] uppercase tracking-[0.24em]" style={{ color: 'var(--muted)' }}>
            Structured by capability · no duplicate chips
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {TECH_GROUPS.map((g, groupIndex) => (
            <div key={g.group} className="border-t py-6" style={{ borderColor: 'var(--border)' }}>
              <div className="mb-4 flex items-start justify-between gap-3">
                <div>
                  <p className="font-telemetry text-[9px] uppercase tracking-[0.22em]" style={{ color: 'var(--accent)' }}>
                    0{groupIndex + 1} — Capability
                  </p>
                  <p className="mt-1 font-display text-xl" style={{ color: 'var(--text)' }}>{g.group}</p>
                </div>
                <span
                  className="rounded-full border px-2 py-1 font-telemetry text-[9px] uppercase tracking-[0.16em]"
                  style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
                >
                  {g.items.length} skills
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[11px] transition-colors hover:border-[var(--accent)]"
                    style={{ borderColor: 'var(--border)', color: 'var(--text)', background: 'var(--surface)' }}
                    aria-label={`${item.label} skill`}
                  >
                    <SkillMark id={item.icon} size={16} />
                    <span>{item.label}</span>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="mr-2 font-telemetry text-[9px] uppercase tracking-[0.2em]" style={{ color: 'var(--muted)' }}>Roadmap</span>
          {FUTURE_BADGES.map((b) => (
            <span key={b} className="rounded-full border px-3 py-1.5 text-[11px]" style={{ borderColor: 'var(--accent)', color: 'var(--accent)', background: 'var(--accent-soft)' }}>
              {b}
            </span>
          ))}
        </div>
      </div>

      <ResumeViewer open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  );
}
