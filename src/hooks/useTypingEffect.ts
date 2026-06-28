import { useEffect, useState } from 'react';

/**
 * Classic type-and-delete animation. Cycles through `words`, holds each for
 * `holdMs`, then deletes char-by-char. Resets when `words` changes (e.g. on
 * language switch).
 */
export function useTypingEffect(words: readonly string[], holdMs = 2200): string {
  const [typed, setTyped] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    setTyped('');
    setWordIndex(0);
    setIsDeleting(false);
  }, [words]);

  useEffect(() => {
    const current = words[wordIndex] ?? '';
    let timer: number;

    if (!isDeleting) {
      if (typed === current) {
        timer = window.setTimeout(() => setIsDeleting(true), holdMs);
      } else {
        timer = window.setTimeout(() => setTyped(current.substring(0, typed.length + 1)), 75);
      }
    } else {
      if (typed === '') {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
        timer = window.setTimeout(() => undefined, 400);
      } else {
        timer = window.setTimeout(() => setTyped(current.substring(0, typed.length - 1)), 40);
      }
    }

    return () => window.clearTimeout(timer);
  }, [typed, isDeleting, wordIndex, words, holdMs]);

  return typed;
}