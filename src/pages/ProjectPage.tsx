import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, ExternalLink, Github, Mail } from 'lucide-react';
import { PROJECTS, PROFILE } from '../data/portfolio';
import { SeoHead } from '../components/SeoHead';
import { SITE_URL } from '../seo/config';
import { buildProjectJsonLd } from '../seo/schemas';
import { trackEvent } from '../seo/analytics';
import { NotFoundPage } from './NotFoundPage';

export function ProjectPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return <NotFoundPage />;
  }

  const moreProjects = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 4);
  const canonicalUrl = `${SITE_URL}/projects/${project.slug}`;
  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(`Project inquiry: ${project.title}`)}`;

  return (
    <div className="min-h-screen bg-graph-light text-[var(--text)]">
      <SeoHead
        title={project.seoTitle}
        description={project.seoDescription}
        canonicalUrl={canonicalUrl}
        ogType="article"
        jsonLd={buildProjectJsonLd(project)}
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
          <nav aria-label="Case study navigation" className="flex items-center gap-4 text-xs font-semibold uppercase tracking-wider">
            <Link to="/about" className="text-[var(--text-muted)] hover:text-[var(--text)]">
              About
            </Link>
            <Link
              to="/hire"
              onClick={() => trackEvent('Hire me', { source: `project_${project.slug}` })}
              className="px-3.5 py-2 rounded-md bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)] transition-colors"
            >
              Hire me
            </Link>
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-12">
        {/* Hero */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wider">
            <span className="text-[var(--accent)]">{project.category}</span>
            {project.highlight && (
              <span className="px-2.5 py-0.5 rounded-xs bg-[var(--dark-bg)] text-[var(--text-on-dark)]">
                {project.highlight}
              </span>
            )}
          </div>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[var(--text)]">
            {project.title} by Yash Patadiya
          </h1>
          <p className="text-base sm:text-lg font-medium text-[var(--text-muted)]">
            {project.tagline}
          </p>
          <p className="text-sm sm:text-base text-[var(--text)] leading-relaxed max-w-2xl">
            {project.description}
          </p>
          <div className="pt-2 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-xs text-xs font-medium bg-[var(--dark-bg)] text-[var(--text-on-dark)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Case Study Sections in Order: Problem, What I built, Key features, Tech stack and why, My role, Links */}
        <div className="grid gap-6">
          <section className="rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6 sm:p-7">
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-[var(--accent)] mb-2">
              Problem
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
              {project.problem}
            </p>
          </section>

          <section className="rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6 sm:p-7">
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-[var(--accent)] mb-2">
              What I built
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
              {project.built}
            </p>
          </section>

          <section className="rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6 sm:p-7">
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-[var(--accent)] mb-3">
              Key features
            </h2>
            <ul className="space-y-2 text-sm sm:text-base text-[var(--text-muted)] list-disc pl-5">
              {project.features.map((feat) => (
                <li key={feat}>{feat}</li>
              ))}
            </ul>
          </section>

          <section className="rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6 sm:p-7">
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-[var(--accent)] mb-2">
              Tech stack and why
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
              {project.stackReason}
            </p>
          </section>

          <section className="rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6 sm:p-7">
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-[var(--accent)] mb-2">
              My role
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
              {project.role}
            </p>
            {/* TODO: Add measurable outcomes/metrics for this project when available */}
          </section>

          <section className="rounded-xl border border-[var(--border)] bg-[var(--dark-bg)] text-[var(--text-on-dark)] p-6 sm:p-7">
            <h2 className="font-display font-bold text-lg uppercase tracking-tight mb-4">
              Links
            </h2>
            <div className="flex flex-wrap gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[var(--accent)] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[var(--accent-hover)] transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  Visit Live Site
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-[var(--border-dark)] bg-[var(--dark-surface)] text-white text-xs font-semibold uppercase tracking-wider hover:border-[var(--accent)] transition-colors"
              >
                <Github className="w-4 h-4" />
                View Source on GitHub
              </a>
            </div>
          </section>
        </div>

        {/* Inquiry CTA */}
        <section className="rounded-xl border-2 border-[var(--accent)] bg-[var(--surface-elevated)] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display font-bold text-xl text-[var(--text)]">
              Need something like this?
            </h2>
            <p className="text-sm text-[var(--text-muted)] mt-1">
              {PROFILE.byline}
            </p>
          </div>
          <a
            href={mailtoHref}
            onClick={() => trackEvent('Email me', { source: `case_study_${project.slug}` })}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[var(--accent)] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[var(--accent-hover)] transition-colors shrink-0"
          >
            <Mail className="w-4 h-4" />
            Email me
          </a>
        </section>

        {/* More Projects */}
        <section className="pt-4 border-t border-[var(--border)]">
          <h2 className="font-display font-bold text-xl uppercase tracking-tight mb-5">
            More projects
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {moreProjects.map((item) => (
              <Link
                key={item.slug}
                to={`/projects/${item.slug}`}
                className="group rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-5 hover:border-[var(--accent)] transition-colors flex items-center justify-between gap-3"
              >
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
                    {item.category}
                  </p>
                  <h3 className="font-display font-bold text-base text-[var(--text)] group-hover:underline mt-0.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] mt-1">{item.tagline}</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent)] shrink-0" />
              </Link>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--border)] py-8 text-center text-xs text-[var(--text-muted)]">
        <div className="max-w-4xl mx-auto px-5 flex flex-wrap items-center justify-center gap-6">
          <Link to="/" className="hover:text-[var(--accent)]">Home</Link>
          <Link to="/about" className="hover:text-[var(--accent)]">About Yash Patadiya</Link>
          <Link to="/hire" className="hover:text-[var(--accent)]">Hire Yash Patadiya</Link>
          <span>© {new Date().getFullYear()} {PROFILE.name}</span>
        </div>
      </footer>
    </div>
  );
}
