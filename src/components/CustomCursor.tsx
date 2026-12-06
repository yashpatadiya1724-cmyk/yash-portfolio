import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);

  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);
  const ringX = useSpring(dotX, { stiffness: 320, damping: 28, mass: 0.45 });
  const ringY = useSpring(dotY, { stiffness: 320, damping: 28, mass: 0.45 });
  const ringScale = useSpring(1, { stiffness: 380, damping: 26 });
  const opacity = useMotionValue(0);

  const ringRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const activeMagneticRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const hoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateEnabled = () => {
      const ok = hoverQuery.matches && !motionQuery.matches;
      setEnabled(ok);
      document.documentElement.classList.toggle('custom-cursor-active', ok);
    };

    updateEnabled();
    hoverQuery.addEventListener('change', updateEnabled);
    motionQuery.addEventListener('change', updateEnabled);

    return () => {
      hoverQuery.removeEventListener('change', updateEnabled);
      motionQuery.removeEventListener('change', updateEnabled);
      document.documentElement.classList.remove('custom-cursor-active');
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const resetRingStyle = () => {
      const ring = ringRef.current;
      const label = labelRef.current;
      if (!ring || !label) return;
      ring.style.width = '34px';
      ring.style.height = '34px';
      ring.style.borderRadius = '9999px';
      ring.style.backgroundColor = 'transparent';
      ring.style.borderWidth = '1.5px';
      ring.style.mixBlendMode = 'difference';
      label.textContent = '';
      label.style.opacity = '0';
      ringScale.set(1);
    };

    const applyTargetState = (target: EventTarget | null) => {
      const ring = ringRef.current;
      const label = labelRef.current;
      if (!ring || !label || !(target instanceof Element)) {
        resetRingStyle();
        return;
      }

      const inputEl = target.closest('input, textarea, [contenteditable="true"]');
      if (inputEl) {
        ring.style.width = '3px';
        ring.style.height = '24px';
        ring.style.borderRadius = '2px';
        ring.style.backgroundColor = 'var(--accent)';
        ring.style.borderWidth = '0px';
        label.textContent = '';
        label.style.opacity = '0';
        ringScale.set(1);
        return;
      }

      const cursorLabeled = target.closest<HTMLElement>('[data-cursor]');
      if (cursorLabeled) {
        const text = cursorLabeled.dataset.cursor ?? '';
        ring.style.width = '68px';
        ring.style.height = '68px';
        ring.style.borderRadius = '9999px';
        ring.style.backgroundColor = 'rgba(187, 8, 11, 0.94)';
        ring.style.borderWidth = '1.5px';
        ring.style.mixBlendMode = 'normal';
        label.textContent = text;
        label.style.opacity = text ? '1' : '0';
        ringScale.set(1);
        return;
      }

      const interactive = target.closest('a, button, [role="button"]');
      if (interactive) {
        ring.style.width = '48px';
        ring.style.height = '48px';
        ring.style.borderRadius = '9999px';
        ring.style.backgroundColor = 'rgba(187, 8, 11, 0.16)';
        ring.style.borderWidth = '1.5px';
        label.textContent = '';
        label.style.opacity = '0';
        ringScale.set(1.08);
        return;
      }

      resetRingStyle();
    };

    const clearMagnetic = () => {
      if (activeMagneticRef.current) {
        activeMagneticRef.current.style.transform = '';
        activeMagneticRef.current = null;
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      opacity.set(1);

      // Magnetic pull within ~80px of [data-magnetic] elements
      const magneticEls = document.querySelectorAll<HTMLElement>('[data-magnetic]');
      let closestEl: HTMLElement | null = null;
      let closestDist = 80;
      let dx = 0;
      let dy = 0;

      for (const el of magneticEls) {
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
        if (dist < closestDist) {
          closestDist = dist;
          closestEl = el;
          dx = (e.clientX - cx) * 0.22;
          dy = (e.clientY - cy) * 0.22;
        }
      }

      if (activeMagneticRef.current && activeMagneticRef.current !== closestEl) {
        activeMagneticRef.current.style.transform = '';
      }

      if (closestEl) {
        closestEl.style.transition = 'transform 160ms cubic-bezier(0.22, 1, 0.36, 1)';
        closestEl.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
        activeMagneticRef.current = closestEl;
      } else {
        activeMagneticRef.current = null;
      }
    };

    const onMouseOver = (e: MouseEvent) => applyTargetState(e.target);
    const onMouseDown = () => ringScale.set(0.8);
    const onMouseUp = (e: MouseEvent) => applyTargetState(e.target);
    const onMouseLeave = () => {
      opacity.set(0);
      clearMagnetic();
    };
    const onMouseEnter = () => opacity.set(1);

    document.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseover', onMouseOver, { passive: true });
    document.addEventListener('mousedown', onMouseDown, { passive: true });
    document.addEventListener('mouseup', onMouseUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', onMouseLeave);
    document.documentElement.addEventListener('mouseenter', onMouseEnter);

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('mouseup', onMouseUp);
      document.documentElement.removeEventListener('mouseleave', onMouseLeave);
      document.documentElement.removeEventListener('mouseenter', onMouseEnter);
      clearMagnetic();
    };
  }, [enabled, dotX, dotY, opacity, ringScale]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[9999]"
      style={{ mixBlendMode: 'normal' }}
    >
      {/* Lagging Spring Ring */}
      <motion.div
        ref={ringRef}
        style={{
          x: ringX,
          y: ringY,
          scale: ringScale,
          opacity,
          translateX: '-50%',
          translateY: '-50%',
          width: 34,
          height: 34,
          borderRadius: '9999px',
          borderColor: 'var(--accent)',
          borderStyle: 'solid',
          borderWidth: '1.5px',
          mixBlendMode: 'difference',
          transition:
            'width 180ms cubic-bezier(0.22,1,0.36,1), height 180ms cubic-bezier(0.22,1,0.36,1), background-color 180ms ease, border-radius 180ms ease',
        }}
        className="fixed top-0 left-0 flex items-center justify-center will-change-transform"
      >
        <span
          ref={labelRef}
          className="text-[10px] font-bold tracking-widest uppercase text-white select-none transition-opacity duration-150"
          style={{ opacity: 0 }}
        />
      </motion.div>

      {/* Instant Solid Dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          opacity,
          translateX: '-50%',
          translateY: '-50%',
          backgroundColor: 'var(--accent)',
        }}
        className="fixed top-0 left-0 w-2 h-2 rounded-full will-change-transform"
      />
    </div>
  );
}
