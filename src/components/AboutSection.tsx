import { motion } from 'framer-motion';
import { EDUCATION, EXPERIENCES, PROFILE } from '../data/portfolio';
import { GeometricTrio, SelectionBox } from './DesignMotifs';

const TOOL_TILES = [
  { code: 'Py', label: 'Python', bg: 'bg-[#111111] text-white border-[#111111]' },
  { code: 'Ts', label: 'TypeScript', bg: 'bg-white text-[#111111] border-[#111111]' },
  { code: 'Rs', label: 'Rust', bg: 'bg-[#111111] text-white border-[#111111]' },
  { code: 'Re', label: 'React/Next', bg: 'bg-white text-[#111111] border-[#111111]' },
  { code: 'Fa', label: 'FastAPI', bg: 'bg-[#111111] text-white border-[#111111]' },
  { code: 'Ai', label: 'AI / LLM', bg: 'bg-[#262626] text-white border-[#111111]' },
];

export function AboutSection() {
  return (
    <section id="about" className="pt-20 pb-12 bg-graph-light text-[#111111] overflow-hidden">
      {/* Top 3-Column Asymmetric CV Grid */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pb-24">
        <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-600 mb-10">
          <span>23.2156° N, 72.6369° E</span>
          <span className="text-[#111111] font-semibold">ABOUT / CURRICULUM VITAE</span>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Mascot inside Black Selection Box */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-3 flex flex-col items-start gap-4"
          >
            <SelectionBox padding="p-2" className="bg-[#111111]">
              <img
                src="/mascot-logo.png"
                alt="Yash Mascot"
                className="w-36 h-36 object-cover grayscale contrast-125"
              />
            </SelectionBox>
            <div className="font-mono text-[11px] uppercase tracking-wider text-neutral-600 space-y-1">
              <p className="text-[#111111] font-semibold">59+ PUBLIC REPOS</p>
              <p>20+ SECURITY TOOLS</p>
              <p>EN · HI · GU</p>
            </div>
          </motion.div>

          {/* Center Column: Bio + Education */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-5 space-y-8"
          >
            <div>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl uppercase tracking-tight mb-3">
                Builder by instinct.
              </h2>
              <p className="text-sm sm:text-base text-[#2B2B2B] leading-relaxed">
                <strong className="text-[#111111]">I&apos;m a BCA student and full-stack developer</strong>{' '}
                who builds web apps, AI companions, and security tooling. Lately I&apos;ve been
                shipping projects in Python, TypeScript, and Rust—learning best by building from
                scratch and testing how systems break.
              </p>
            </div>

            <div>
              <h3 className="font-display font-extrabold text-xl sm:text-2xl uppercase tracking-tight text-[#111111] mb-4">
                EDUCATION
              </h3>
              <div className="space-y-4 border-l-2 border-[#111111] pl-4">
                {EDUCATION.map((edu) => (
                  <div key={edu.degree}>
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-bold text-sm text-[#111111]">{edu.degree}</h4>
                      <span className="font-mono text-[11px] text-neutral-600 shrink-0">
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-xs text-neutral-600">{edu.institution}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: 2x3 App Icon Grid + Experience */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="lg:col-span-4 space-y-8"
          >
            <div className="grid grid-cols-3 gap-2.5 max-w-[230px]">
              {TOOL_TILES.map((tile) => (
                <div
                  key={tile.code}
                  title={tile.label}
                  className={`aspect-square rounded-xl border-2 flex flex-col items-center justify-center shadow-sm transition-transform hover:-translate-y-1 ${tile.bg}`}
                >
                  <span className="font-display font-extrabold text-lg leading-none">
                    {tile.code}
                  </span>
                  <span className="font-mono text-[9px] mt-1 opacity-80">{tile.label}</span>
                </div>
              ))}
            </div>

            <div id="experience">
              <h3 className="font-display font-extrabold text-xl sm:text-2xl uppercase tracking-tight text-[#111111] mb-4">
                EXPERIENCE
              </h3>
              <div className="space-y-4">
                {EXPERIENCES.map((exp) => (
                  <div key={exp.company} className="border-b border-neutral-300 pb-3 last:border-b-0">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-bold text-sm text-[#111111]">{exp.company}</h4>
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#111111] text-white">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-neutral-700">{exp.role}</p>
                    <p className="text-xs text-neutral-600 mt-1 leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Torn-Paper Black Ribbon Pierced by Center Monochrome Jagged Cutout Portrait */}
      <div className="relative py-10">
        <div className="relative">
          <svg
            viewBox="0 0 1440 36"
            preserveAspectRatio="none"
            className="w-full h-6 sm:h-9 block text-[#0D0D0D] -mb-px"
            fill="currentColor"
          >
            <path d="M0,36 L0,18 L45,8 L90,22 L140,6 L195,20 L250,10 L310,24 L370,4 L430,19 L490,9 L560,25 L620,6 L685,21 L750,8 L815,24 L880,5 L945,20 L1010,9 L1075,23 L1140,7 L1205,22 L1270,10 L1335,24 L1390,8 L1440,18 L1440,36 Z" />
          </svg>

          <div className="relative bg-[#0D0D0D] text-white py-14 sm:py-20 px-4">
            <div className="max-w-6xl mx-auto relative flex flex-col md:flex-row items-center justify-between gap-6">
              {/* Oversized Tilted White Name Typography (Left) */}
              <div className="flex-1 text-center md:text-left select-none -rotate-2 md:pr-4">
                <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                  <GeometricTrio color="#FFFFFF" accent="#A3A3A3" size={16} />
                </div>
                <div className="font-display font-black text-3xl sm:text-4xl lg:text-5xl xl:text-6xl tracking-tighter uppercase leading-[0.95]">
                  YASH
                  <br />
                  PATADIYA
                </div>
              </div>

              {/* Spacer for centered piercing portrait */}
              <div className="w-56 sm:w-64 md:w-72 lg:w-80 h-56 md:h-28 shrink-0" />

              {/* Oversized Tilted White Role Typography (Right) */}
              <div className="flex-1 text-center md:text-right select-none rotate-2 md:pl-4">
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-neutral-400 mb-2">
                  PORTFOLIO 2026
                </p>
                <div className="font-display font-black text-2xl sm:text-3xl lg:text-4xl tracking-tighter uppercase leading-none text-white">
                  FULL-STACK
                  <br />
                  &amp; AI DEV
                </div>
              </div>
            </div>
          </div>

          <svg
            viewBox="0 0 1440 36"
            preserveAspectRatio="none"
            className="w-full h-6 sm:h-9 block text-[#0D0D0D] -mt-px rotate-180"
            fill="currentColor"
          >
            <path d="M0,36 L0,18 L45,8 L90,22 L140,6 L195,20 L250,10 L310,24 L370,4 L430,19 L490,9 L560,25 L620,6 L685,21 L750,8 L815,24 L880,5 L945,20 L1010,9 L1075,23 L1140,7 L1205,22 L1270,10 L1335,24 L1390,8 L1440,18 L1440,36 Z" />
          </svg>
        </div>

        {/* Center Portrait Piercing Above & Below with Pure White & Black Jagged Sticker Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          whileHover={{ scale: 1.04, rotate: -1 }}
          transition={{ type: 'spring', stiffness: 220, damping: 18 }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <div className="pointer-events-auto p-2.5 bg-white clip-jagged-sticker shadow-2xl shadow-black/60 rotate-1">
            <div className="bg-[#111111] p-1 clip-jagged-sticker">
              <img
                src={PROFILE.photo}
                alt={PROFILE.name}
                className="w-52 h-64 sm:w-64 sm:h-80 object-cover object-top clip-jagged-sticker grayscale contrast-110"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
