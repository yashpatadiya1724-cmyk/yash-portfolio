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
    <section id="projects" className="bg-graph-dark text-white">
      <MarqueeStrip
        items={['SECURITY & SYSTEMS', 'AI & HEALTHTECH', 'FULL-STACK MVPS', 'OPEN SOURCE']}
      />

      {/* Moody Dark Discipline Hero with Monochrome 4-Corner Metadata & White Selection Box */}
      <div
        id="security-systems"
        className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-16 pb-12"
      >
        <div className="flex items-center justify-between text-[10px] sm:text-xs font-mono uppercase tracking-[0.2em] text-neutral-400 mb-12">
          <span>YASH PATADIYA · 2026</span>
          <span>59+ REPOSITORIES</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center py-6 sm:py-10"
        >
          <h2 className="font-display font-black text-3xl sm:text-5xl md:text-6xl uppercase tracking-tight text-white leading-tight">
            AI, SECURITY &amp;{' '}
            <SelectionBox variant="light" padding="px-3 sm:px-5 py-1" className="text-white mt-2 sm:mt-0">
              SYSTEMS
            </SelectionBox>
          </h2>
          <p className="mt-5 text-sm sm:text-base text-neutral-400 max-w-xl mx-auto">
            Production web applications, cybersecurity platforms, and Rust/Python systems built from scratch.
          </p>
        </motion.div>

        <div className="flex items-center justify-between text-[10px] sm:text-xs font-mono uppercase tracking-[0.2em] text-neutral-400 mt-8 pb-8 border-b border-white/10">
          <span>23.2156° N, 72.6369° E</span>
          <span>SELECTED WORK</span>
        </div>
      </div>

      {/* Filter Tabs + Showcase Grid */}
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
                  className={`px-4 py-2 rounded-md text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                    active
                      ? 'bg-white text-[#111111] font-semibold shadow-lg shadow-white/10'
                      : 'bg-white/5 text-neutral-300 border border-white/15 hover:border-white hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
          <span className="font-mono text-xs text-neutral-400">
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
                className="group flex flex-col justify-between rounded-xl border border-white/15 bg-[#121212]/90 p-6 hover:border-white transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-400">
                      {project.category}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {project.highlight && (
                        <span className="px-2 py-0.5 rounded-xs text-[10px] font-mono uppercase bg-white/10 text-white border border-white/20">
                          {project.highlight}
                        </span>
                      )}
                      {typeof project.stars === 'number' && project.stars > 0 && (
                        <span className="inline-flex items-center gap-1 text-xs font-mono text-neutral-200 bg-white/5 px-2 py-0.5 rounded-full border border-white/15">
                          <Star className="w-3 h-3 text-white fill-white" />
                          {project.stars}
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="font-display font-extrabold text-xl text-white group-hover:underline underline-offset-4 transition-all">
                    {project.title}
                  </h3>
                  <p className="text-[11px] font-mono text-neutral-400 mt-1 mb-3">
                    {project.tagline}
                  </p>
                  <p className="text-sm text-neutral-300 leading-relaxed mb-5">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-xs text-[10px] font-mono bg-white/5 text-neutral-300 border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center gap-4">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-white hover:text-neutral-300 transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      GitHub
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-neutral-300 hover:text-white transition-colors"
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
