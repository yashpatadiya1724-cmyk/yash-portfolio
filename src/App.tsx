import { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SeoHead } from './components/SeoHead';
import { TESTIMONIALS } from './data/portfolio';
import { HOME_DESCRIPTION, HOME_TITLE, SITE_URL } from './seo/config';
import { buildHomeJsonLd } from './seo/schemas';

const AboutSection = lazy(() =>
  import('./components/AboutSection').then((m) => ({ default: m.AboutSection }))
);
const BuilderLabSection = lazy(() =>
  import('./components/BuilderLabSection').then((m) => ({ default: m.BuilderLabSection }))
);
const ProjectsSection = lazy(() =>
  import('./components/ProjectsSection').then((m) => ({ default: m.ProjectsSection }))
);
const SkillsSection = lazy(() =>
  import('./components/SkillsSection').then((m) => ({ default: m.SkillsSection }))
);
const CertificatesSection = lazy(() =>
  import('./components/CertificatesSection').then((m) => ({ default: m.CertificatesSection }))
);
const ContactSection = lazy(() =>
  import('./components/ContactSection').then((m) => ({ default: m.ContactSection }))
);
const BackToTop = lazy(() =>
  import('./components/BackToTop').then((m) => ({ default: m.BackToTop }))
);
const CustomCursor = lazy(() =>
  import('./components/CustomCursor').then((m) => ({ default: m.CustomCursor }))
);
const Analytics = lazy(() =>
  import('@vercel/analytics/react').then((m) => ({ default: m.Analytics }))
);

const ProjectPage = lazy(() =>
  import('./pages/ProjectPage').then((m) => ({ default: m.ProjectPage }))
);
const HirePage = lazy(() =>
  import('./pages/HirePage').then((m) => ({ default: m.HirePage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function useIdleReady(timeoutMs = 1500) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(() => setReady(true), { timeout: timeoutMs });
      return () => window.cancelIdleCallback(id);
    }
    const timer = globalThis.setTimeout(() => setReady(true), timeoutMs);
    return () => globalThis.clearTimeout(timer);
  }, [timeoutMs]);

  return ready;
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }

    const id = hash.slice(1);
    const tryScroll = () => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView();
        return true;
      }
      return false;
    };

    if (tryScroll()) return;

    const observer = new MutationObserver(() => {
      if (tryScroll()) {
        observer.disconnect();
        globalThis.clearTimeout(timeoutId);
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });

    const timeoutId = globalThis.setTimeout(() => {
      observer.disconnect();
    }, 2000);

    return () => {
      observer.disconnect();
      globalThis.clearTimeout(timeoutId);
    };
  }, [pathname, hash]);

  return null;
}

function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <SeoHead
        title={HOME_TITLE}
        description={HOME_DESCRIPTION}
        canonicalUrl={`${SITE_URL}/`}
        ogType="website"
        jsonLd={buildHomeJsonLd()}
      />
      <Navbar />
      <main>
        <Hero />
        <Suspense fallback={null}>
          <AboutSection />
          <BuilderLabSection />
          <ProjectsSection />
          <SkillsSection />
          <CertificatesSection />
        </Suspense>
        {TESTIMONIALS.length > 0 && (
          <section
            aria-label="Client testimonials"
            className="py-16 bg-graph-light text-[var(--text)] border-t border-[var(--border)]"
          >
            <div className="max-w-6xl mx-auto px-5 sm:px-8">
              <h2 className="font-display font-bold text-2xl sm:text-3xl uppercase tracking-tight mb-8">
                Testimonials
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {TESTIMONIALS.map((item) => (
                  <blockquote
                    key={item.author}
                    className="rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6"
                  >
                    <p className="text-sm text-[var(--text)] leading-relaxed">&ldquo;{item.quote}&rdquo;</p>
                    <footer className="mt-4 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      {item.author} — {item.role}
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Suspense fallback={null}>
        <ContactSection />
        <BackToTop />
      </Suspense>
    </div>
  );
}

export function App() {
  const idleReady = useIdleReady(1500);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects/:slug" element={<ProjectPage />} />
          <Route path="/hire" element={<HirePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
      {idleReady && (
        <Suspense fallback={null}>
          <CustomCursor />
          <Analytics />
        </Suspense>
      )}
    </BrowserRouter>
  );
}

export default App;
