import { useEffect, useRef } from 'react';

const parallaxPreference =
  '(min-width: 769px) and (prefers-reduced-motion: no-preference)';
const maxOffset = 56;

export function useHeroParallax() {
  const ambientRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ambient = ambientRef.current;
    if (!ambient || typeof window.matchMedia !== 'function') return;
    let preference: MediaQueryList;
    try {
      preference = window.matchMedia(parallaxPreference);
    } catch {
      return;
    }
    if (typeof preference.addEventListener !== 'function') return;

    let frame: number | undefined;
    let offset = 0;
    const scrollOffset = () =>
      Math.min(maxOffset, Math.max(0, window.scrollY * 0.16));

    function schedule() {
      if (frame !== undefined || scrollOffset() === offset) return;
      frame = window.requestAnimationFrame(() => {
        frame = undefined;
        offset = scrollOffset();
        ambient?.style.setProperty('--hero-parallax-offset', `${offset}px`);
      });
    }

    function stop() {
      window.removeEventListener('scroll', schedule);
      if (frame !== undefined) window.cancelAnimationFrame(frame);
      frame = undefined;
      offset = 0;
      ambient?.style.removeProperty('--hero-parallax-offset');
    }

    function syncPreference() {
      if (preference.matches) {
        window.addEventListener('scroll', schedule, { passive: true });
        schedule();
      } else {
        stop();
      }
    }

    preference.addEventListener('change', syncPreference);
    syncPreference();
    return () => {
      preference.removeEventListener('change', syncPreference);
      stop();
    };
  }, []);

  return ambientRef;
}
