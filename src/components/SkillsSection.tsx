import { motion, useReducedMotion } from 'framer-motion';
import { SKILL_GROUPS } from '../data/portfolio';
import { Reveal, SplitHeading } from './Reveal';

export function SkillsSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="skills" className="py-24 bg-[var(--surface)] text-[var(--text)] border-y border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <Reveal variant="fade-up">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)] mb-2">
                TECHNICAL MATRIX
              </p>
            </Reveal>
            <SplitHeading
              text="STACK & CAPABILITIES"
              className="font-display font-bold text-3xl sm:text-4xl uppercase tracking-tight"
            />
          </div>
          <Reveal variant="fade-up" delay={0.08}>
            <p className="text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
              FULL-STACK · AI · SECURITY · SYSTEMS
            </p>
          </Reveal>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[var(--border)] bg-[var(--surface)]">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={group.title}
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
              whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: prefersReduced ? 0 : idx * 0.05 }}
              className="p-7 border-r border-b border-[var(--border)] flex flex-col justify-between hover:bg-[var(--surface-elevated)] transition-colors duration-200"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-xs uppercase tracking-[0.18em] text-[var(--text-muted)] font-semibold">
                    0{idx + 1} / DISCIPLINE
                  </span>
                  <span className="w-2 h-2 bg-[var(--accent)]" />
                </div>
                <h3 className="font-display font-bold text-lg uppercase tracking-tight mb-4">
                  {group.title}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="skill-chip-lift px-2.5 py-1 text-xs font-medium bg-[var(--dark-bg)] text-[var(--text-on-dark)] rounded-xs cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}

          <Reveal
            variant="scale"
            delay={0.2}
            className="p-7 border-r border-b border-[var(--border)] bg-[var(--dark-bg)] text-[var(--text-on-dark)] flex flex-col justify-between"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              06 / METHODOLOGY
            </span>
            <div>
              <p className="font-display font-bold text-2xl uppercase leading-tight mb-2">
                SHIP FAST. TEST HARD.
              </p>
              <p className="text-xs sm:text-sm text-[var(--text-muted-on-dark)]">
                Playwright · Pytest · Vitest · Docker · Vercel · Railway
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
