import React, { useEffect, useRef } from 'react';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]';

const isVisible = (el: HTMLElement): boolean => {
  const anyEl = el as HTMLElement & { checkVisibility?: () => boolean };
  if (typeof anyEl.checkVisibility === 'function') return anyEl.checkVisibility();
  return el.getClientRects().length > 0;
};

const getFocusable = (container: HTMLElement): HTMLElement[] =>
  Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(isVisible);

export type FocusTrapInitialFocus = 'container' | 'first' | React.RefObject<HTMLElement | null>;

export interface UseFocusTrapOptions {
  /** Zda je past aktivní. */
  active: boolean;
  /**
   * Kam přesunout fokus po aktivaci.
   * - `'container'` — na kontejner (musí mít `tabIndex={-1}`)
   * - `'first'` — na první viditelný fokusovatelný prvek
   * - ref — na konkrétní prvek
   * @default 'container'
   */
  initialFocus?: FocusTrapInitialFocus;
  /** Po deaktivaci vrátit fokus na prvek, který byl aktivní před otevřením. @default true */
  returnFocus?: boolean;
}

/**
 * Uzavře Tab / Shift+Tab do kontejneru. Skryté prvky (`display: none`)
 * se přeskakují, takže wrap funguje i s responzivně schovanými taby.
 * Reaguje jen pokud je fokus uvnitř kontejneru — vnořené portály
 * (dropdown Selectu) tak nejsou násilně vraceny zpět.
 */
export function useFocusTrap(
  containerRef: React.RefObject<HTMLElement | null>,
  { active, initialFocus = 'container', returnFocus = true }: UseFocusTrapOptions,
): void {
  const previousRef = useRef<Element | null>(null);
  const initialRef = useRef(initialFocus);
  initialRef.current = initialFocus;

  useEffect(() => {
    if (!active) return;
    const container = containerRef.current;
    if (!container) return;

    previousRef.current = document.activeElement;

    const init = initialRef.current;
    if (init === 'first') {
      (getFocusable(container)[0] ?? container).focus();
    } else if (init === 'container') {
      container.focus();
    } else if (init && init.current) {
      init.current.focus();
    } else {
      container.focus();
    }

    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      const activeEl = document.activeElement;
      if (!activeEl || !container.contains(activeEl)) return;

      const focusable = getFocusable(container);
      if (focusable.length === 0) {
        e.preventDefault();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey) {
        if (activeEl === first || activeEl === container) {
          e.preventDefault();
          last.focus();
        }
      } else if (activeEl === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleTab);
    return () => {
      document.removeEventListener('keydown', handleTab);
      const prev = previousRef.current;
      if (returnFocus && prev instanceof HTMLElement && prev.isConnected) {
        prev.focus();
      }
    };
  }, [active, containerRef, returnFocus]);
}
