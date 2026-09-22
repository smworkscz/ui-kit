import { useState, useEffect } from 'react';

export type Theme = 'light' | 'dark';

const readTheme = (): Theme => {
  if (typeof window === 'undefined' || typeof document === 'undefined') return 'light';
  const docTheme =
    document.documentElement.getAttribute('data-theme') ||
    (document.body && document.body.getAttribute('data-theme'));
  if (docTheme === 'dark' || docTheme === 'light') return docTheme;
  if (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
};

/**
 * Zjistí aktuální téma aplikace.
 * Výchozí je 'light'. Pokud je na html/body nastaven `data-theme`, použije se.
 * Jinak funguje fallback na systémové preference (prefers-color-scheme).
 *
 * Hodnota je správná už při prvním vykreslení (žádné bliknutí světlého motivu)
 * a hook funguje i bez `matchMedia` (jsdom, SSR).
 */
export const useTheme = (): Theme => {
  const [theme, setTheme] = useState<Theme>(readTheme);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    setTheme(readTheme());

    const hasMatchMedia = typeof window.matchMedia === 'function';
    const mediaQuery = hasMatchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
    const listener = (e: MediaQueryListEvent) => {
      const docTheme = document.documentElement.getAttribute('data-theme') || document.body.getAttribute('data-theme');
      if (!docTheme) {
        setTheme(e.matches ? 'dark' : 'light');
      }
    };
    mediaQuery?.addEventListener('change', listener);

    // Nasloucháme případným změnám na data-theme v DOM
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'data-theme') {
          setTheme(readTheme());
        }
      });
    });

    observer.observe(document.documentElement, { attributes: true });
    observer.observe(document.body, { attributes: true });

    return () => {
      mediaQuery?.removeEventListener('change', listener);
      observer.disconnect();
    };
  }, []);

  return theme;
};
