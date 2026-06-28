import { useEffect, useRef, useState } from 'react';

/**
 * Persist a piece of React state in localStorage. Falls back to the initial
 * value when localStorage is unavailable (SSR, private mode, quota exceeded).
 */
export function useLocalStorageState<T>(
  key: string,
  initialValue: T | (() => T),
): [T, (next: T | ((prev: T) => T)) => void] {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw === null) {
        return typeof initialValue === 'function' ? (initialValue as () => T)() : initialValue;
      }
      return JSON.parse(raw) as T;
    } catch {
      return typeof initialValue === 'function' ? (initialValue as () => T)() : initialValue;
    }
  });

  // Keep a ref to the current value so the effect below doesn't capture a
  // stale closure.
  const valueRef = useRef(value);
  valueRef.current = value;

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(valueRef.current));
    } catch {
      // ignore quota / private mode failures
    }
  }, [key, value]);

  return [value, setValue];
}