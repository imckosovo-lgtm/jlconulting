import { useEffect, useState } from 'react';

/**
 * IntersectionObserver that runs `onEnter` exactly once when the target ref
 * enters the viewport. Used for the skill-bar count-up animation in the
 * "Why us" section.
 */
export function useOnceVisible(
  onEnter: () => void,
  threshold = 0.2,
): [React.RefObject<HTMLDivElement | null>] {
  const ref = { current: null } as React.RefObject<HTMLDivElement | null>;
  const [fired, setFired] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || fired) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !fired) {
          setFired(true);
          onEnter();
        }
      },
      { threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [fired, onEnter, threshold]);

  return [ref];
}