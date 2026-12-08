import { useState } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Github, Star } from 'lucide-react';
import { PROJECTS, type Project } from '../data/portfolio';
import { MarqueeStrip, SelectionBox } from './DesignMotifs';
import { Reveal, SplitHeading } from './Reveal';

const CATEGORIES = ['All', 'Security & Systems', 'AI & HealthTech', 'Full-Stack & B2B'] as const;

function ProjectCard({ project }: { project: Project }) {
  const prefersReduced = useReducedMotion();
  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const rotateX = useSpring(rotateXRaw, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 260, damping: 24 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    e.currentTarget.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    e.currentTarget.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);

    const maxTilt = 7.5;
    rotateXRaw.set((0.5 - py) * (maxTilt * 2));
    rotateYRaw.set((px - 0.5) * (maxTilt * 2));
  };

  const handleMouseLeave = () => {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
  };

  return (
    <motion.article
      layout
      data-cursor="VIEW"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
      animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
      whileHover={prefersReduced ? undefined : { y: -4 }}
      transition={{ duration: 0.25 }}
      style={
        prefersReduced
          ? undefined
          : {
              transformPerspective: 900,
              rotateX,
              rotateY,
            }
      }
      className="group spotlight-card flex flex-col justify-between rounded-xl border border-[var(--border-dark)] bg-[var(--dark-surface)] p-6 will-change-transform"
    >
      <div className="relative z-10">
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
          <Link to={`/projects/${project.slug}`} className="hover:text-[var(--accent)] transition-colors">
            {project.title}
          </Link>
        </h3>
        <p className="text-xs font-medium text-[var(--text-muted-on-dark)] mt-1 mb-3">
          {project.tagline}
        </p>
        <p className="text-sm text-[var(--text-muted-on-dark)] leading-relaxed mb-5">
          {project.description}
        </p>
      </div>

      <div className="relative z-10 space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="chip-lift px-2 py-0.5 rounded-xs text-xs bg-[var(--dark-bg)] text-[var(--text-muted-on-dark)] border border-[var(--border-dark)]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="pt-3 border-t border-[var(--border-dark)] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="arrow-slide-group inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-on-dark)] hover:text-[var(--accent)] transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              GitHub
              <ExternalLink className="w-3 h-3 arrow-slide-icon opacity-70" />
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="arrow-slide-group inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--accent)] hover:text-white transition-colors"
              >
                Live
                <ExternalLink className="w-3.5 h-3.5 arrow-slide-icon" />
              </a>
            )}
          </div>
          <Link
            to={`/projects/${project.slug}`}
            className="arrow-slide-group inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted-on-dark)] hover:text-[var(--text-on-dark)] transition-colors"
          >
            Case study
            <ArrowRight className="w-3 h-3 arrow-slide-icon" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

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

        <div className="text-center py-6 sm:py-10">
          <h2 className="font-display font-bold text-3xl sm:text-5xl md:text-6xl uppercase tracking-tight text-[var(--text-on-dark)] leading-tight flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <SplitHeading text="AI, SECURITY &" as="span" className="inline-block" />
            <SelectionBox variant="light" padding="px-3 sm:px-5 py-1" className="text-white">
              SYSTEMS
            </SelectionBox>
          </h2>
          <Reveal variant="fade-up" delay={0.1}>
            <p className="mt-5 text-sm sm:text-base text-[var(--text-muted-on-dark)] max-w-xl mx-auto">
              Production web applications, cybersecurity platforms, and Rust/Python systems built from scratch.
            </p>
          </Reveal>
        </div>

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
                  data-magnetic
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-md text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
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
              <ProjectCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
