import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EDUCATION, EXPERIENCES, PROFILE } from '../data/portfolio';
import { GeometricTrio, SelectionBox } from './DesignMotifs';
import { Reveal, SplitHeading } from './Reveal';

interface ToolTile {
  label: string;
  bg: string;
  icon: ReactNode;
}

const TOOL_TILES: ToolTile[] = [
  {
    label: 'Python',
    bg: 'bg-[var(--dark-bg)] text-[var(--text-on-dark)] border-[var(--dark-bg)]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor" aria-hidden="true">
        <path d="M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.007 2.752h5.814v.826H3.9S0 5.789 0 11.969c0 6.18 3.403 5.96 3.403 5.96h2.032v-2.867s-.109-3.402 3.35-3.402h5.766s3.24.052 3.24-3.131V3.184S18.28 0 11.914 0zM8.708 1.85a1.045 1.045 0 1 1 0 2.09 1.045 1.045 0 0 1 0-2.09z" />
        <path d="M12.086 24c6.094 0 5.714-2.656 5.714-2.656l-.007-2.752h-5.814v-.826h8.121S24 18.211 24 12.031c0-6.18-3.403-5.96-3.403-5.96h-2.032v2.867s.109 3.402-3.35 3.402H9.449s-3.24-.052-3.24 3.131v5.345S5.72 24 12.086 24zm3.206-1.85a1.045 1.045 0 1 1 0-2.09 1.045 1.045 0 0 1 0 2.09z" opacity="0.85" />
      </svg>
    ),
  },
  {
    label: 'TypeScript',
    bg: 'bg-[var(--surface-elevated)] text-[var(--text)] border-[var(--border)]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor" aria-hidden="true">
        <path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" />
      </svg>
    ),
  },
  {
    label: 'Rust',
    bg: 'bg-[var(--dark-bg)] text-[var(--text-on-dark)] border-[var(--dark-bg)]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor" aria-hidden="true">
        <path d="M23.835 11.491l-1.555-.907a10.4 10.4 0 0 0-.294-1.674l1.169-1.363a.33.33 0 0 0-.08-.495l-1.766-.599a10.35 10.35 0 0 0-.682-1.554l.804-1.603a.33.33 0 0 0-.202-.458l-1.856-.166a10.27 10.27 0 0 0-1.028-1.339l.388-1.747a.33.33 0 0 0-.312-.392l-1.825.276a10.22 10.22 0 0 0-1.309-1.038l-.054-1.787a.33.33 0 0 0-.402-.3l-1.678.7a10.37 10.37 0 0 0-1.509-.673L12.165.165a.33.33 0 0 0-.465 0l-.907 1.555a10.4 10.4 0 0 0-1.674.294L7.756.845a.33.33 0 0 0-.495.08l-.599 1.766a10.35 10.35 0 0 0-1.554.682l-1.603-.804a.33.33 0 0 0-.458.202l-.166 1.856a10.27 10.27 0 0 0-1.339 1.028L.795 5.267a.33.33 0 0 0-.392.312l.276 1.825a10.22 10.22 0 0 0-1.038 1.309L-1.146 8.767a.33.33 0 0 0-.3.402l.7 1.678a10.37 10.37 0 0 0-.673 1.509l-1.416.826a.33.33 0 0 0 0 .465l1.555.907c.08.567.18 1.126.294 1.674l-1.169 1.363a.33.33 0 0 0 .08.495l1.766.599c.21.529.438 1.048.682 1.554l-.804 1.603a.33.33 0 0 0 .202.458l1.856.166c.324.462.668.909 1.028 1.339l-.388 1.747a.33.33 0 0 0 .312.392l1.825-.276c.42.368.857.715 1.309 1.038l.054 1.787a.33.33 0 0 0 .402.3l1.678-.7c.495.245 1 .47 1.509.673l.826 1.416a.33.33 0 0 0 .465 0l.907-1.555c.567-.08 1.126-.18 1.674-.294l1.363 1.169a.33.33 0 0 0 .495-.08l.599-1.766c.529-.21 1.048-.438 1.554-.682l1.603.804a.33.33 0 0 0 .458-.202l.166-1.856c.462-.324.909-.668 1.339-1.028l1.747.388a.33.33 0 0 0 .392-.312l-.276-1.825c.368-.42.715-.857 1.038-1.309l1.787-.054a.33.33 0 0 0 .3-.402l-.7-1.678c.245-.495.47-1 .673-1.509l1.416-.826a.33.33 0 0 0 0-.465zM12 18.25A6.25 6.25 0 1 1 12 5.75a6.25 6.25 0 0 1 0 12.5zm1.2-6.5h-2.5V9.5h2.5c.69 0 1.25.56 1.25 1.25v.5c0 .69-.56 1.25-1.25 1.25z" />
      </svg>
    ),
  },
  {
    label: 'React / Next',
    bg: 'bg-[var(--surface-elevated)] text-[var(--text)] border-[var(--border)]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    label: 'FastAPI',
    bg: 'bg-[var(--dark-bg)] text-[var(--text-on-dark)] border-[var(--dark-bg)]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor" aria-hidden="true">
        <path d="M12 0C5.375 0 0 5.375 0 12s5.375 12 12 12 12-5.375 12-12S18.625 0 12 0zm-.624 21.62v-7.528H7.19L13.203 2.38v7.528h4.029L11.376 21.62z" />
      </svg>
    ),
  },
  {
    label: 'AI / LLM',
    bg: 'bg-[var(--accent)] text-white border-[var(--accent)]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor" aria-hidden="true">
        <path d="M12 1.5l2.35 6.15L20.5 10l-6.15 2.35L12 18.5l-2.35-6.15L3.5 10l6.15-2.35L12 1.5zm6.5 13l1.1 2.9 2.9 1.1-2.9 1.1-1.1 2.9-1.1-2.9-2.9-1.1 2.9-1.1 1.1-2.9z" />
      </svg>
    ),
  },
];

export function AboutSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="about" className="pt-20 pb-12 bg-graph-light text-[var(--text)] overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pb-24">
        <div className="flex items-center justify-between text-xs font-medium uppercase tracking-[0.18em] text-[var(--text-muted)] mb-10">
          <span>23.2156° N, 72.6369° E</span>
          <span className="text-[var(--accent)] font-semibold">ABOUT / CURRICULUM VITAE</span>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <Reveal variant="fade-left" className="lg:col-span-3 flex flex-col items-start gap-4">
            <SelectionBox padding="p-2" className="bg-[var(--dark-bg)]">
              <img
                src={PROFILE.mascot}
                alt="Yash Patadiya, full-stack and AI engineer, founder of Mansitra"
                width={144}
                height={144}
                loading="lazy"
                className="w-36 h-36 object-cover grayscale contrast-125"
              />
            </SelectionBox>
            <div className="text-xs font-medium uppercase tracking-wider text-[var(--text-muted)] space-y-1">
              <p className="text-[var(--text)] font-semibold">59+ PUBLIC REPOS</p>
              <p>20+ SECURITY TOOLS</p>
              <p>EN · HI · GU</p>
            </div>
          </Reveal>

          <Reveal variant="fade-up" delay={0.08} className="lg:col-span-5 space-y-8">
            <div>
              <SplitHeading
                text="Builder by instinct."
                className="font-display font-bold text-2xl sm:text-3xl uppercase tracking-tight mb-3"
              />
              <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
                <strong className="text-[var(--text)]">
                  Full-stack developer in India, AI developer, and Founder of Mansitra
                </strong>{' '}
                (Web Developer at Udaan Works), based in Gandhinagar / Ahmedabad, Gujarat. I build
                MVP development for startups, AI products, and cybersecurity tools with Next.js /
                React / Node.js / FastAPI, TypeScript, Python, and Rust.
              </p>
              <p className="mt-3 text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
                {PROFILE.availability}
              </p>
            </div>

            <div>
              <h3 className="font-display font-bold text-xl sm:text-2xl uppercase tracking-tight text-[var(--accent)] mb-4">
                EDUCATION
              </h3>
              <div className="space-y-4 border-l-2 border-[var(--accent)] pl-4">
                {EDUCATION.map((edu) => (
                  <div key={edu.degree}>
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-semibold text-sm sm:text-base text-[var(--text)]">{edu.degree}</h4>
                      <span className="text-xs font-medium text-[var(--accent)] shrink-0">
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[var(--text-muted)]">{edu.institution}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal variant="fade-right" delay={0.16} className="lg:col-span-4 space-y-8">
            <div className="grid grid-cols-3 gap-2.5 max-w-[240px]">
              {TOOL_TILES.map((tile) => (
                <div
                  key={tile.label}
                  title={tile.label}
                  className={`aspect-square rounded-xl border-2 flex flex-col items-center justify-center gap-1 shadow-sm transition-transform hover:-translate-y-1 ${tile.bg}`}
                >
                  {tile.icon}
                  <span className="text-[11px] font-medium opacity-90">{tile.label}</span>
                </div>
              ))}
            </div>

            <div id="experience">
              <h3 className="font-display font-bold text-xl sm:text-2xl uppercase tracking-tight text-[var(--accent)] mb-4">
                EXPERIENCE
              </h3>
              <div className="space-y-4">
                {EXPERIENCES.map((exp) => (
                  <div key={exp.company} className="border-b border-[var(--border)] pb-3 last:border-b-0">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-semibold text-sm sm:text-base text-[var(--text)]">{exp.company}</h4>
                      <span className="text-xs font-medium px-2 py-0.5 rounded bg-[var(--dark-bg)] text-[var(--text-on-dark)]">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-[var(--accent)]">{exp.role}</p>
                    <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-1 leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Bottom Torn-Paper Carbon Black Ribbon Pierced by Center Jagged Portrait */}
      <div className="relative py-10">
        <div className="relative">
          <svg
            viewBox="0 0 1440 36"
            preserveAspectRatio="none"
            className="w-full h-6 sm:h-9 block text-[var(--dark-bg)] -mb-px"
            fill="currentColor"
          >
            <path d="M0,36 L0,18 L45,8 L90,22 L140,6 L195,20 L250,10 L310,24 L370,4 L430,19 L490,9 L560,25 L620,6 L685,21 L750,8 L815,24 L880,5 L945,20 L1010,9 L1075,23 L1140,7 L1205,22 L1270,10 L1335,24 L1390,8 L1440,18 L1440,36 Z" />
          </svg>

          <div className="relative bg-[var(--dark-bg)] text-[var(--text-on-dark)] py-14 sm:py-20 px-4">
            <div className="max-w-6xl mx-auto relative flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex-1 text-center md:text-left select-none -rotate-2 md:pr-4">
                <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                  <GeometricTrio color="var(--text-on-dark)" accent="var(--accent)" size={16} />
                </div>
                <div className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl xl:text-6xl tracking-tight uppercase leading-[0.95]">
                  YASH
                  <br />
                  PATADIYA
                </div>
              </div>

              <div className="w-56 sm:w-64 md:w-72 lg:w-80 h-72 sm:h-80 md:h-28 shrink-0" />

              <div className="flex-1 text-center md:text-right select-none rotate-2 md:pl-4">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)] mb-2">
                  PORTFOLIO 2026
                </p>
                <div className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl tracking-tight uppercase leading-none text-[var(--text-on-dark)]">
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
            className="w-full h-6 sm:h-9 block text-[var(--dark-bg)] -mt-px rotate-180"
            fill="currentColor"
          >
            <path d="M0,36 L0,18 L45,8 L90,22 L140,6 L195,20 L250,10 L310,24 L370,4 L430,19 L490,9 L560,25 L620,6 L685,21 L750,8 L815,24 L880,5 L945,20 L1010,9 L1075,23 L1140,7 L1205,22 L1270,10 L1335,24 L1390,8 L1440,18 L1440,36 Z" />
          </svg>
        </div>

        <motion.div
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.92 }}
          whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          whileHover={prefersReduced ? undefined : { scale: 1.04, rotate: -1.5 }}
          transition={{ type: 'spring', stiffness: 220, damping: 18 }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <div className="pointer-events-auto photo-offset-hover p-2.5 bg-[var(--accent)] clip-jagged-sticker shadow-2xl shadow-black/60 rotate-1">
            <div className="bg-[var(--bg)] p-1 clip-jagged-sticker">
              <img
                src={PROFILE.photo}
                alt="Yash Patadiya, full-stack and AI engineer, founder of Mansitra"
                width={256}
                height={320}
                loading="lazy"
                className="w-52 h-64 sm:w-64 sm:h-80 object-cover object-top clip-jagged-sticker grayscale contrast-110"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
