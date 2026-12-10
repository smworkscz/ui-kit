// Nativní <input> / <textarea> nejde placeholderem obarvit inline stylem.
// Kit proto jednou injektuje globální pravidlo scopované na vlastní třídu
// a barvu předává přes CSS proměnnou nastavenou inline na prvku.

export const PLACEHOLDER_CLASS = 'sm-ui-input';
const STYLE_ID = 'sm-ui-placeholder-style';

let injected = false;

export const ensurePlaceholderStyle = (): void => {
  if (injected || typeof document === 'undefined') return;
  if (document.getElementById(STYLE_ID)) {
    injected = true;
    return;
  }
  const style = document.createElement('style');
  style.id = STYLE_ID;
  // Na dotykových zařízeních 16px, jinak iOS Safari při fokusu zazoomuje.
  style.textContent = `.${PLACEHOLDER_CLASS}::placeholder { color: var(--sm-ui-placeholder, #888888); opacity: 1; }
@media (pointer: coarse) { .${PLACEHOLDER_CLASS} { font-size: max(16px, 1em) !important; } }`;
  document.head.appendChild(style);
  injected = true;
};

/** Inline styl s CSS proměnnou pro barvu placeholderu. */
export const placeholderVar = (color: string): Record<string, string> => ({ '--sm-ui-placeholder': color });
