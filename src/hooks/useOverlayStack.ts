import { createContext, useCallback, useContext, useId, useRef, useState, useSyncExternalStore } from 'react';
import { useIsomorphicLayoutEffect } from '../utils/isomorphicLayoutEffect';
import { getZIndexBase } from '../tokens';

// ─── Overlay stack ────────────────────────────────────────────────────────────
// Sdílený registr otevřených overlayů (Modal, Drawer, Sheet, Popover,
// DropdownMenu, dropdowny Selectu…). Řeší:
//  - Escape zavírá jen nejvyšší overlay,
//  - outside-click rodiče ignoruje kliky do portálů potomků,
//  - z-index vnořeného overlaye je vždy nad rodičem.

export type OverlayKind = 'modal' | 'popover';

interface OverlayEntry {
  id: string;
  parentId: string | null;
  kind: OverlayKind;
  zIndex: number;
  getNodes: () => (Element | null | undefined)[];
  onEscape?: () => void;
  /** Pasivní vrstva (tooltip): nepočítá se do `useOverlayState`, jen dostává z-index. */
  passive: boolean;
}

const stack: OverlayEntry[] = [];
const listeners = new Set<() => void>();
let snapshot = { count: 0, open: false, topKind: null as OverlayKind | null };

function notify() {
  const active = stack.filter((e) => !e.passive);
  const top = active[active.length - 1];
  snapshot = { count: active.length, open: active.length > 0, topKind: top ? top.kind : null };
  listeners.forEach((l) => l());
}

function depthOf(entry: OverlayEntry): number {
  let d = 0;
  let cur: OverlayEntry | undefined = entry;
  while (cur && cur.parentId) {
    const parent = stack.find((e) => e.id === cur!.parentId);
    if (!parent) break;
    d++;
    cur = parent;
  }
  return d;
}

function isDescendantOf(entry: OverlayEntry, ancestorId: string): boolean {
  let cur: OverlayEntry | undefined = entry;
  while (cur && cur.parentId) {
    if (cur.parentId === ancestorId) return true;
    cur = stack.find((e) => e.id === cur!.parentId);
  }
  return false;
}

function handleDocumentKeyDown(e: KeyboardEvent) {
  if (e.key !== 'Escape' || e.defaultPrevented) return;
  // Nejvyšší overlay = největší hloubka vnoření, při shodě poslední otevřený.
  let top: OverlayEntry | null = null;
  let topDepth = -1;
  for (const entry of stack) {
    if (!entry.onEscape) continue;
    const d = depthOf(entry);
    if (d >= topDepth) {
      top = entry;
      topDepth = d;
    }
  }
  top?.onEscape?.();
}

let keyListenerAttached = false;
function syncKeyListener() {
  if (typeof document === 'undefined') return;
  const shouldAttach = stack.length > 0;
  if (shouldAttach && !keyListenerAttached) {
    document.addEventListener('keydown', handleDocumentKeyDown);
    keyListenerAttached = true;
  } else if (!shouldAttach && keyListenerAttached) {
    document.removeEventListener('keydown', handleDocumentKeyDown);
    keyListenerAttached = false;
  }
}

function register(entry: OverlayEntry) {
  stack.push(entry);
  syncKeyListener();
  notify();
}

function unregister(id: string) {
  const idx = stack.findIndex((e) => e.id === id);
  if (idx !== -1) stack.splice(idx, 1);
  syncKeyListener();
  notify();
}

function computeZIndex(kind: OverlayKind, parentZ: number | null, explicit?: number): number {
  if (explicit !== undefined) return explicit;
  let z = Math.max(getZIndexBase(kind === 'modal' ? 'overlay' : 'popover'), (parentZ ?? 0) + 1);
  if (kind === 'modal') {
    // Nový modální overlay jde vždy nad vše, co je právě otevřené.
    for (const e of stack) if (e.zIndex >= z) z = e.zIndex + 1;
  }
  return z;
}

/**
 * Je `target` uvnitř overlaye `id` nebo uvnitř kteréhokoli overlaye,
 * který je jeho potomkem (portál Selectu v Popoveru apod.)?
 */
export function isInsideOverlayTree(id: string, target: EventTarget | null): boolean {
  if (!target || typeof Node === 'undefined' || !(target instanceof Node)) return false;
  for (const entry of stack) {
    if (entry.id !== id && !isDescendantOf(entry, id)) continue;
    for (const node of entry.getNodes()) {
      if (node && node.contains(target)) return true;
    }
  }
  return false;
}

// ─── Context ──────────────────────────────────────────────────────────────────

export interface OverlayContextValue {
  id: string;
  zIndex: number;
}

export const OverlayContext = createContext<OverlayContextValue | null>(null);

/** Nejbližší nadřazený kit overlay (nebo `null` mimo overlay). */
export const useOverlayContext = (): OverlayContextValue | null => useContext(OverlayContext);

// ─── useOverlay ───────────────────────────────────────────────────────────────

export interface UseOverlayOptions {
  /** Zda je overlay právě otevřený (registrovaný ve stacku). */
  open: boolean;
  /** `'modal'` = Modal / Drawer / Sheet / Spotlight, `'popover'` = plovoucí prvky. */
  kind: OverlayKind;
  /**
   * Voláno při Escape, když je tento overlay nejvyšší. Předejte prázdnou
   * funkci, pokud má overlay Escape pohltit bez zavření.
   */
  onEscape?: () => void;
  /** DOM uzly, které se počítají jako "uvnitř" overlaye (trigger + panel). */
  getNodes?: () => (Element | null | undefined)[];
  /** Explicitní z-index; přepíše automatický výpočet. */
  zIndex?: number;
  /**
   * Pasivní vrstva (Tooltip): dostane z-index nad rodiče, ale nepočítá se do
   * `useOverlayState()` a nepohltí Escape.
   * @default false
   */
  passive?: boolean;
}

export interface UseOverlayResult {
  /** Identifikátor overlaye. */
  id: string;
  /** Vypočtený z-index (nad rodičem, nad vším otevřeným u modálních). */
  zIndex: number;
  /** Hodnota pro `<OverlayContext.Provider>` kolem obsahu overlaye. */
  contextValue: OverlayContextValue;
  /** Je `target` uvnitř tohoto overlaye nebo jeho potomků? */
  contains: (target: EventTarget | null) => boolean;
}

/**
 * Registruje overlay do sdíleného stacku. Použitelné i pro vlastní vrstvy
 * konzumenta (např. průvodce nad modalem), aby Escape nezavřel kit dialog pod ní.
 *
 * @example
 * ```tsx
 * const { zIndex, contextValue } = useOverlay({ open, kind: 'modal', onEscape: onClose });
 * return open ? createPortal(
 *   <OverlayContext.Provider value={contextValue}>
 *     <div style={{ position: 'fixed', inset: 0, zIndex }}>…</div>
 *   </OverlayContext.Provider>, document.body) : null;
 * ```
 */
export function useOverlay({ open, kind, onEscape, getNodes, zIndex: explicitZ, passive = false }: UseOverlayOptions): UseOverlayResult {
  const id = useId();
  const parent = useContext(OverlayContext);
  const onEscapeRef = useRef(onEscape);
  const getNodesRef = useRef(getNodes);
  onEscapeRef.current = onEscape;
  getNodesRef.current = getNodes;

  const [zIndex, setZIndex] = useState<number>(() =>
    explicitZ ?? Math.max(kind === 'modal' ? 99998 : 99999, (parent?.zIndex ?? 0) + 1),
  );

  const hasEscape = onEscape !== undefined;

  useIsomorphicLayoutEffect(() => {
    if (!open) return;
    const z = computeZIndex(kind, parent?.zIndex ?? null, explicitZ);
    setZIndex(z);
    register({
      id,
      parentId: parent?.id ?? null,
      kind,
      zIndex: z,
      getNodes: () => getNodesRef.current?.() ?? [],
      onEscape: hasEscape ? () => onEscapeRef.current?.() : undefined,
      passive,
    });
    return () => unregister(id);
  }, [open, kind, id, parent?.id, parent?.zIndex, explicitZ, hasEscape, passive]);

  const contains = useCallback((target: EventTarget | null) => {
    if (isInsideOverlayTree(id, target)) return true;
    // Fallback před registrací (první tick po otevření).
    if (!target || !(target instanceof Node)) return false;
    return (getNodesRef.current?.() ?? []).some((n) => n && n.contains(target as Node));
  }, [id]);

  return { id, zIndex, contextValue: { id, zIndex }, contains };
}

// ─── useOverlayState ──────────────────────────────────────────────────────────

export interface OverlayState {
  /** Je otevřený alespoň jeden kit overlay? */
  open: boolean;
  /** Počet otevřených overlayů. */
  count: number;
  /** Druh nejvyššího overlaye. */
  topKind: OverlayKind | null;
}

const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};
const getSnapshot = () => snapshot;

/**
 * Stav sdíleného overlay stacku. Hodí se pro vypnutí globálních klávesových
 * zkratek, dokud je otevřený modal / dropdown.
 *
 * @example
 * ```tsx
 * const { open } = useOverlayState();
 * useHotkey('n', createTask, { enabled: !open });
 * ```
 */
export function useOverlayState(): OverlayState {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}
