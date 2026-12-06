import { motion, useReducedMotion } from 'framer-motion';
import { Shield, HeartPulse, Cpu } from 'lucide-react';
import { Reveal, SplitHeading } from './Reveal';

const POLAROIDS = [
  {
    title: 'CipherNest v2',
    caption: '20+ security tools & live threat map',
    tag: 'CYBERSECURITY',
    metric: '20+ TOOLS',
    rotate: '-rotate-3',
    tapeRotate: '-rotate-2',
    icon: Shield,
    bg: 'bg-gradient-to-br from-[#191919] via-[#262626] to-[#BB080B]',
  },
  {
    title: 'Mansitra AI',
    caption: '24/7 multilingual student wellness',
    tag: 'HEALTHTECH AI',
    metric: '7★ OPEN SOURCE',
    rotate: 'rotate-1',
    tapeRotate: 'rotate-2',
    icon: HeartPulse,
    bg: 'bg-gradient-to-br from-[#BB080B] via-[#8E0608] to-[#191919]',
  },
  {
    title: 'HandCheck CLI',
    caption: 'Offline Rust + FFmpeg robot video QA',
    tag: 'SYSTEMS / RUST',
    metric: 'RUST + FFMPEG',
    rotate: 'rotate-3',
    tapeRotate: '-rotate-1',
    icon: Cpu,
    bg: 'bg-gradient-to-br from-[#191919] via-[#2E2E2E] to-[#111111]',
  },
];

export function BuilderLabSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="lab" className="py-24 bg-graph-light text-[var(--text)] overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="text-center mb-16">
          <Reveal variant="fade-up">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)] mb-2">
              SNAPSHOTS FROM
            </p>
          </Reveal>
          <SplitHeading
            text="THE STUDIO"
            className="font-display font-bold text-3xl sm:text-5xl uppercase tracking-tight"
          />
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto items-center px-2">
          {POLAROIDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
                whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: prefersReduced ? 0 : idx * 0.1 }}
                whileHover={prefersReduced ? undefined : { y: -12, rotate: 0, scale: 1.04 }}
                className={`relative bg-[var(--surface-elevated)] p-3.5 pb-6 rounded-xs shadow-xl shadow-black/15 border border-[var(--border)] ${card.rotate} transition-shadow cursor-default`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-5 bg-[var(--surface)]/90 border border-[var(--border)] shadow-xs ${card.tapeRotate}`}
                />

                <div
                  className={`aspect-[4/3.6] ${card.bg} rounded-xs p-5 flex flex-col justify-between text-white relative overflow-hidden`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium uppercase tracking-wider bg-white/15 backdrop-blur-sm px-2.5 py-1 rounded-xs">
                      {card.tag}
                    </span>
                    <span className="text-xs uppercase tracking-wider text-white/85">
                      {card.metric}
                    </span>
                  </div>
                  <div>
                    <Icon className="w-9 h-9 text-white/90 mb-2" />
                    <h3 className="font-display font-bold text-xl leading-tight">
                      {card.title}
                    </h3>
                  </div>
                </div>
                <p className="font-display text-lg font-bold text-[var(--text)] mt-4 text-center">
                  {card.caption}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
