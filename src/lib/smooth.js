import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

let lenis = null;

/** Smooth wheel scrolling. Touch keeps the phone's own momentum. */
export function startSmoothScroll() {
  if (lenis || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95, autoRaf: true });
  return () => {
    lenis?.destroy();
    lenis = null;
  };
}

/** target: element or a page offset in px */
export function scrollToTarget(target, duration = 1.8) {
  if (lenis) return lenis.scrollTo(target, { duration });
  const top = typeof target === 'number' ? target : target.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top });
}

export const pauseScroll = () => lenis?.stop();
export const resumeScroll = () => lenis?.start();
