import { useEffect } from 'react';

/**
 * Calls the given handler when the page scrolls past `threshold` pixels.
 * Used by the navbar to switch from transparent to glass-on-scroll.
 */
export function useScrollPast(threshold: number, handler: (scrolled: boolean) => void): void {
  useEffect(() => {
    const onScroll = () => handler(window.scrollY > threshold);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold, handler]);
}