import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, Download, Github, Globe, Linkedin, Mail, Youtube } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { trackEvent } from '../seo/analytics';
import { GeometricTrio } from './DesignMotifs';
import { Reveal, SplitHeading } from './Reveal';

export function ContactSection() {
  return (
    <footer id="contact" className="py-24 bg-graph-light text-[var(--text)] border-t border-[var(--border)]">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
        <div className="flex flex-col items-center">
          <GeometricTrio color="var(--text)" accent="var(--accent)" size={20} />

          <h2 className="mt-6 font-display font-extrabold text-4xl sm:text-6xl md:text-7xl uppercase tracking-tight leading-[1.02] text-[var(--text)]">
            <SplitHeading text="HAVE SOMETHING" as="span" className="block" />
            <span className="inline-flex items-baseline justify-center">
              <SplitHeading text="TO BUILD" as="span" className="inline-block" />
              <span className="text-[var(--accent)]">?</span>
            </span>
          </h2>

          <Reveal variant="fade-up" delay={0.08} className="w-full flex flex-col items-center">
            <p className="mt-5 text-sm sm:text-base text-[var(--text-muted)] max-w-md leading-relaxed">
              Open to full-stack engineering, AI systems, and startup MVP collaborations.
            </p>

            {/* Primary Email CTA */}
            <a
              href={`mailto:${PROFILE.email}`}
              onClick={() => trackEvent('Email me', { location: 'footer' })}
              data-magnetic
              className="btn-shine mt-8 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-semibold text-sm shadow-lg shadow-black/15 transition-colors"
            >
              <Mail className="w-4 h-4 shrink-0" />
              <span>{PROFILE.email}</span>
            </a>

            {/* Divider & Social Links */}
            <div className="mt-12 w-full border-t border-[var(--border)] pt-8 space-y-5">
              <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs font-medium uppercase tracking-widest text-[var(--text-muted)]">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackEvent('LinkedIn click', { location: 'footer' })}
                  className="arrow-slide-group inline-flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  LinkedIn
                  <ArrowUpRight className="w-3 h-3 arrow-slide-icon opacity-60" />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="arrow-slide-group inline-flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors"
                >
                  <Github className="w-4 h-4" />
                  GitHub
                  <ArrowUpRight className="w-3 h-3 arrow-slide-icon opacity-60" />
                </a>
                <a
                  href={PROFILE.website}
                  target="_blank"
                  rel="noreferrer"
                  className="arrow-slide-group inline-flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors"
                >
                  <Globe className="w-4 h-4" />
                  Mansitra.in
                  <ArrowUpRight className="w-3 h-3 arrow-slide-icon opacity-60" />
                </a>
                <a
                  href={PROFILE.youtube}
                  target="_blank"
                  rel="noreferrer"
                  className="arrow-slide-group inline-flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors"
                >
                  <Youtube className="w-4 h-4" />
                  YouTube
                  <ArrowUpRight className="w-3 h-3 arrow-slide-icon opacity-60" />
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium uppercase tracking-widest">
                <a
                  href="/Yash_Patadiya_Resume.pdf"
                  download="Yash_Patadiya_Resume.pdf"
                  onClick={() => trackEvent('Resume download', { location: 'footer' })}
                  className="inline-flex items-center gap-1.5 text-[var(--accent)] hover:underline font-semibold transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Resume PDF
                </a>
                <Link
                  to="/hire"
                  onClick={() => trackEvent('Hire me', { location: 'footer' })}
                  className="text-[var(--text)] hover:text-[var(--accent)] font-semibold transition-colors"
                >
                  Hire Yash Patadiya
                </Link>
                <Link
                  to="/about"
                  className="text-[var(--text)] hover:text-[var(--accent)] font-semibold transition-colors"
                >
                  About Yash Patadiya
                </Link>
                <Link
                  to="/projects/ciphernest-v2"
                  className="text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors"
                >
                  CipherNest v2
                </Link>
                <Link
                  to="/projects/mansitra-ai"
                  className="text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors"
                >
                  Mansitra AI
                </Link>
                <a
                  href="#top"
                  className="inline-flex items-center gap-1 text-[var(--text)] hover:text-[var(--accent)] font-semibold transition-colors"
                >
                  Top
                  <ArrowUp className="w-3.5 h-3.5" />
                </a>
              </div>

              <p className="text-xs font-medium uppercase tracking-widest text-[var(--text-muted)] pt-1">
                © {new Date().getFullYear()} {PROFILE.name}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </footer>
  );
}
