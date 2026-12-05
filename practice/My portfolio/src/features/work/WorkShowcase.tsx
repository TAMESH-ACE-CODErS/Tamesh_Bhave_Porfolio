import { useState } from 'react';
import { motion } from 'framer-motion';
import { FUTURE_BADGES, PROJECTS, RESUME_PUBLIC_PATH, TECH_GROUPS, type Project } from '../../data/portfolioData';
import TechStackDock from './TechStackDock';
import GitHubPanel from './GitHubPanel';
import ResumeViewer from './ResumeViewer';

function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group rounded-3xl border p-6 flex flex-col gap-3"
      style={{ background: 'var(--card)', borderColor: 'var(--border)' }}
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-display text-2xl" style={{ color: 'var(--accent)' }}>
          {project.name}
        </h3>
        <span className="text-xs" style={{ color: 'var(--muted)' }}>
          {project.tagline}
        </span>
      </div>
      <p className="text-sm" style={{ color: 'var(--muted)' }}>
        {project.description}
      </p>
      <span className="mt-2 text-xs uppercase tracking-[0.25em]" style={{ color: 'var(--text)' }}>
        Launch site ↗
      </span>
    </motion.a>
  );
}

export default function WorkShowcase() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <section id="work" className="max-w-7xl mx-auto px-6 py-28 scroll-mt-24">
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
          className="px-5 py-3 rounded-full border text-xs uppercase tracking-[0.2em]"
          style={{ borderColor: 'var(--accent)', color: 'var(--text)' }}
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
        <h3 className="font-display text-3xl mb-6">Technical & Non-Technical Skills</h3>
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {TECH_GROUPS.map((g) => (
            <div key={g.group} className="rounded-3xl border p-6" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
              <p className="text-xs uppercase tracking-[0.25em] mb-4" style={{ color: 'var(--accent)' }}>{g.group}</p>
              <div className="flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="px-3 py-1.5 rounded-full border text-[11px]"
                    style={{ borderColor: 'var(--border)', color: 'var(--text)', background: 'var(--surface)' }}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          <span className="text-[10px] uppercase tracking-[0.2em] mr-2 self-center" style={{ color: 'var(--muted)' }}>Roadmap</span>
          {FUTURE_BADGES.map((b) => (
            <span key={b} className="px-3 py-1.5 rounded-full border text-[11px]" style={{ borderColor: 'var(--accent)', color: 'var(--accent)', background: 'var(--accent-soft)' }}>
              {b}
            </span>
          ))}
        </div>
      </div>

      <ResumeViewer open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  );
}
