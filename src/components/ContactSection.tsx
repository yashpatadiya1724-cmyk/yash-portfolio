import { ArrowUp, ArrowUpRight, Download, Github, Globe, Linkedin, Mail, Phone, Youtube } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { GeometricTrio } from './DesignMotifs';
import { Reveal, SplitHeading } from './Reveal';

export function ContactSection() {
  return (
    <footer id="contact" className="py-24 bg-graph-light text-[var(--text)] border-t border-[var(--border)]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center">
        <div className="flex flex-col items-center">
          <GeometricTrio color="var(--text)" accent="var(--accent)" size={20} />

          <h2 className="mt-6 font-display font-extrabold text-5xl sm:text-7xl md:text-8xl uppercase tracking-tight text-[var(--text)] flex items-baseline justify-center">
            <SplitHeading text="THANK YOU" as="span" className="inline-block" />
            <span className="text-[var(--accent)]">.</span>
          </h2>
          <Reveal variant="fade-up" delay={0.08} className="w-full flex flex-col items-center">
            <p className="mt-4 text-sm sm:text-base text-[var(--text-muted)] max-w-md">
              Available for full-stack engineering, AI systems, and startup MVP collaborations.
            </p>

          <div className="mt-12 w-full grid sm:grid-cols-3 gap-4 border-y border-[var(--border)] py-6">
            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
              className="arrow-slide-group inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-medium text-[var(--text)] px-3 py-2.5 rounded-lg border border-transparent hover:border-[var(--accent)] hover:bg-[var(--surface-elevated)] hover:text-[var(--accent)] transition-all"
            >
              <Phone className="w-4 h-4 text-[var(--accent)]" />
              {PROFILE.phone}
              <ArrowUpRight className="w-3.5 h-3.5 arrow-slide-icon opacity-60" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="arrow-slide-group inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-medium text-[var(--text)] px-3 py-2.5 rounded-lg border border-transparent hover:border-[var(--accent)] hover:bg-[var(--surface-elevated)] hover:text-[var(--accent)] transition-all truncate"
            >
              <Mail className="w-4 h-4 text-[var(--accent)] shrink-0" />
              <span className="truncate">{PROFILE.email}</span>
              <ArrowUpRight className="w-3.5 h-3.5 arrow-slide-icon opacity-60 shrink-0" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="arrow-slide-group inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-medium text-[var(--text)] px-3 py-2.5 rounded-lg border border-transparent hover:border-[var(--accent)] hover:bg-[var(--surface-elevated)] hover:text-[var(--accent)] transition-all"
            >
              <Linkedin className="w-4 h-4 text-[var(--accent)]" />
              yash-patadiya
              <ArrowUpRight className="w-3.5 h-3.5 arrow-slide-icon opacity-60" />
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs font-medium uppercase tracking-widest text-[var(--text-muted)]">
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
            <a
              href="/Yash_Patadiya_Resume.pdf"
              download="Yash_Patadiya_Resume.pdf"
              className="arrow-slide-group inline-flex items-center gap-1.5 text-[var(--accent)] hover:underline font-semibold transition-colors"
            >
              <Download className="w-4 h-4" />
              Resume PDF
            </a>
            <a
              href="#top"
              className="inline-flex items-center gap-1 text-[var(--text)] hover:text-[var(--accent)] font-semibold transition-colors"
            >
              Top
              <ArrowUp className="w-3.5 h-3.5" />
            </a>
            <span>© {new Date().getFullYear()} {PROFILE.name}</span>
          </div>
          </Reveal>
        </div>
      </div>
    </footer>
  );
}
