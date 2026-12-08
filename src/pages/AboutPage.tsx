import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, ExternalLink, Github, Globe, Linkedin, Youtube } from 'lucide-react';
import { EDUCATION, EXPERIENCES, PROFILE, PROJECTS } from '../data/portfolio';
import { SeoHead } from '../components/SeoHead';
import { SITE_URL } from '../seo/config';
import { buildAboutJsonLd } from '../seo/schemas';
import { trackEvent } from '../seo/analytics';

export function AboutPage() {
  return (
    <div className="min-h-screen bg-graph-light text-[var(--text)]">
      <SeoHead
        title="About | Yash Patadiya"
        description="Yash Patadiya is a full-stack and AI engineer from Gandhinagar, Gujarat, India, founder of Mansitra and web developer at Udaan Works."
        canonicalUrl={`${SITE_URL}/about`}
        jsonLd={buildAboutJsonLd()}
      />

      <header className="border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--text)] hover:text-[var(--accent)] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to portfolio
          </Link>
          <Link
            to="/hire"
            onClick={() => trackEvent('Hire me', { source: 'about_nav' })}
            className="px-3.5 py-2 rounded-md bg-[var(--accent)] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[var(--accent-hover)] transition-colors"
          >
            Hire me
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-12">
        <section className="flex flex-col sm:flex-row items-start gap-8">
          <img
            src={PROFILE.photo}
            alt="Yash Patadiya, full-stack and AI engineer, founder of Mansitra"
            width={160}
            height={200}
            className="w-36 h-44 rounded-xl object-cover object-top border-2 border-[var(--accent)] grayscale contrast-110 shrink-0"
          />
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              {PROFILE.byline}
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight">
              About Yash Patadiya
            </h1>
            <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
              {PROFILE.disambiguationBio} {PROFILE.subheadline}
            </p>
            <p className="text-xs font-medium text-[var(--text)]">
              Location: {PROFILE.location} · Languages: English, Hindi, Gujarati
            </p>
          </div>
        </section>

        {/* Experience & Education */}
        <section className="grid sm:grid-cols-2 gap-6">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6 space-y-4">
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-[var(--accent)]">
              Experience
            </h2>
            {EXPERIENCES.map((exp) => (
              <div key={exp.company} className="border-b border-[var(--border)] pb-3 last:border-b-0 last:pb-0">
                <h3 className="font-bold text-base">{exp.company} — {exp.role}</h3>
                <p className="text-xs text-[var(--text-muted)] mt-1 leading-relaxed">{exp.description}</p>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6 space-y-4">
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-[var(--accent)]">
              Education
            </h2>
            {EDUCATION.map((edu) => (
              <div key={edu.degree} className="border-b border-[var(--border)] pb-3 last:border-b-0 last:pb-0">
                <h3 className="font-bold text-base">{edu.degree}</h3>
                <p className="text-xs text-[var(--text-muted)]">{edu.institution} ({edu.period})</p>
              </div>
            ))}
          </div>
        </section>

        {/* Profiles */}
        <section className="rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6">
          <h2 className="font-display font-bold text-lg uppercase tracking-tight mb-4">
            Official Profiles
          </h2>
          <div className="flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-wider">
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[var(--dark-bg)] text-white hover:bg-[var(--accent)] transition-colors">
              <Github className="w-4 h-4" /> GitHub
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" onClick={() => trackEvent('LinkedIn click', { source: 'about_page' })} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[var(--border)] hover:border-[var(--accent)] transition-colors">
              <Linkedin className="w-4 h-4" /> LinkedIn
            </a>
            <a href={PROFILE.devto} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[var(--border)] hover:border-[var(--accent)] transition-colors">
              <ExternalLink className="w-4 h-4" /> dev.to
            </a>
            <a href={PROFILE.website} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[var(--border)] hover:border-[var(--accent)] transition-colors">
              <Globe className="w-4 h-4" /> Mansitra.in
            </a>
            <a href={PROFILE.youtube} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[var(--border)] hover:border-[var(--accent)] transition-colors">
              <Youtube className="w-4 h-4" /> YouTube
            </a>
          </div>
        </section>

        {/* All Project Pages */}
        <section>
          <h2 className="font-display font-bold text-xl uppercase tracking-tight mb-4">
            Projects by Yash Patadiya
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {PROJECTS.map((proj) => (
              <Link
                key={proj.slug}
                to={`/projects/${proj.slug}`}
                className="group rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] p-4 hover:border-[var(--accent)] transition-colors flex items-center justify-between gap-2"
              >
                <div>
                  <h3 className="font-display font-bold text-sm group-hover:text-[var(--accent)]">
                    {proj.title}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)]">{proj.tagline}</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent)] shrink-0" />
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
