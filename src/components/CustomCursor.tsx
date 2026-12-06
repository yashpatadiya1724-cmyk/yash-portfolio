import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);

  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);
  const trailX = useSpring(dotX, { stiffness: 300, damping: 26, mass: 0.4 });
  const trailY = useSpring(dotY, { stiffness: 300, damping: 26, mass: 0.4 });
  const pointerScale = useSpring(1, { stiffness: 420, damping: 26 });
  const opacity = useMotionValue(0);

  const trailRef = useRef<HTMLDivElement | null>(null);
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

    const resetTrailStyle = () => {
      const trail = trailRef.current;
      if (!trail) return;
      trail.style.width = '8px';
      trail.style.height = '8px';
      trail.style.borderRadius = '1px';
      trail.style.backgroundColor = 'transparent';
      trail.style.borderWidth = '1.5px';
      pointerScale.set(1);
    };

    const applyTargetState = (target: EventTarget | null) => {
      const trail = trailRef.current;
      if (!trail || !(target instanceof Element)) {
        resetTrailStyle();
        return;
      }

      const inputEl = target.closest('input, textarea, [contenteditable="true"]');
      if (inputEl) {
        trail.style.width = '3px';
        trail.style.height = '20px';
        trail.style.borderRadius = '2px';
        trail.style.backgroundColor = 'var(--accent)';
        trail.style.borderWidth = '0px';
        pointerScale.set(0.85);
        return;
      }

      const interactive = target.closest('a, button, [role="button"], [data-cursor]');
      if (interactive) {
        trail.style.width = '14px';
        trail.style.height = '14px';
        trail.style.borderRadius = '2px';
        trail.style.backgroundColor = 'var(--accent)';
        trail.style.borderWidth = '1.5px';
        pointerScale.set(1.06);
        return;
      }

      resetTrailStyle();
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
    const onMouseDown = () => pointerScale.set(0.84);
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
  }, [enabled, dotX, dotY, opacity, pointerScale]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-[9999]">
      {/* Trailing Micro-Square */}
      <motion.div
        ref={trailRef}
        style={{
          x: trailX,
          y: trailY,
          scale: pointerScale,
          opacity,
          translateX: '14px',
          translateY: '16px',
          width: 8,
          height: 8,
          borderRadius: '1px',
          borderColor: 'var(--accent)',
          borderStyle: 'solid',
          borderWidth: '1.5px',
          transition:
            'width 160ms cubic-bezier(0.22,1,0.36,1), height 160ms cubic-bezier(0.22,1,0.36,1), background-color 160ms ease, border-radius 160ms ease',
        }}
        className="fixed top-0 left-0 will-change-transform"
      />

      {/* Instant Geometric Arrow Pointer */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          scale: pointerScale,
          opacity,
          translateX: '-2px',
          translateY: '-2px',
        }}
        className="fixed top-0 left-0 will-change-transform"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          style={{ filter: 'drop-shadow(0 2px 5px rgba(0,0,0,0.3))' }}
        >
          <path
            d="M4 2l16 9-7 2-3 7L4 2z"
            fill="#191919"
            stroke="#bb080b"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>
    </div>
  );
}
