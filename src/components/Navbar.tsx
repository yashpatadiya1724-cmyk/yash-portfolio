import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { trackEvent } from '../seo/analytics';

const NAV_LINKS = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'lab', label: 'Lab', href: '#lab' },
  { id: 'projects', label: 'Work', href: '#projects' },
  { id: 'skills', label: 'Stack', href: '#skills' },
  { id: 'certificates', label: 'Credentials', href: '#certificates' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    const observed = new Set<Element>();
    let mutationObserver: MutationObserver | null = null;

    const observeSections = () => {
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && !observed.has(el)) {
          observer.observe(el);
          observed.add(el);
        }
      }
      if (observed.size === NAV_LINKS.length && mutationObserver) {
        mutationObserver.disconnect();
        mutationObserver = null;
      }
    };

    observeSections();

    if (observed.size < NAV_LINKS.length) {
      mutationObserver = new MutationObserver(observeSections);
      mutationObserver.observe(document.body, { childList: true, subtree: true });
    }

    return () => {
      observer.disconnect();
      mutationObserver?.disconnect();
    };
  }, []);

  return (
    <>
      {/* Top 3px Scroll-Progress Bar above Navbar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: prefersReduced ? scrollYProgress : scaleX }}
        className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-[var(--accent)] origin-left pointer-events-none"
      />

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[var(--dark-bg)]/95 backdrop-blur-md border-b border-[var(--border-dark)] text-[var(--text-on-dark)]'
            : 'bg-[var(--bg)]/90 backdrop-blur-sm border-b border-[var(--border)] text-[var(--text)]'
        }`}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-15 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2.5 group">
            <img
              src="/mascot-logo.webp"
              alt="Yash Patadiya, full-stack and AI engineer, founder of Mansitra"
              width={32}
              height={32}
              className="w-8 h-8 rounded-md object-cover border border-[var(--border)] grayscale contrast-125"
            />
            <span className="font-display font-extrabold tracking-tight text-sm sm:text-base uppercase">
              YASH<span className="text-[var(--accent)]">.26</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative nav-underline-hover px-3 py-1.5 text-xs font-medium uppercase tracking-wider rounded-md transition-colors ${
                    scrolled
                      ? isActive
                        ? 'text-white'
                        : 'text-[var(--text-muted-on-dark)] hover:text-white'
                      : isActive
                        ? 'text-[var(--text)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute left-3 right-3 bottom-[0.2rem] h-[2px] bg-[var(--accent)]"
                    />
                  )}
                </a>
              );
            })}
            <Link
              to="/about"
              className={`relative nav-underline-hover px-3 py-1.5 text-xs font-medium uppercase tracking-wider rounded-md transition-colors ${
                scrolled
                  ? 'text-[var(--text-muted-on-dark)] hover:text-white'
                  : 'text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              Bio
            </Link>
            <Link
              to="/hire"
              data-magnetic
              onClick={() => trackEvent('Hire me', { source: 'navbar' })}
              className="btn-shine ml-2 px-4 py-2 text-xs uppercase tracking-wider font-semibold rounded-md bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] transition-colors"
            >
              Hire me
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation"
            className="md:hidden p-2 rounded-md"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-[var(--dark-bg)] text-[var(--text-on-dark)] border-b border-[var(--border-dark)] px-5 py-4 space-y-1"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2 rounded-md text-xs font-medium uppercase tracking-wider transition-colors ${
                  activeId === item.id
                    ? 'bg-white/10 text-white border-l-2 border-[var(--accent)]'
                    : 'text-[var(--text-muted-on-dark)] hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
            <Link
              to="/about"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 rounded-md text-xs font-medium uppercase tracking-wider text-[var(--text-muted-on-dark)] hover:bg-white/10 hover:text-white"
            >
              Bio
            </Link>
            <Link
              to="/hire"
              onClick={() => {
                setMobileOpen(false);
                trackEvent('Hire me', { source: 'mobile_navbar' });
              }}
              className="block px-3 py-2 rounded-md text-xs uppercase tracking-wider bg-[var(--accent)] text-white font-semibold text-center mt-2"
            >
              Hire me
            </Link>
          </motion.div>
        )}
      </header>
    </>
  );
}
