import { useCallback, useEffect, useMemo, useState } from 'react';
import { translations } from '../translations';

export type Lang = 'de' | 'en';

const STORAGE_KEY = 'lj_preferred_language';
const QUERY_KEY = 'lang';

function readInitialLang(): Lang {
  try {
    // 1. ?lang= override (deep links, hreflang targets).
    const params = new URLSearchParams(window.location.search);
    const queryLang = params.get(QUERY_KEY);
    if (queryLang === 'de' || queryLang === 'en') return queryLang;

    // 2. localStorage.
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'de' || saved === 'en') return saved;

    // 3. Browser language.
    const browser = window.navigator.language.toLowerCase();
    if (browser.startsWith('de')) return 'de';
  } catch {
    // ignore
  }
  return 'de';
}

export function useLang(): { lang: Lang; setLang: (next: Lang) => void; t: (typeof translations)['de'] } {
  const [lang, setLangState] = useState<Lang>(readInitialLang);

  // Update <html lang> + persist on every change.
  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  // Sync the URL ?lang= so the address bar reflects the chosen language
  // (and hreflang links from external sources land on the right variant).
  useEffect(() => {
    const url = new URL(window.location.href);
    if (url.searchParams.get(QUERY_KEY) !== lang) {
      url.searchParams.set(QUERY_KEY, lang);
      window.history.replaceState({}, '', url.toString());
    }
  }, [lang]);

  const setLang = useCallback((next: Lang) => setLangState(next), []);
  const t = useMemo(() => translations[lang], [lang]);

  return { lang, setLang, t };
}