import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

export function GeometricTrio({
  color = '#111111',
  accent = '#111111',
  size = 18,
}: {
  color?: string;
  accent?: string;
  size?: number;
}) {
  return (
    <div className="inline-flex items-center gap-3" aria-hidden="true">
      {/* 8-point spiky burst */}
      <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
        <path d="M12 0L14.6 7.4L22 4.8L17.2 10.9L24 12L17.2 13.1L22 19.2L14.6 16.6L12 24L9.4 16.6L2 19.2L6.8 13.1L0 12L6.8 10.9L2 4.8L9.4 7.4L12 0Z" />
      </svg>
      {/* 4-point concave star */}
      <svg width={size} height={size} viewBox="0 0 24 24" fill={accent}>
        <path d="M12 0C12.8 7.6 16.4 11.2 24 12C16.4 12.8 12.8 16.4 12 24C11.2 16.4 7.6 12.8 0 12C7.6 11.2 11.2 7.6 12 0Z" />
      </svg>
      {/* 4-leaf rounded clover */}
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
  const borderClass = variant === 'light' ? 'border-white' : 'border-[#111111]';
  const handleClass =
    variant === 'light'
      ? 'bg-[#0C0C0C] border-white'
      : 'bg-white border-[#111111]';

  return (
    <motion.span
      initial={{ opacity: 0.85, scale: 0.96 }}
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
  return (
    <div className="w-full overflow-hidden bg-[#0D0D0D] border-y border-white/15 py-3.5 select-none">
      <div className="animate-marquee flex items-center gap-8">
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-8 shrink-0">
            <span className="font-display font-extrabold text-sm sm:text-base tracking-[0.12em] uppercase text-white">
              {label}
            </span>
            <GeometricTrio color="#FFFFFF" accent="#A3A3A3" size={14} />
          </div>
        ))}
      </div>
    </div>
  );
}
