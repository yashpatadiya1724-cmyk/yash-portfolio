import type { FaqItem } from '../data/portfolio';

interface FaqSectionProps {
  items: FaqItem[];
  title?: string;
}

/**
 * Fully visible FAQ (answers are NOT collapsed). The same questions and answers
 * are emitted as FAQPage JSON-LD, so visible text and structured data always match.
 */
export function FaqSection({ items, title = 'Frequently asked questions' }: FaqSectionProps) {
  if (items.length === 0) return null;
  return (
    <section aria-labelledby="faq-heading">
      <h2
        id="faq-heading"
        className="font-display font-bold text-xl uppercase tracking-tight mb-4"
      >
        {title}
      </h2>
      <dl className="space-y-3">
        {items.map((item) => (
          <div
            key={item.question}
            className="rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-5"
          >
            <dt className="font-display font-bold text-base">{item.question}</dt>
            <dd className="mt-2 text-sm text-[var(--text-muted)] leading-relaxed">{item.answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
