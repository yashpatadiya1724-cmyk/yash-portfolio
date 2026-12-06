import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Lab', href: '#lab' },
  { label: 'Work', href: '#projects' },
  { label: 'Stack', href: '#skills' },
  { label: 'Credentials', href: '#certificates' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0C0C0C]/92 backdrop-blur-md border-b border-white/15 text-white'
          : 'bg-[#ECECEC]/85 backdrop-blur-sm border-b border-black/10 text-[#111111]'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-15 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 group">
          <img
            src="/mascot-logo.png"
            alt="Yash Mascot Logo"
            className="w-8 h-8 rounded-md object-cover border border-black/30 grayscale contrast-125"
          />
          <span className="font-display font-extrabold tracking-tight text-sm sm:text-base uppercase">
            YASH<span className={scrolled ? 'text-neutral-400' : 'text-neutral-500'}>.26</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`px-3 py-1.5 text-xs font-mono uppercase tracking-wider rounded-md transition-colors ${
                scrolled
                  ? 'text-neutral-300 hover:text-white hover:bg-white/10'
                  : 'text-neutral-700 hover:text-black hover:bg-black/5'
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className={`ml-2 px-4 py-2 text-xs font-mono uppercase tracking-wider font-semibold rounded-md transition-colors ${
              scrolled
                ? 'bg-white text-[#111111] hover:bg-neutral-200'
                : 'bg-[#111111] text-white hover:bg-neutral-800'
            }`}
          >
            Contact
          </a>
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
          className="md:hidden bg-[#0C0C0C] text-white border-b border-white/15 px-5 py-4 space-y-1"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 rounded-md text-xs font-mono uppercase tracking-wider text-neutral-200 hover:bg-white/10"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2 rounded-md text-xs font-mono uppercase tracking-wider bg-white text-[#111111] font-semibold text-center mt-2"
          >
            Contact
          </a>
        </motion.div>
      )}
    </header>
  );
}
