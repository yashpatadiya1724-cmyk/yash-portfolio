import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Award, CheckCircle2, X } from 'lucide-react';
import { CERTIFICATES, type CertificateItem } from '../data/portfolio';
import { MarqueeStrip } from './DesignMotifs';
import { Reveal, SplitHeading } from './Reveal';

const CERT_CATEGORIES = ['All', 'AI & Agents', 'Hackathons', 'Competitions & Events'] as const;

export function CertificatesSection() {
  const [filter, setFilter] = useState<(typeof CERT_CATEGORIES)[number]>('All');
  const [selected, setSelected] = useState<CertificateItem | null>(null);
  const prefersReduced = useReducedMotion();

  const items =
    filter === 'All'
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.category === filter);

  return (
    <section id="certificates" className="bg-graph-light text-[var(--text)]">
      <MarqueeStrip
        items={['AI CERTIFICATIONS', 'HACKATHONS', 'TECHNICAL EVENTS', 'CREDENTIALS']}
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <Reveal variant="fade-up">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)] mb-2">
                VERIFIED CREDENTIALS
              </p>
            </Reveal>
            <SplitHeading
              text="CERTIFICATES & HACKATHONS"
              className="font-display font-bold text-3xl sm:text-4xl uppercase tracking-tight"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {CERT_CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  data-magnetic
                  onClick={() => setFilter(cat)}
                  className={`px-3.5 py-2 rounded-md text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                    active
                      ? 'bg-[var(--accent)] text-white'
                      : 'bg-[var(--surface-elevated)] text-[var(--text-muted)] border border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--text)]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {items.map((cert) => (
              <motion.button
                layout
                type="button"
                key={cert.id}
                onClick={() => setSelected(cert)}
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
                animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
                whileHover={prefersReduced ? undefined : { y: -4, rotate: -0.6 }}
                transition={{ duration: 0.25 }}
                className="text-left group rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6 hover:border-[var(--accent)] hover:shadow-xl hover:shadow-black/15 transition-all cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="w-10 h-10 rounded-md bg-[var(--dark-bg)] text-[var(--text-on-dark)] flex items-center justify-center group-hover:bg-[var(--accent)] group-hover:text-white group-hover:-rotate-6 transition-all duration-200">
                      <Award className="w-5 h-5" />
                    </span>
                    <span className="text-xs font-medium uppercase tracking-wider px-2.5 py-1 rounded bg-[var(--surface)] text-[var(--text)] border border-[var(--border)]">
                      {cert.category}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-medium text-[var(--text-muted)] mt-1">{cert.issuer}</p>
                  <p className="text-sm text-[var(--text-muted)] mt-3 leading-relaxed">
                    {cert.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[var(--surface)] flex items-center gap-1.5 text-xs font-medium text-[var(--text)]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
                  <span>{cert.badge}</span>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 12 }}
              animate={prefersReduced ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-xl bg-[var(--surface-elevated)] text-[var(--text)] border-2 border-[var(--accent)] p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-md bg-[var(--accent)] text-white flex items-center justify-center">
                    <Award className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-lg">{selected.title}</h3>
                    <p className="text-xs font-medium text-[var(--accent)]">{selected.issuer}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="p-1.5 rounded-md text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--surface)]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-4">
                {selected.description}
              </p>
              <div className="rounded-md bg-[var(--dark-bg)] text-[var(--text-on-dark)] p-3.5 text-xs font-medium flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[var(--accent)] shrink-0" />
                <span>{selected.badge} · {selected.category}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
