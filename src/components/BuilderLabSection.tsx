import { motion } from 'framer-motion';
import { Shield, HeartPulse, Cpu } from 'lucide-react';

const POLAROIDS = [
  {
    title: 'CipherNest v2',
    caption: '20+ security tools & live threat map',
    tag: 'CYBERSECURITY',
    metric: '20+ TOOLS',
    rotate: '-rotate-3',
    tapeRotate: '-rotate-2',
    icon: Shield,
    bg: 'bg-gradient-to-br from-[#000000] via-[#1C1C1C] to-[#3A3A3A]',
  },
  {
    title: 'Mansitra AI',
    caption: '24/7 multilingual student wellness',
    tag: 'HEALTHTECH AI',
    metric: '7★ OPEN SOURCE',
    rotate: 'rotate-1',
    tapeRotate: 'rotate-2',
    icon: HeartPulse,
    bg: 'bg-gradient-to-br from-[#1A1A1A] via-[#0D0D0D] to-[#2E2E2E]',
  },
  {
    title: 'HandCheck CLI',
    caption: 'Offline Rust + FFmpeg robot video QA',
    tag: 'SYSTEMS / RUST',
    metric: 'RUST + FFMPEG',
    rotate: 'rotate-3',
    tapeRotate: '-rotate-1',
    icon: Cpu,
    bg: 'bg-gradient-to-br from-[#141414] via-[#262626] to-[#000000]',
  },
];

export function BuilderLabSection() {
  return (
    <section id="lab" className="py-24 bg-graph-light text-[#111111] overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="text-center mb-16"
        >
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-neutral-600 mb-2">
            SNAPSHOTS FROM
          </p>
          <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tight">
            THE STUDIO
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto items-center px-2">
          {POLAROIDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                whileHover={{ y: -12, rotate: 0, scale: 1.04 }}
                className={`relative bg-[#FAF9F5] p-3.5 pb-6 rounded-xs shadow-xl shadow-black/20 border border-neutral-300 ${card.rotate} transition-shadow cursor-default`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-5 bg-[#E2E2E2]/90 border border-black/10 shadow-xs ${card.tapeRotate}`}
                />

                <div
                  className={`aspect-[4/3.6] ${card.bg} rounded-xs p-5 flex flex-col justify-between text-white relative overflow-hidden`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-widest bg-white/15 backdrop-blur-sm px-2.5 py-1 rounded-xs">
                      {card.tag}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-300">
                      {card.metric}
                    </span>
                  </div>
                  <div>
                    <Icon className="w-9 h-9 text-white/90 mb-2" />
                    <h3 className="font-display font-extrabold text-xl leading-tight">
                      {card.title}
                    </h3>
                  </div>
                </div>
                <p className="font-hand text-2xl font-bold text-[#111111] mt-4 text-center">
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
