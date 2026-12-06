import { motion } from 'framer-motion';
import { ArrowUp, Github, Globe, Linkedin, Mail, Phone, Youtube } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { GeometricTrio } from './DesignMotifs';

export function ContactSection() {
  return (
    <footer id="contact" className="py-24 bg-graph-light text-[var(--text)] border-t border-[var(--border)]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center"
        >
          <GeometricTrio color="var(--text)" accent="var(--accent)" size={20} />

          <h2 className="mt-6 font-display font-extrabold text-5xl sm:text-7xl md:text-8xl uppercase tracking-tight text-[var(--text)]">
            THANK YOU<span className="text-[var(--accent)]">.</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[var(--text-muted)] max-w-md">
            Available for full-stack engineering, AI systems, and startup MVP collaborations.
          </p>

          <div className="mt-12 w-full grid sm:grid-cols-3 gap-4 border-y border-[var(--border)] py-6">
            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-medium text-[var(--text)] hover:text-[var(--accent)] transition-colors"
            >
              <Phone className="w-4 h-4 text-[var(--accent)]" />
              {PROFILE.phone}
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-medium text-[var(--text)] hover:text-[var(--accent)] transition-colors truncate"
            >
              <Mail className="w-4 h-4 text-[var(--accent)] shrink-0" />
              <span className="truncate">{PROFILE.email}</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-medium text-[var(--text)] hover:text-[var(--accent)] transition-colors"
            >
              <Linkedin className="w-4 h-4 text-[var(--accent)]" />
              yash-patadiya
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs font-medium uppercase tracking-widest text-[var(--text-muted)]">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors"
            >
              <Github className="w-4 h-4" />
              GitHub
            </a>
            <a
              href={PROFILE.website}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors"
            >
              <Globe className="w-4 h-4" />
              Mansitra.in
            </a>
            <a
              href={PROFILE.youtube}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors"
            >
              <Youtube className="w-4 h-4" />
              YouTube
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
        </motion.div>
      </div>
    </footer>
  );
}
