import { motion } from 'framer-motion';
import { Briefcase, CheckCircle2 } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24 bg-[#05070B] text-white border-t border-white/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="inline-block font-mono text-xs font-semibold uppercase tracking-widest text-blue-400 bg-blue-950/60 border border-blue-500/30 px-3 py-1 rounded-full mb-3">
            02 / Experience
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight">
            Shipping production software &amp; leading products.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative rounded-2xl border border-white/10 bg-[#0B1120] p-7 hover:border-blue-500/50 transition-all"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-blue-600/15 border border-blue-500/30 flex items-center justify-center text-blue-400">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl text-white">{exp.company}</h3>
                    <p className="text-sm font-medium text-blue-400">{exp.role}</p>
                  </div>
                </div>
                <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-blue-600 text-white">
                  {exp.period}
                </span>
              </div>

              <p className="text-slate-300 text-sm leading-relaxed mb-5">{exp.description}</p>

              <ul className="space-y-2.5">
                {exp.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-400">
                    <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
