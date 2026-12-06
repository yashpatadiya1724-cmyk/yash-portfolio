import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, CheckCircle2, X } from 'lucide-react';
import { CERTIFICATES, type CertificateItem } from '../data/portfolio';
import { MarqueeStrip } from './DesignMotifs';

const CERT_CATEGORIES = ['All', 'AI & Agents', 'Hackathons', 'Competitions & Events'] as const;

export function CertificatesSection() {
  const [filter, setFilter] = useState<(typeof CERT_CATEGORIES)[number]>('All');
  const [selected, setSelected] = useState<CertificateItem | null>(null);

  const items =
    filter === 'All'
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.category === filter);

  return (
    <section id="certificates" className="bg-graph-light text-[#111111]">
      <MarqueeStrip
        items={['AI CERTIFICATIONS', 'HACKATHONS', 'TECHNICAL EVENTS', 'CREDENTIALS']}
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-neutral-600 mb-2">
              VERIFIED CREDENTIALS
            </p>
            <h2 className="font-display font-black text-3xl sm:text-4xl uppercase tracking-tight">
              CERTIFICATES &amp; HACKATHONS
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CERT_CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`px-3.5 py-2 rounded-md text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                    active
                      ? 'bg-[#111111] text-white'
                      : 'bg-white text-neutral-700 border border-neutral-300 hover:border-[#111111] hover:text-[#111111]'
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
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="text-left group rounded-xl border border-neutral-300 bg-white p-6 hover:border-[#111111] hover:shadow-xl hover:shadow-black/10 transition-all cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="w-10 h-10 rounded-md bg-[#111111] text-white flex items-center justify-center group-hover:bg-neutral-800 transition-colors">
                      <Award className="w-5 h-5" />
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded bg-neutral-100 text-neutral-800 border border-neutral-300">
                      {cert.category}
                    </span>
                  </div>
                  <h3 className="font-display font-extrabold text-lg text-[#111111] group-hover:underline underline-offset-4 transition-all">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-mono text-neutral-500 mt-1">{cert.issuer}</p>
                  <p className="text-sm text-neutral-600 mt-3 leading-relaxed">
                    {cert.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-neutral-100 flex items-center gap-1.5 text-xs font-mono text-neutral-800">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#111111] shrink-0" />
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
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-xl bg-white text-[#111111] border-2 border-[#111111] p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-md bg-[#111111] text-white flex items-center justify-center">
                    <Award className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="font-display font-extrabold text-lg">{selected.title}</h3>
                    <p className="text-xs text-neutral-600 font-mono">{selected.issuer}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="p-1.5 rounded-md text-neutral-400 hover:text-[#111111] hover:bg-neutral-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="text-sm text-neutral-600 leading-relaxed mb-4">
                {selected.description}
              </p>
              <div className="rounded-md bg-[#111111] text-white p-3.5 font-mono text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-white shrink-0" />
                <span>{selected.badge} · {selected.category}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
