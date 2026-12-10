import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Download, Linkedin, Mail } from 'lucide-react';
import { FAQS, PROFILE, PROJECTS, SKILL_GROUPS } from '../data/portfolio';
import { FaqSection } from '../components/FaqSection';
import { SeoHead } from '../components/SeoHead';
import { SITE_URL } from '../seo/config';
import { buildHireJsonLd } from '../seo/schemas';
import { trackEvent } from '../seo/analytics';

const SERVICES = [
  {
    title: 'MVP & Full-Stack Web Apps',
    detail:
      'End-to-end startup MVPs using React, Next.js, TypeScript, Node.js, and FastAPI with PostgreSQL or MongoDB.',
  },
  {
    title: 'AI Chatbots & LLM Integrations',
    detail:
      'Multilingual AI assistants and RAG/API workflows powered by Google Gemini, Groq, and OpenAI with rate-limiting.',
  },
  {
    title: 'Cybersecurity Tooling & Dashboards',
    detail:
      'URL/phishing analyzers, credential vaults, JWT authentication, and real-time threat visualization dashboards.',
  },
  {
    title: 'Backend APIs & Systems Tooling',
    detail:
      'Deterministic FastAPI/Express services, Alembic database migrations, Docker setups, and Rust/Python CLI tools.',
  },
];

const PROCESS_STEPS = [
  { step: '01', title: 'Scope & Prioritize', desc: 'Align with founders on core user flows and what ships first.' },
  { step: '02', title: 'Architect & Build', desc: 'Build clean frontend, API, and database layers with strict typing.' },
  { step: '03', title: 'Test & Harden', desc: 'Verify critical paths with Playwright, Vitest, or Pytest before release.' },
  { step: '04', title: 'Deploy & Iterate', desc: 'Ship to Vercel, Railway, or Docker and push fast updates from feedback.' },
];

const FEATURED_SLUGS = ['ciphernest-v2', 'mansitra-ai', 'opsdesk'];

export function HirePage() {
  const featured = PROJECTS.filter((p) => FEATURED_SLUGS.includes(p.slug));

  return (
    <div className="min-h-screen bg-graph-light text-[var(--text)]">
      <SeoHead
        title="Hire a Full-Stack, AI & Security Developer in India | Yash Patadiya"
        description="Hire Yash Patadiya — full-stack, AI & security developer in Gujarat, India. Building MVPs, AI integrations, cybersecurity tools & APIs for startups."
        canonicalUrl={`${SITE_URL}/hire`}
        jsonLd={buildHireJsonLd()}
      />

      <header className="border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--text)] hover:text-[var(--accent)] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to portfolio
          </Link>
          <nav aria-label="Hire page navigation" className="flex items-center gap-4 text-xs font-semibold uppercase tracking-wider">
            <Link to="/about" className="text-[var(--text-muted)] hover:text-[var(--text)]">
              About
            </Link>
            <a
              href={`mailto:${PROFILE.email}?subject=${encodeURIComponent('Hiring inquiry — Yash Patadiya')}`}
              onClick={() => trackEvent('Email me', { source: 'hire_nav' })}
              className="px-3.5 py-2 rounded-md bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)] transition-colors"
            >
              Email me
            </a>
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-16">
        {/* Positioning */}
        <section className="space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            {PROFILE.byline}
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[var(--text)] leading-tight">
            Hire a Full-Stack, AI &amp; Security Developer in India
          </h1>
          <p className="text-base sm:text-lg text-[var(--text-muted)] max-w-2xl leading-relaxed">
            Full-stack, AI and security developer in Gujarat, India. I build MVPs, AI products and
            security tools for startups using Next.js, React, Node.js, FastAPI, Python, and Rust.
          </p>

          {/* TODO: Replace PROFILE.availability in src/data/portfolio.ts with your exact freelance/full-time status */}
          <p className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] text-xs font-medium text-[var(--text)]">
            <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
            {PROFILE.availability}
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <a
              href={`mailto:${PROFILE.email}?subject=${encodeURIComponent('Hiring inquiry — Yash Patadiya')}`}
              onClick={() => trackEvent('Email me', { source: 'hire_hero' })}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[var(--accent)] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[var(--accent-hover)] transition-colors"
            >
              <Mail className="w-4 h-4" />
              Email me
            </a>
            <a
              href="/Yash_Patadiya_Resume.pdf"
              download="Yash_Patadiya_Resume.pdf"
              onClick={() => trackEvent('Resume download', { source: 'hire_hero' })}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[var(--dark-bg)] text-[var(--text-on-dark)] text-xs font-semibold uppercase tracking-wider hover:bg-black transition-colors"
            >
              <Download className="w-4 h-4" />
              Download resume
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackEvent('LinkedIn click', { source: 'hire_hero' })}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text)] text-xs font-semibold uppercase tracking-wider hover:border-[var(--accent)] transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </a>
          </div>
        </section>

        {/* What I build */}
        <section>
          <h2 className="font-display font-bold text-2xl uppercase tracking-tight mb-6">
            What I build for clients
          </h2>
          <div className="grid sm:grid-cols-2 gap-5">
            {SERVICES.map((svc) => (
              <div
                key={svc.title}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6"
              >
                <h3 className="font-display font-bold text-lg text-[var(--text)] mb-2">
                  {svc.title}
                </h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">{svc.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How I work */}
        <section>
          <h2 className="font-display font-bold text-2xl uppercase tracking-tight mb-6">
            How I work
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-5"
              >
                <span className="text-xs font-bold text-[var(--accent)]">{item.step}</span>
                <h3 className="font-display font-bold text-base mt-1 mb-1.5">{item.title}</h3>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Case Studies */}
        <section>
          <h2 className="font-display font-bold text-2xl uppercase tracking-tight mb-6">
            Featured case studies
          </h2>
          <div className="grid md:grid-cols-3 gap-5">
            {featured.map((proj) => (
              <Link
                key={proj.slug}
                to={`/projects/${proj.slug}`}
                className="group rounded-xl border border-[var(--border)] bg-[var(--dark-bg)] text-[var(--text-on-dark)] p-6 hover:border-[var(--accent)] transition-colors flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
                    {proj.category}
                  </span>
                  <h3 className="font-display font-bold text-xl mt-2 group-hover:underline">
                    {proj.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-muted-on-dark)] mt-2 leading-relaxed">
                    {proj.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-white group-hover:text-[var(--accent)]">
                  Read case study <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Tech Stack */}
        <section>
          <h2 className="font-display font-bold text-2xl uppercase tracking-tight mb-6">
            Tech stack
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.title}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-5"
              >
                <h3 className="font-display font-bold text-sm uppercase tracking-wider text-[var(--accent)] mb-3">
                  {group.title}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 rounded-xs text-xs bg-[var(--dark-bg)] text-[var(--text-on-dark)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <FaqSection items={FAQS.filter((f) => f.pages.includes('hire'))} title="Hiring FAQ" />
      </main>

      <footer className="border-t border-[var(--border)] py-8 text-center text-xs text-[var(--text-muted)]">
        <div className="max-w-5xl mx-auto px-5 flex flex-wrap items-center justify-center gap-6">
          <Link to="/" className="hover:text-[var(--accent)]">Home</Link>
          <Link to="/about" className="hover:text-[var(--accent)]">About Yash Patadiya</Link>
          <span>© {new Date().getFullYear()} {PROFILE.name}</span>
        </div>
      </footer>
    </div>
  );
}
