import { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Download } from 'lucide-react';
import { GeometricTrio } from './DesignMotifs';

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollY } = useScroll();
  const wordmarkY = useTransform(scrollY, [0, 500], [0, -70]);
  const wordmarkOpacity = useTransform(scrollY, [0, 460], [1, 0.35]);
  const mascotScrollRotate = useTransform(scrollY, [0, 500], [0, 8]);
  const scrollHintOpacity = useTransform(scrollY, [0, 120], [1, 0]);

  // Subtle mouse parallax for hero mascot
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const mascotMouseX = useSpring(mouseX, { stiffness: 180, damping: 24 });
  const mascotMouseY = useSpring(mouseY, { stiffness: 180, damping: 24 });

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx * 16);
    mouseY.set(ny * 12);
  };

  const handleHeroMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      id="top"
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={handleHeroMouseLeave}
      className="relative min-h-[92vh] flex flex-col justify-between pt-24 pb-12 bg-graph-light text-[var(--text)] overflow-hidden"
    >
      {/* Top Corner Technical Metadata */}
      <div className="max-w-6xl mx-auto w-full px-5 sm:px-8 flex items-center justify-between text-xs font-medium uppercase tracking-[0.18em] text-[var(--text-muted)]">
        <motion.span
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, x: -12 }}
          animate={prefersReduced ? { opacity: 1 } : { opacity: 1, x: 0 }}
          transition={{ duration: 0.45 }}
        >
          DEVELOPER / ARCHITECT
        </motion.span>
        <motion.span
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, x: 12 }}
          animate={prefersReduced ? { opacity: 1 } : { opacity: 1, x: 0 }}
          transition={{ duration: 0.45 }}
          className="text-[var(--accent)] font-bold"
        >
          2026
        </motion.span>
      </div>

      {/* Center Mega Wordmark: PORTF [MASCOT] LIO */}
      <motion.div
        style={
          prefersReduced
            ? undefined
            : { y: wordmarkY, opacity: wordmarkOpacity }
        }
        className="max-w-6xl mx-auto w-full px-5 sm:px-8 my-auto py-12 flex flex-col items-center will-change-transform"
      >
        <motion.div
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
          animate={prefersReduced ? { opacity: 1 } : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative flex flex-wrap items-center justify-center gap-2 sm:gap-3 select-none"
        >
          <span className="font-display font-extrabold text-5xl sm:text-7xl md:text-8xl lg:text-[7rem] tracking-tight leading-none text-[var(--text)]">
            PORTF
          </span>

          <motion.div
            data-magnetic
            style={
              prefersReduced
                ? undefined
                : {
                    x: mascotMouseX,
                    y: mascotMouseY,
                    rotate: mascotScrollRotate,
                  }
            }
            whileHover={prefersReduced ? undefined : { scale: 1.09, rotate: -4 }}
            transition={{ type: 'spring', stiffness: 280, damping: 18 }}
            className="relative will-change-transform"
          >
            <div className="p-[3px] rounded-full bg-gradient-to-tr from-[var(--accent)] via-[#e0282c] to-[var(--dark-bg)] shadow-xl shadow-black/20">
              <div className="p-[3px] rounded-full bg-[var(--bg)]">
                <img
                  src="/mascot-logo.png"
                  alt="Yash Patadiya Camera-Eye Mascot"
                  className="w-16 h-16 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 rounded-full object-cover grayscale contrast-125"
                />
              </div>
            </div>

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
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
          animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-16 sm:mt-20 text-center text-sm sm:text-base text-[var(--text-muted)] max-w-xl font-medium"
        >
          Founder &amp; CEO at <span className="text-[var(--accent)] font-semibold">Mansitra</span> ·
          Web Developer at <span className="font-semibold text-[var(--text)]">Udaan Works</span> ·
          Building AI Systems, Web Apps &amp; Security Tooling.
        </motion.p>

        <motion.div
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
          animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.32 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="/Yash_Patadiya_Resume.pdf"
            download="Yash_Patadiya_Resume.pdf"
            data-magnetic
            className="btn-shine inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[var(--dark-bg)] text-[var(--text-on-dark)] hover:bg-[var(--accent)] hover:text-white text-xs font-semibold uppercase tracking-wider transition-colors shadow-md shadow-black/15"
          >
            <Download className="w-3.5 h-3.5" />
            Download Resume
          </a>
          <a
            href="#projects"
            data-magnetic
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] text-xs font-semibold uppercase tracking-wider transition-colors"
          >
            View Projects
          </a>
        </motion.div>
      </motion.div>

      {/* Bottom 3-Icon Geometric Cluster */}
      <motion.div
        initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
        animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.35 }}
        style={prefersReduced ? undefined : { opacity: scrollHintOpacity }}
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
