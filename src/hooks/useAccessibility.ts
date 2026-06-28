import { useCallback, useEffect } from 'react';
import { useLocalStorageState } from './useLocalStorageState';

export type FontSize = 'normal' | 'large' | 'xlarge';

const FONT_KEY = 'lj_accessibility_font_size';
const CONTRAST_KEY = 'lj_accessibility_high_contrast';
const DYSLEXIC_KEY = 'lj_accessibility_dyslexic_font';

/**
 * Centralized accessibility preferences. Persists each setting in
 * localStorage and reflects them onto the root <html> via data-attributes
 * (so CSS can style without re-rendering the whole tree).
 */
export function useAccessibility() {
  const [fontSize, setFontSizeRaw] = useLocalStorageState<FontSize>(FONT_KEY, 'normal');
  const [highContrast, setHighContrastRaw] = useLocalStorageState<boolean>(CONTRAST_KEY, false);
  const [dyslexicFont, setDyslexicFontRaw] = useLocalStorageState<boolean>(DYSLEXIC_KEY, false);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.fontSize = fontSize;
    root.dataset.contrast = highContrast ? 'high' : 'normal';
    root.dataset.dyslexic = dyslexicFont ? 'on' : 'off';
  }, [fontSize, highContrast, dyslexicFont]);

  const setFontSize = useCallback((size: FontSize) => setFontSizeRaw(size), [setFontSizeRaw]);
  const toggleHighContrast = useCallback(() => setHighContrastRaw((v) => !v), [setHighContrastRaw]);
  const toggleDyslexicFont = useCallback(() => setDyslexicFontRaw((v) => !v), [setDyslexicFontRaw]);

  return { fontSize, setFontSize, highContrast, toggleHighContrast, dyslexicFont, toggleDyslexicFont };
}