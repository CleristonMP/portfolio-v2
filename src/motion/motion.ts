export const motion = {
  section: 400,
  revealDistance: 16,
  leadDelay: 65,
  cardStagger: 75,
  cardDelayLimit: 150,
  open: 180,
  close: 140,
  media: 160,
  easing: 'cubic-bezier(0.2, 0, 0, 1)',
} as const;

export function reducedMotionPreference(): MediaQueryList | undefined {
  try {
    return window.matchMedia?.('(prefers-reduced-motion: reduce)');
  } catch {
    return undefined;
  }
}

export function animateSafely(
  element: HTMLElement,
  frames: Keyframe[],
  duration: number,
  delay = 0,
): Animation | undefined {
  // Motion is optional. Missing preference/animation APIs leave static content.
  const preference = reducedMotionPreference();
  if (preference?.matches !== false) return undefined;
  try {
    const animation = element.animate(frames, {
      duration,
      delay,
      fill: delay > 0 ? 'backwards' : 'none',
      easing: motion.easing,
    });
    const reduce = () => {
      if (preference.matches) animation.cancel();
    };
    preference.addEventListener('change', reduce);
    // Cancellation rejects finished; remove listeners in either outcome.
    const cleanup = () => preference.removeEventListener('change', reduce);
    void animation.finished.then(cleanup, cleanup);
    return animation;
  } catch {
    return undefined;
  }
}
