import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PERSON_NAME, SITE_URL } from '../seo/config';

export function NotFoundPage() {
  return (
    <main className="min-h-screen bg-graph-light text-[var(--text)] flex items-center justify-center px-5">
      <SeoHead
        title={`Page Not Found | ${PERSON_NAME}`}
        description="The requested page could not be found on Yash Patadiya's portfolio."
        canonicalUrl={`${SITE_URL}/404`}
        noindex
      />
      <div className="max-w-md w-full rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-8 text-center shadow-lg">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)] mb-2">
          404
        </p>
        <h1 className="font-display font-extrabold text-3xl uppercase tracking-tight mb-3">
          Page Not Found
        </h1>
        <p className="text-sm text-[var(--text-muted)] mb-6">
          This URL does not match any project or page on {PERSON_NAME}&apos;s portfolio.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[var(--accent)] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[var(--accent-hover)] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to portfolio
        </Link>
      </div>
    </main>
  );
}
