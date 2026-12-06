import { motion } from 'framer-motion';
import { GeometricTrio, SelectionBox } from './DesignMotifs';

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[92vh] flex flex-col justify-between pt-24 pb-12 bg-graph-light text-[var(--text)] overflow-hidden"
    >
      {/* Top Corner Technical Metadata */}
      <div className="max-w-6xl mx-auto w-full px-5 sm:px-8 flex items-center justify-between text-xs font-medium uppercase tracking-[0.18em] text-[var(--text-muted)]">
        <motion.span
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45 }}
        >
          DEVELOPER / ARCHITECT
        </motion.span>
        <motion.span
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45 }}
          className="text-[var(--accent)] font-bold"
        >
          2026
        </motion.span>
      </div>

      {/* Center Mega Wordmark: PORTF [MASCOT] LIO */}
      <div className="max-w-6xl mx-auto w-full px-5 sm:px-8 my-auto py-12 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative flex flex-wrap items-center justify-center gap-2 sm:gap-3 select-none"
        >
          <span className="font-display font-extrabold text-5xl sm:text-7xl md:text-8xl lg:text-[7rem] tracking-tight leading-none text-[var(--text)]">
            PORTF
          </span>

          <motion.div
            whileHover={{ scale: 1.07, rotate: -3 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            className="relative"
          >
            <SelectionBox padding="p-1 sm:p-1.5" className="bg-[var(--dark-bg)] shadow-xl shadow-black/20">
              <img
                src="/mascot-logo.png"
                alt="Yash Patadiya Camera-Eye Mascot"
                className="w-16 h-16 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 object-cover grayscale contrast-125"
              />
            </SelectionBox>

            <div className="hidden sm:flex items-start gap-1.5 absolute -bottom-14 left-1/2 -translate-x-1/4 whitespace-nowrap pointer-events-none">
              <svg
                width="44"
                height="40"
                viewBox="0 0 48 44"
                fill="none"
                className="text-[var(--accent)] -mt-3"
              >
                <path
                  d="M42 36C22 36 12 24 10 6"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M4 12L10 5L16 12"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="font-display text-xl md:text-2xl font-bold text-[var(--text)] -rotate-2">
                Yash Patadiya
              </span>
            </div>
          </motion.div>

          <span className="font-display font-extrabold text-5xl sm:text-7xl md:text-8xl lg:text-[7rem] tracking-tight leading-none text-[var(--text)]">
            LIO
          </span>
        </motion.div>

        <div className="sm:hidden mt-4">
          <span className="font-display text-lg font-bold text-[var(--text)]">
            — Yash Patadiya
          </span>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-16 sm:mt-20 text-center text-sm sm:text-base text-[var(--text-muted)] max-w-xl font-medium"
        >
          Founder &amp; CEO at <span className="text-[var(--accent)] font-semibold">Mansitra</span> ·
          Web Developer at <span className="font-semibold text-[var(--text)]">Udaan Works</span> ·
          Building AI Systems, Web Apps &amp; Security Tooling.
        </motion.p>
      </div>

      {/* Bottom 3-Icon Geometric Cluster */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.35 }}
        className="max-w-6xl mx-auto w-full px-5 sm:px-8 flex flex-col items-center gap-3"
      >
        <GeometricTrio color="var(--text)" accent="var(--accent)" size={20} />
        <span className="text-xs font-medium uppercase tracking-[0.22em] text-[var(--text-muted)]">
          SCROLL TO EXPLORE
        </span>
      </motion.div>
    </section>
  );
}
