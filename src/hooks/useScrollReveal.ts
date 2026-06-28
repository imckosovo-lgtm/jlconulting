import { useEffect } from 'react';

/**
 * Attach an IntersectionObserver to all elements with the given class name.
 * Adds the `active` class when the element enters the viewport.
 * Re-runs whenever `lang` changes so newly rendered elements get observed.
 */
export function useScrollReveal(lang: string): void {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('.reveal');
    if (els.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [lang]);
}