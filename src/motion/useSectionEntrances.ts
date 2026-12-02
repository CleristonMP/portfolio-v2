import { useEffect, useRef } from 'react';
import { animateSafely, motion } from './motion';

export function useSectionEntrances() {
  const mainRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const main = mainRef.current;
    if (!main || typeof IntersectionObserver !== 'function') return;
    const pending = new Map<HTMLElement, number>();
    const animations = new Map<HTMLElement, Animation>();
    const cardPositions = new Map<HTMLElement, number>();
    let observer: IntersectionObserver | undefined;

    function consume(element: HTMLElement) {
      pending.delete(element);
      observer?.unobserve(element);
    }

    function skipFocused(event: FocusEvent) {
      const focused = event.target;
      if (!(focused instanceof HTMLElement) || focused === main) return;
      for (const element of pending.keys()) {
        if (element.contains(focused)) consume(element);
      }
      for (const [element, animation] of animations) {
        if (element.contains(focused)) animation.cancel();
      }
    }

    try {
      observer = new IntersectionObserver(
        (entries) => {
          const anchor = document.querySelector(':target');
          for (const entry of entries) {
            const element = entry.target;
            if (!(element instanceof HTMLElement) || !entry.isIntersecting)
              continue;
            const delay = pending.get(element);
            if (delay === undefined) continue;
            consume(element);
            if (
              element.contains(document.activeElement) ||
              (anchor && element.contains(anchor))
            )
              continue;
            const animation = animateSafely(
              element,
              [
                { opacity: 0.78, translate: `0 ${motion.revealDistance}px` },
                { opacity: 1, translate: '0 0' },
              ],
              motion.section,
              delay,
            );
            if (animation) {
              animations.set(element, animation);
              void animation.finished.then(
                () => animations.delete(element),
                () => animations.delete(element),
              );
            }
          }
        },
        { rootMargin: '0px 0px -24px 0px', threshold: 0 },
      );
      for (const element of main.querySelectorAll<HTMLElement>(
        '[data-reveal]',
      )) {
        let delay = element.dataset.reveal === 'lead' ? motion.leadDelay : 0;
        const group = element.parentElement;
        if (element.dataset.reveal === 'card' && group) {
          const position = cardPositions.get(group) ?? 0;
          delay = Math.min(
            position * motion.cardStagger,
            motion.cardDelayLimit,
          );
          cardPositions.set(group, position + 1);
        }
        pending.set(element, delay);
        observer.observe(element);
      }
      main.addEventListener('focusin', skipFocused);
    } catch {
      observer?.disconnect();
      pending.clear();
      animations.forEach((animation) => animation.cancel());
    }
    return () => {
      observer?.disconnect();
      pending.clear();
      main.removeEventListener('focusin', skipFocused);
      animations.forEach((animation) => animation.cancel());
    };
  }, []);
  return mainRef;
}
