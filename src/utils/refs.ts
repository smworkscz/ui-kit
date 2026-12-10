import React from 'react';

const FORWARD_REF = Symbol.for('react.forward_ref');
const MEMO = Symbol.for('react.memo');

/**
 * Přijme element `ref`? DOM elementy, `forwardRef` a třídy ano; obyčejná
 * funkční komponenta bez `forwardRef` ne (React ref zahodí s varováním).
 */
export function acceptsRef(el: React.ReactElement): boolean {
  const type = el.type as any;
  if (typeof type === 'string') return true;
  if (!type) return false;
  if (type.$$typeof === FORWARD_REF) return true;
  if (type.$$typeof === MEMO) return acceptsRef({ ...el, type: type.type } as React.ReactElement);
  if (type.prototype && type.prototype.isReactComponent) return true;
  return false;
}

/**
 * Rect triggeru. U `display: contents` obalu (fallback pro komponenty bez
 * refu) vrací rect prvního potomka, protože obal sám žádný box nemá.
 */
export function measureTrigger(el: Element | null): DOMRect | null {
  if (!el) return null;
  const rect = el.getBoundingClientRect();
  if (rect.width === 0 && rect.height === 0 && el.firstElementChild) {
    return el.firstElementChild.getBoundingClientRect();
  }
  return rect;
}

export function assignRef<T>(ref: React.Ref<T> | undefined, value: T | null): void {
  if (!ref) return;
  if (typeof ref === 'function') ref(value);
  else (ref as React.MutableRefObject<T | null>).current = value;
}

/** Sloučí více refů do jednoho callback refu (ref potomka + vlastní ref komponenty). */
export function mergeRefs<T>(...refs: Array<React.Ref<T> | undefined>): React.RefCallback<T> {
  return (value: T | null) => {
    for (const ref of refs) assignRef(ref, value);
  };
}

/** Ref elementu v Reactu 18 (`element.ref`) i 19 (`element.props.ref`). */
// Každá verze varuje při čtení toho druhého místa, proto rozhoduje major verze.
const IS_REACT_19 = parseInt(React.version, 10) >= 19;

export function getElementRef<T = unknown>(el: React.ReactElement): React.Ref<T> | undefined {
  if (IS_REACT_19) return (el.props as { ref?: React.Ref<T> } | null)?.ref ?? undefined;
  return (el as unknown as { ref?: React.Ref<T> }).ref ?? undefined;
}
