import { useState } from 'react';
import { motion } from 'framer-motion';
import { PROJECTS, RESUME_PUBLIC_PATH, TECH_GROUPS, type Project } from '../../data/portfolioData';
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
        <h3 className="font-display text-3xl mb-6">Tech Stack</h3>
        <TechStackDock />
      </div>

      <ResumeViewer open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  );
}
