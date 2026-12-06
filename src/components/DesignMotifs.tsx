import { useEffect, useRef, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useVelocity } from 'framer-motion';

export function GeometricTrio({
  color = 'var(--text)',
  accent = 'var(--accent)',
  size = 18,
}: {
  color?: string;
  accent?: string;
  size?: number;
}) {
  return (
    <div className="inline-flex items-center gap-3" aria-hidden="true">
      <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
        <path d="M12 0L14.6 7.4L22 4.8L17.2 10.9L24 12L17.2 13.1L22 19.2L14.6 16.6L12 24L9.4 16.6L2 19.2L6.8 13.1L0 12L6.8 10.9L2 4.8L9.4 7.4L12 0Z" />
      </svg>
      <svg width={size} height={size} viewBox="0 0 24 24" fill={accent}>
        <path d="M12 0C12.8 7.6 16.4 11.2 24 12C16.4 12.8 12.8 16.4 12 24C11.2 16.4 7.6 12.8 0 12C7.6 11.2 11.2 7.6 12 0Z" />
      </svg>
      <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
        <circle cx="12" cy="6.5" r="4.5" />
        <circle cx="12" cy="17.5" r="4.5" />
        <circle cx="6.5" cy="12" r="4.5" />
        <circle cx="17.5" cy="12" r="4.5" />
      </svg>
    </div>
  );
}

export function SelectionBox({
  children,
  className = '',
  padding = 'px-4 py-1',
  variant = 'dark',
}: {
  children: ReactNode;
  className?: string;
  padding?: string;
  variant?: 'dark' | 'light';
}) {
  const prefersReduced = useReducedMotion();
  const borderClass = 'border-[var(--accent)]';
  const handleClass =
    variant === 'light'
      ? 'bg-[var(--dark-bg)] border-[var(--accent)]'
      : 'bg-[var(--surface-elevated)] border-[var(--accent)]';

  return (
    <motion.span
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0.85, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35 }}
      className={`relative inline-flex items-center justify-center border-[1.5px] ${borderClass} ${padding} ${className}`}
    >
      <span className={`absolute -top-1 -left-1 w-2 h-2 border ${handleClass}`} />
      <span className={`absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 border ${handleClass}`} />
      <span className={`absolute -top-1 -right-1 w-2 h-2 border ${handleClass}`} />
      <span className={`absolute top-1/2 -left-1 -translate-y-1/2 w-2 h-2 border ${handleClass}`} />
      <span className={`absolute top-1/2 -right-1 -translate-y-1/2 w-2 h-2 border ${handleClass}`} />
      <span className={`absolute -bottom-1 -left-1 w-2 h-2 border ${handleClass}`} />
      <span className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 border ${handleClass}`} />
      <span className={`absolute -bottom-1 -right-1 w-2 h-2 border ${handleClass}`} />
      {children}
    </motion.span>
  );
}

export function MarqueeStrip({ items }: { items: string[] }) {
  const repeated = [...items, ...items, ...items, ...items];
  const prefersReduced = useReducedMotion();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);

  useEffect(() => {
    if (prefersReduced) return;

    const unsubscribe = scrollVelocity.on('change', (v) => {
      const el = trackRef.current;
      if (!el) return;
      const anims = el.getAnimations();
      if (anims.length === 0) return;
      const boost = Math.min(Math.abs(v) / 800, 1.8);
      anims[0].playbackRate = 1 + boost;
    });

    return () => unsubscribe();
  }, [prefersReduced, scrollVelocity]);

  return (
    <div className="w-full overflow-hidden bg-[var(--dark-bg)] border-y border-[var(--border-dark)] py-3.5 select-none">
      <div ref={trackRef} className="animate-marquee flex items-center gap-8">
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-8 shrink-0">
            <span className="font-display font-bold text-sm sm:text-base tracking-[0.08em] uppercase text-[var(--text-on-dark)]">
              {label}
            </span>
            <GeometricTrio color="var(--text-on-dark)" accent="var(--accent)" size={14} />
          </div>
        ))}
      </div>
    </div>
  );
}
