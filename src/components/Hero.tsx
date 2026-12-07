import { useRef, useState } from 'react';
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

  // Subtle mouse parallax for hero coin
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const mascotMouseX = useSpring(mouseX, { stiffness: 180, damping: 24 });
  const mascotMouseY = useSpring(mouseY, { stiffness: 180, damping: 24 });

  // 3D Coin Flip state (front = Robot Mascot, back = B&W Yash Portrait)
  const [flipDeg, setFlipDeg] = useState(0);
  const coinTiltXRaw = useMotionValue(0);
  const coinTiltYRaw = useMotionValue(0);
  const coinTiltX = useSpring(coinTiltXRaw, { stiffness: 260, damping: 22 });
  const coinTiltY = useSpring(coinTiltYRaw, { stiffness: 260, damping: 22 });
  const lastSideRef = useRef<'left' | 'right' | null>(null);
  const lastFlipAtRef = useRef(0);
  const dragStartXRef = useRef<number | null>(null);

  const triggerFlip = (dir: 1 | -1 = 1) => {
    const now = Date.now();
    if (now - lastFlipAtRef.current < 320) return;
    lastFlipAtRef.current = now;
    setFlipDeg((prev) => prev + 180 * dir);
  };

  const handleCoinPointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    lastSideRef.current = relX < 0.5 ? 'left' : 'right';
  };

  const handleCoinPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;

    coinTiltXRaw.set((0.5 - relY) * 18);
    coinTiltYRaw.set((relX - 0.5) * 22);

    // Detect cursor sweep across center (left -> right or right -> left)
    if (lastSideRef.current === 'left' && relX > 0.62) {
      lastSideRef.current = 'right';
      triggerFlip(1);
    } else if (lastSideRef.current === 'right' && relX < 0.38) {
      lastSideRef.current = 'left';
      triggerFlip(-1);
    }
  };

  const handleCoinPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartXRef.current = e.clientX;
  };

  const handleCoinPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartXRef.current === null) return;
    const delta = e.clientX - dragStartXRef.current;
    dragStartXRef.current = null;
    if (Math.abs(delta) > 18) {
      triggerFlip(delta > 0 ? 1 : -1);
    }
  };

  const handleCoinPointerLeave = () => {
    lastSideRef.current = null;
    dragStartXRef.current = null;
    coinTiltXRaw.set(0);
    coinTiltYRaw.set(0);
  };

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

      {/* Center Mega Wordmark: PORTF [3D COIN] LIO */}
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

          {/* Interactive 3D Coin: Robot Mascot (Front) <-> B&W Yash Photo (Back) */}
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
            className="relative will-change-transform"
          >
            <div
              role="button"
              tabIndex={0}
              aria-label="Flip coin between robot mascot and Yash Patadiya portrait"
              onClick={() => triggerFlip(1)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  triggerFlip(1);
                }
              }}
              onPointerEnter={handleCoinPointerEnter}
              onPointerMove={handleCoinPointerMove}
              onPointerDown={handleCoinPointerDown}
              onPointerUp={handleCoinPointerUp}
              onPointerLeave={handleCoinPointerLeave}
              className="cursor-pointer touch-pan-y"
              style={{ perspective: 900 }}
            >
              <motion.div
                style={
                  prefersReduced
                    ? undefined
                    : {
                        rotateX: coinTiltX,
                        rotateY: coinTiltY,
                        transformStyle: 'preserve-3d',
                      }
                }
              >
                <motion.div
                  animate={
                    prefersReduced
                      ? { opacity: 1 }
                      : { rotateY: flipDeg }
                  }
                  transition={{ type: 'spring', stiffness: 210, damping: 20, mass: 0.9 }}
                  style={{ transformStyle: 'preserve-3d' }}
                  className="relative w-[74px] h-[74px] sm:w-[106px] sm:h-[106px] md:w-[122px] md:h-[122px] lg:w-[138px] lg:h-[138px]"
                >
                  {/* Front Face: Camera-Eye Robot Mascot */}
                  <div
                    style={{ backfaceVisibility: 'hidden' }}
                    className="absolute inset-0 p-[3px] rounded-full bg-gradient-to-tr from-[var(--accent)] via-[#e0282c] to-[var(--dark-bg)] shadow-xl shadow-black/20"
                  >
                    <div className="w-full h-full p-[3px] rounded-full bg-[var(--bg)]">
                      <img
                        src="/mascot-logo.png"
                        alt="Yash Patadiya Camera-Eye Mascot"
                        className="w-full h-full rounded-full object-cover grayscale contrast-125 pointer-events-none"
                      />
                    </div>
                  </div>

                  {/* Back Face: Yash Black & White Portrait (zoomed & centered on face) */}
                  <div
                    style={{
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                    }}
                    className="absolute inset-0 p-[3px] rounded-full bg-gradient-to-tr from-[var(--dark-bg)] via-[#404040] to-[var(--accent)] shadow-xl shadow-black/25"
                  >
                    <div className="w-full h-full p-[3px] rounded-full bg-[var(--bg)]">
                      <div className="w-full h-full rounded-full overflow-hidden">
                        <img
                          src="/yash-coin-photo.jpg"
                          alt="Yash Patadiya Black & White Portrait"
                          className="w-full h-full object-cover object-[52%_34%] scale-[1.85] grayscale contrast-115 pointer-events-none"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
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
