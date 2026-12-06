import { motion } from 'framer-motion';
import { SKILL_GROUPS } from '../data/portfolio';

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 bg-[#F5F5F5] text-[#111111] border-y border-neutral-300">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-neutral-500 mb-2">
              TECHNICAL MATRIX
            </p>
            <h2 className="font-display font-black text-3xl sm:text-4xl uppercase tracking-tight">
              STACK &amp; CAPABILITIES
            </h2>
          </div>
          <p className="font-mono text-xs uppercase tracking-wider text-neutral-500">
            FULL-STACK · AI · SECURITY · SYSTEMS
          </p>
        </div>

        {/* Hairline-Bordered Monochrome Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-neutral-300 bg-[#F5F5F5]">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="p-7 border-r border-b border-neutral-300 flex flex-col justify-between hover:bg-white transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 font-semibold">
                    0{idx + 1} / DISCIPLINE
                  </span>
                  <span className="w-2 h-2 bg-[#111111]" />
                </div>
                <h3 className="font-display font-extrabold text-lg uppercase tracking-tight mb-4">
                  {group.title}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 text-xs font-mono bg-[#111111] text-white rounded-xs"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}

          {/* 6th Cell */}
          <div className="p-7 border-r border-b border-neutral-300 bg-[#111111] text-white flex flex-col justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400">
              06 / METHODOLOGY
            </span>
            <div>
              <p className="font-display font-black text-2xl uppercase leading-tight mb-2">
                SHIP FAST. TEST HARD.
              </p>
              <p className="text-xs text-neutral-400 font-mono">
                Playwright · Pytest · Vitest · Docker · Vercel · Railway
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
