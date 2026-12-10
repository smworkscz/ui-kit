import { useSyncExternalStore } from 'react';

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

// Jeden sdílený observer pro všechny komponenty místo observeru na každou instanci.
const listeners = new Set<() => void>();
let teardown: (() => void) | null = null;

const notify = () => listeners.forEach((l) => l());

const subscribe = (listener: () => void): (() => void) => {
  listeners.add(listener);
  if (!teardown && typeof window !== 'undefined' && typeof document !== 'undefined') {
    const mediaQuery =
      typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-color-scheme: dark)') : null;
    mediaQuery?.addEventListener('change', notify);

    const observer = new MutationObserver(notify);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    if (document.body) observer.observe(document.body, { attributes: true, attributeFilter: ['data-theme'] });

    teardown = () => {
      mediaQuery?.removeEventListener('change', notify);
      observer.disconnect();
    };
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && teardown) {
      teardown();
      teardown = null;
    }
  };
};

const getServerSnapshot = (): Theme => 'light';

/**
 * Zjistí aktuální téma aplikace.
 * Výchozí je 'light'. Pokud je na html/body nastaven `data-theme`, použije se.
 * Jinak funguje fallback na systémové preference (prefers-color-scheme).
 *
 * Na klientu je hodnota správná už při prvním vykreslení. Při SSR (Next.js)
 * server vykreslí světlé téma a React hned po hydrataci překreslí komponenty
 * podle skutečného `data-theme` (useSyncExternalStore se serverovým snímkem).
 */
export const useTheme = (): Theme => useSyncExternalStore(subscribe, readTheme, getServerSnapshot);
