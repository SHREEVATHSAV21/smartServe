import React, { useEffect, useRef } from 'react';
import { computeScrollProgress } from '../utils/scroll';

/**
 * Fixed 3px scroll progress indicator at the very top edge of the viewport.
 * Updates directly through a DOM ref inside requestAnimationFrame to avoid
 * React re-renders during continuous scrolling.
 */
export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId: number | null = null;

    const updateProgress = () => {
      rafId = null;
      const doc = document.documentElement;
      const scrollY = window.scrollY || doc.scrollTop || 0;
      const scrollHeight = Math.max(doc.scrollHeight, document.body.scrollHeight);
      const innerHeight = window.innerHeight || doc.clientHeight || 0;
      const percent = computeScrollProgress(scrollY, scrollHeight, innerHeight);

      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${percent / 100})`;
      }
      if (trackRef.current) {
        const rounded = Math.round(percent);
        trackRef.current.setAttribute('aria-valuenow', String(rounded));
        trackRef.current.setAttribute('data-progress', String(rounded));
      }
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(scheduleUpdate)
        : null;
    if (resizeObserver) {
      resizeObserver.observe(document.body);
    }

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      resizeObserver?.disconnect();
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div
      ref={trackRef}
      role="progressbar"
      aria-label="Page scroll progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
      data-progress="0"
      data-testid="scroll-progress-bar"
      className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-transparent pointer-events-none"
    >
      <div
        ref={barRef}
        style={{ transform: 'scaleX(0)' }}
        className="h-full w-full origin-left rounded-r-full bg-gradient-to-r from-[#2E8B57] to-[#12372A] will-change-transform"
      />
    </div>
  );
}
