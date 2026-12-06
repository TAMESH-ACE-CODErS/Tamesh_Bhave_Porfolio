import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FUTURE_BADGES, PROJECTS, TECH_GROUPS, type Project, type TechItem } from '../../data/portfolioData';
import TechStackDock from './TechStackDock';
import GitHubPanel from './GitHubPanel';
import ResumeViewer from './ResumeViewer';
import { SkillMark } from '../../components/tech/SkillMark';
import Modal from '../../components/ui/Modal';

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

type SkillInfo = TechItem & { group: string };

export default function WorkShowcase() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<SkillInfo | null>(null);

  const allSkills = useMemo(
    () => TECH_GROUPS.flatMap((g) => g.items.map((item) => ({ ...item, group: g.group }))),
    [],
  );

  const isNonTech = (group: string) => group.toLowerCase().includes('non-technical');
  const googleSkillUrl = (label: string) => `https://www.google.com/search?q=`;

  const hovered = useMemo(() => allSkills.find((s) => s.label === hoveredSkill) ?? null, [allSkills, hoveredSkill]);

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
            Hover for preview · Click/Tap for full details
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
                {g.items.map((item) => {
                  const active = hoveredSkill === item.label || selectedSkill?.label === item.label;
                  return (
                    <div key={item.label} className="relative">
                      <button
                        type="button"
                        onMouseEnter={() => setHoveredSkill(item.label)}
                        onMouseLeave={() => setHoveredSkill((cur) => (cur === item.label ? null : cur))}
                        onFocus={() => setHoveredSkill(item.label)}
                        onBlur={() => setHoveredSkill((cur) => (cur === item.label ? null : cur))}
                        onClick={() => { if (isNonTech(g.group)) { window.open(googleSkillUrl(item.label), '_blank', 'noopener,noreferrer'); return; } setSelectedSkill({ ...item, group: g.group }); }}
                        className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[11px] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2"
                        style={{ borderColor: active ? 'var(--accent)' : 'var(--border)', color: 'var(--text)', background: active ? 'var(--accent-soft)' : 'var(--surface)', boxShadow: active ? '0 8px 24px rgba(0,0,0,0.12)' : 'none' }}
                        aria-label={`${item.label} skill details`}
                        aria-expanded={selectedSkill?.label === item.label}
                      >
                        <SkillMark id={item.icon} size={16} />
                        <span>{item.label}</span>
                      </button>

                      <AnimatePresence>
                        {hoveredSkill === item.label && selectedSkill?.label !== item.label && (
                          <motion.div
                            initial={{ opacity: 0, y: 8, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 6, scale: 0.98 }}
                            transition={{ duration: 0.16 }}
                            className="pointer-events-none absolute left-0 top-[calc(100%+10px)] z-30 w-[280px] border p-3 backdrop-blur-md"
                            style={{ background: 'var(--card)', borderColor: 'var(--accent)', boxShadow: '0 18px 50px rgba(0,0,0,0.22)' }}
                          >
                            <p className="font-telemetry text-[8px] uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>{g.group}</p>
                            <p className="mt-1 font-display text-lg leading-tight" style={{ color: 'var(--text)' }}>{item.label}</p>
                            <p className="mt-2 text-[11px] leading-relaxed" style={{ color: 'var(--muted)' }}>{item.description}</p>
                            <p className="mt-2 text-[11px] leading-relaxed" style={{ color: 'var(--text)' }}><span style={{ color: 'var(--accent)' }}>How Tamesh uses it:</span> {item.usage}</p>
                            <p className="mt-2 font-telemetry text-[8px] uppercase tracking-[0.18em]" style={{ color: 'var(--muted)' }}>Click / tap for full details</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="mr-2 font-telemetry text-[9px] uppercase tracking-[0.2em]" style={{ color: 'var(--muted)' }}>Roadmap</span>
          {FUTURE_BADGES.map((b) => (
            <button
              key={b.label}
              type="button"
              onMouseEnter={() => setHoveredSkill(b.label)}
              onMouseLeave={() => setHoveredSkill((cur) => (cur === b.label ? null : cur))}
              onClick={() => setSelectedSkill({ label: b.label, href: b.href, icon: 'roadmap', description: b.description, usage: b.usage, proof: b.proof, group: 'Roadmap' })}
              className="relative rounded-full border px-3 py-1.5 text-[11px] transition-all hover:-translate-y-0.5"
              style={{ borderColor: 'var(--accent)', color: 'var(--accent)', background: hoveredSkill === b.label || selectedSkill?.label === b.label ? 'var(--accent)' : 'var(--accent-soft)', ...(hoveredSkill === b.label || selectedSkill?.label === b.label ? { color: 'var(--bg)' } : {}) }}
              aria-label={`${b.label} roadmap details`}
            >
              {b.label}
            </button>
          ))}
        </div>

        {/* Inline fallback preview for keyboard/touch users when hovering roadmap or when no modal */}
        <AnimatePresence>
          {hovered && !selectedSkill && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              className="mt-5 border p-4 md:hidden"
              style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}
            >
              <p className="font-telemetry text-[8px] uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>{hovered.group}</p>
              <p className="mt-1 font-display text-xl" style={{ color: 'var(--text)' }}>{hovered.label}</p>
              <p className="mt-2 text-sm" style={{ color: 'var(--muted)' }}>{hovered.description}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Modal open={!!selectedSkill} onClose={() => setSelectedSkill(null)}>
        {selectedSkill && (
          <div>
            <div className="mb-4 flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="mt-1 flex h-10 w-10 items-center justify-center border" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
                  {selectedSkill.icon === 'roadmap' ? <span className="font-telemetry text-sm" style={{ color: 'var(--accent)' }}>↗</span> : <SkillMark id={selectedSkill.icon} size={20} />}
                </div>
                <div>
                  <p className="font-telemetry text-[9px] uppercase tracking-[0.22em]" style={{ color: 'var(--accent)' }}>{selectedSkill.group}</p>
                  <h3 className="mt-1 font-display text-3xl leading-tight" style={{ color: 'var(--text)' }}>{selectedSkill.label}</h3>
                </div>
              </div>
              <button type="button" onClick={() => setSelectedSkill(null)} className="text-xs uppercase tracking-[0.2em]" style={{ color: 'var(--muted)' }}>Close</button>
            </div>

            <div className="space-y-4 border-t pt-4" style={{ borderColor: 'var(--border)' }}>
              <div>
                <p className="font-telemetry text-[9px] uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>What it is</p>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text)' }}>{selectedSkill.description}</p>
              </div>
              <div>
                <p className="font-telemetry text-[9px] uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>How Tamesh uses it</p>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>{selectedSkill.usage}</p>
              </div>
              <div>
                <p className="font-telemetry text-[9px] uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>Real implementation / proof</p>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>{selectedSkill.proof}</p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={selectedSkill.href}
                target={selectedSkill.href.startsWith('http') ? '_blank' : undefined}
                rel={selectedSkill.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="rounded-full px-4 py-2 font-telemetry text-[10px] uppercase tracking-[0.18em] transition-transform hover:-translate-y-0.5"
                style={{ background: 'var(--accent)', color: 'var(--bg)' }}
              >
                {selectedSkill.href.startsWith('http') ? 'Open official resource ↗' : 'Open related section'}
              </a>
              {selectedSkill.href.startsWith('http') && (
                <span className="font-telemetry text-[9px] uppercase tracking-[0.16em]" style={{ color: 'var(--muted)' }}>
                  Official docs / reference
                </span>
              )}
            </div>
          </div>
        )}
      </Modal>

      <ResumeViewer open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  );
}



