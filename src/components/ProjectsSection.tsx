import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Star } from 'lucide-react';
import { PROJECTS, type Project } from '../data/portfolio';
import { MarqueeStrip, SelectionBox } from './DesignMotifs';

const CATEGORIES = ['All', 'Security & Systems', 'AI & HealthTech', 'Full-Stack & B2B'] as const;

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All');

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="bg-graph-dark text-[var(--text-on-dark)]">
      <MarqueeStrip
        items={['SECURITY & SYSTEMS', 'AI & HEALTHTECH', 'FULL-STACK MVPS', 'OPEN SOURCE']}
      />

      <div
        id="security-systems"
        className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-16 pb-12"
      >
        <div className="flex items-center justify-between text-xs font-medium uppercase tracking-[0.18em] text-[var(--text-muted-on-dark)] mb-12">
          <span>YASH PATADIYA · 2026</span>
          <span className="text-[var(--accent)] font-semibold">59+ REPOSITORIES</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center py-6 sm:py-10"
        >
          <h2 className="font-display font-bold text-3xl sm:text-5xl md:text-6xl uppercase tracking-tight text-[var(--text-on-dark)] leading-tight">
            AI, SECURITY &amp;{' '}
            <SelectionBox variant="light" padding="px-3 sm:px-5 py-1" className="text-white mt-2 sm:mt-0">
              SYSTEMS
            </SelectionBox>
          </h2>
          <p className="mt-5 text-sm sm:text-base text-[var(--text-muted-on-dark)] max-w-xl mx-auto">
            Production web applications, cybersecurity platforms, and Rust/Python systems built from scratch.
          </p>
        </motion.div>

        <div className="flex items-center justify-between text-xs font-medium uppercase tracking-[0.18em] text-[var(--text-muted-on-dark)] mt-8 pb-8 border-b border-[var(--border-dark)]">
          <span>23.2156° N, 72.6369° E</span>
          <span>SELECTED WORK</span>
        </div>
      </div>

      <div id="ai-fullstack" className="max-w-6xl mx-auto px-5 sm:px-8 pb-24">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-md text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                    active
                      ? 'bg-[var(--accent)] text-white shadow-lg shadow-black/25'
                      : 'bg-[var(--dark-surface)] text-[var(--text-muted-on-dark)] border border-[var(--border-dark)] hover:border-[var(--accent)] hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
          <span className="text-xs font-medium text-[var(--text-muted-on-dark)]">
            Showing {filtered.length} projects
          </span>
        </div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((project: Project) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="group flex flex-col justify-between rounded-xl border border-[var(--border-dark)] bg-[var(--dark-surface)] p-6 hover:border-[var(--accent)] transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-medium uppercase tracking-wider text-[var(--text-muted-on-dark)]">
                      {project.category}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {project.highlight && (
                        <span className="px-2 py-0.5 rounded-xs text-xs font-medium uppercase bg-[var(--accent)] text-white">
                          {project.highlight}
                        </span>
                      )}
                      {typeof project.stars === 'number' && project.stars > 0 && (
                        <span className="inline-flex items-center gap-1 text-xs text-[var(--text-on-dark)] bg-white/5 px-2 py-0.5 rounded-full border border-[var(--border-dark)]">
                          <Star className="w-3 h-3 text-[var(--accent)] fill-[var(--accent)]" />
                          {project.stars}
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="font-display font-bold text-xl text-[var(--text-on-dark)] group-hover:underline underline-offset-4 transition-all">
                    {project.title}
                  </h3>
                  <p className="text-xs font-medium text-[var(--text-muted-on-dark)] mt-1 mb-3">
                    {project.tagline}
                  </p>
                  <p className="text-sm text-[var(--text-muted-on-dark)] leading-relaxed mb-5">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-xs text-xs bg-[var(--dark-bg)] text-[var(--text-muted-on-dark)] border border-[var(--border-dark)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-[var(--border-dark)] flex items-center gap-4">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-on-dark)] hover:text-[var(--accent)] transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      GitHub
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--accent)] hover:text-white transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Live
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
