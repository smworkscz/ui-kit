import React, { useState, useRef, useCallback, useEffect, useMemo } from 'react';
import { useIsomorphicLayoutEffect } from '../../utils/isomorphicLayoutEffect';
import { createPortal } from 'react-dom';
import { useTheme } from '../../hooks/useTheme';
import { useOverlay, OverlayContext } from '../../hooks/useOverlayStack';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { acceptsRef, measureTrigger, mergeRefs, getElementRef } from '../../utils/refs';

// ─── Design tokens ───────────────────────────────────────────────────────────

const tokens = {
  dark: {
    background: 'rgba(24,24,24,0.95)',
    border: 'rgba(255,255,255,0.12)',
    text: '#ffffff',
    shadow: '0 12px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04) inset',
  },
  light: {
    background: 'rgba(255,255,255,0.95)',
    border: 'rgba(0,0,0,0.1)',
    text: '#1a1a1a',
    shadow: '0 12px 40px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.03) inset',
  },
} as const;

const ANIM_DURATION = 180;
const VIEWPORT_MARGIN = 4;

// ─── Types ───────────────────────────────────────────────────────────────────

export type PopoverPosition = 'top' | 'bottom' | 'left' | 'right';
export type PopoverAlign = 'start' | 'center' | 'end';

export interface PopoverProps {
  /**
   * Obsah popoveru. Může být ReactNode nebo funkce `(close) => ReactNode`
   * pro zavření z obsahu (např. po výběru položky).
   */
  content: React.ReactNode | ((close: () => void) => React.ReactNode);
  /** Trigger element. */
  children: React.ReactElement;
  /**
   * Pozice popoveru vůči triggeru.
   * @default 'bottom'
   */
  position?: PopoverPosition;
  /**
   * Zarovnání panelu podél osy triggeru (u `top` / `bottom` vodorovně,
   * u `left` / `right` svisle).
   * @default 'center'
   */
  align?: PopoverAlign;
  /**
   * Mezera mezi triggerem a panelem v px.
   * @default 8
   */
  offset?: number;
  /**
   * Když se panel na zvolené straně nevejde, otočí se na protilehlou.
   * Panel se navíc vždy posune tak, aby zůstal celý ve viewportu.
   * @default true
   */
  autoFlip?: boolean;
  /**
   * Způsob otevření.
   * @default 'click'
   */
  trigger?: 'click' | 'hover';
  /** Řízený stav otevření. Když zadáno, kit stav sám nemění a volá jen `onOpenChange`. */
  open?: boolean;
  /** Výchozí stav pro neřízený režim. @default false */
  defaultOpen?: boolean;
  /** Voláno při požadavku na otevření / zavření (klik, outside-click, Escape, hover). */
  onOpenChange?: (open: boolean) => void;
  /**
   * Klik kamkoli do obsahu popover zavře. Pro menu-like obsah.
   * @default false
   */
  closeOnClickInside?: boolean;
  /**
   * Vypne výchozí vnitřní padding panelu (16px). Pro obsah s vlastním layoutem.
   * @default false
   */
  disablePadding?: boolean;
  /** Vlastní padding panelu (číslo = px). Přepíše výchozích 16px. */
  padding?: number | string;
  /**
   * Zobrazí šipku mířící na trigger (u `centered` se nevykresluje).
   * @default false
   */
  arrow?: boolean;
  /**
   * Šířka panelu = šířka triggeru (např. výběr pod polem).
   * @default false
   */
  matchWidth?: boolean;
  /**
   * Vycentruje panel do viewportu místo ukotvení k triggeru
   * (např. panel notifikací na mobilu). Trigger dál otevírá a zavírá panel.
   * @default false
   */
  centered?: boolean;
  /** Dodatečná CSS třída pro popover. */
  className?: string;
  /** Další inline styly pro popover. */
  style?: React.CSSProperties;
}

// ─── Positioning ─────────────────────────────────────────────────────────────

interface Placement {
  top: number;
  left: number;
  position: PopoverPosition;
  /** Pozice středu šipky podél hrany panelu (px od okraje). */
  arrow: number;
  /** Šířka panelu při `matchWidth`. */
  width?: number;
}

const opposite: Record<PopoverPosition, PopoverPosition> = {
  top: 'bottom',
  bottom: 'top',
  left: 'right',
  right: 'left',
};

function computePlacement(
  rect: DOMRect,
  width: number,
  height: number,
  position: PopoverPosition,
  align: PopoverAlign,
  gap: number,
  autoFlip: boolean,
): Placement {
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  const fits = (pos: PopoverPosition): boolean => {
    switch (pos) {
      case 'top': return rect.top - height - gap >= VIEWPORT_MARGIN;
      case 'bottom': return rect.bottom + height + gap <= vh - VIEWPORT_MARGIN;
      case 'left': return rect.left - width - gap >= VIEWPORT_MARGIN;
      case 'right': return rect.right + width + gap <= vw - VIEWPORT_MARGIN;
    }
  };

  let pos = position;
  if (autoFlip && !fits(pos) && fits(opposite[pos])) pos = opposite[pos];

  const alongX = (): number => {
    if (align === 'start') return rect.left;
    if (align === 'end') return rect.right - width;
    return rect.left + rect.width / 2 - width / 2;
  };
  const alongY = (): number => {
    if (align === 'start') return rect.top;
    if (align === 'end') return rect.bottom - height;
    return rect.top + rect.height / 2 - height / 2;
  };

  let top = 0;
  let left = 0;
  switch (pos) {
    case 'top': top = rect.top - height - gap; left = alongX(); break;
    case 'bottom': top = rect.bottom + gap; left = alongX(); break;
    case 'left': top = alongY(); left = rect.left - width - gap; break;
    case 'right': top = alongY(); left = rect.right + gap; break;
  }

  // Shift / clamp do viewportu (panel je fixed, scroll ho nezachrání)
  left = Math.max(VIEWPORT_MARGIN, Math.min(left, vw - width - VIEWPORT_MARGIN));
  top = Math.max(VIEWPORT_MARGIN, Math.min(top, vh - height - VIEWPORT_MARGIN));

  return { top, left, position: pos, arrow: 0 };
}

// ─── Popover ─────────────────────────────────────────────────────────────────

/**
 * Popover dle SM-UI design systému.
 *
 * Podobný Tooltipu, ale větší, s kartovým stylem.
 * Otevírá se kliknutím nebo hoverem, zavírá kliknutím mimo nebo Escape.
 * Vykresluje se přes React portál. Panel nikdy neopustí viewport —
 * když se na zvolené straně nevejde, otočí se (`autoFlip`) a posune.
 *
 * @example
 * ```tsx
 * <Popover content={<div>Obsah popoveru</div>} trigger="click">
 *   <button>Klikni</button>
 * </Popover>
 *
 * // Řízený + zavření z obsahu
 * <Popover open={open} onOpenChange={setOpen} content={(close) => <Menu onPick={close} />}>
 *   <Button>Vybrat</Button>
 * </Popover>
 * ```
 */
export const Popover: React.FC<PopoverProps> = ({
  content,
  children,
  position = 'bottom',
  align = 'center',
  offset = 8,
  autoFlip = true,
  trigger = 'click',
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  closeOnClickInside = false,
  disablePadding = false,
  padding,
  arrow = false,
  matchWidth = false,
  centered = false,
  className,
  style,
}) => {
  const theme = useTheme();
  const t = tokens[theme];
  const reducedMotion = useReducedMotion();
  const duration = reducedMotion ? 0 : ANIM_DURATION;

  const isControlled = controlledOpen !== undefined;
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const open = isControlled ? controlledOpen : internalOpen;

  const [visible, setVisible] = useState(open);
  const [animState, setAnimState] = useState<'idle' | 'opening' | 'open' | 'closing'>(open ? 'open' : 'idle');
  const [placement, setPlacement] = useState<Placement>({ top: 0, left: 0, position, arrow: 0 });

  const triggerRef = useRef<HTMLElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const setOpenState = useCallback((next: boolean) => {
    if (!isControlled) setInternalOpen(next);
    onOpenChange?.(next);
  }, [isControlled, onOpenChange]);

  const doOpen = useCallback(() => setOpenState(true), [setOpenState]);
  const doClose = useCallback(() => setOpenState(false), [setOpenState]);

  // ── Overlay stack (Escape, outside-click, z-index) ─────────────────────

  const { zIndex, contextValue, contains } = useOverlay({
    open,
    kind: 'popover',
    onEscape: doClose,
    getNodes: () => [triggerRef.current, popoverRef.current],
  });

  // ── Sync open -> visible / animation ───────────────────────────────────

  useEffect(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = undefined;
    }
    if (open) {
      setVisible(true);
      setAnimState('opening');
      const raf = requestAnimationFrame(() => {
        requestAnimationFrame(() => setAnimState('open'));
      });
      return () => cancelAnimationFrame(raf);
    }
    if (visible) {
      // Fokus byl v panelu: vrať ho na trigger (Escape, výběr položky)
      const pop = popoverRef.current;
      const trig = triggerRef.current;
      if (pop && trig && pop.contains(document.activeElement)) {
        const target = trig.style.display === 'contents' ? trig.firstElementChild : trig;
        (target as HTMLElement | null)?.focus?.({ preventScroll: true });
      }
      setAnimState('closing');
      closeTimerRef.current = setTimeout(() => {
        setVisible(false);
        setAnimState('idle');
      }, duration);
      return () => {
        if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      };
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // ── Position ───────────────────────────────────────────────────────────

  const updatePosition = useCallback(() => {
    const rect = measureTrigger(triggerRef.current);
    const pop = popoverRef.current;
    if (!rect || !pop) return;
    // offsetWidth / offsetHeight = layout rozměr bez vlivu scale transformu animace
    const w = matchWidth ? rect.width : pop.offsetWidth;
    const h = pop.offsetHeight;
    if (centered) {
      setPlacement({
        top: Math.max(VIEWPORT_MARGIN, (window.innerHeight - h) / 2),
        left: Math.max(VIEWPORT_MARGIN, (window.innerWidth - w) / 2),
        position: 'bottom',
        arrow: 0,
        width: w,
      });
      return;
    }
    const p = computePlacement(rect, w, h, position, align, offset, autoFlip);
    const horizontal = p.position === 'top' || p.position === 'bottom';
    const center = horizontal ? rect.left + rect.width / 2 - p.left : rect.top + rect.height / 2 - p.top;
    setPlacement({ ...p, arrow: Math.max(14, Math.min(center, (horizontal ? w : h) - 14)), width: w });
  }, [position, align, offset, autoFlip, matchWidth, centered]);

  useIsomorphicLayoutEffect(() => {
    if (!visible) return;
    updatePosition();
    window.addEventListener('scroll', updatePosition, true);
    window.addEventListener('resize', updatePosition);
    const ro = typeof ResizeObserver !== 'undefined' && popoverRef.current
      ? new ResizeObserver(updatePosition)
      : null;
    if (ro && popoverRef.current) ro.observe(popoverRef.current);
    return () => {
      window.removeEventListener('scroll', updatePosition, true);
      window.removeEventListener('resize', updatePosition);
      ro?.disconnect();
    };
  }, [visible, updatePosition]);

  // ── Outside click ──────────────────────────────────────────────────────

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (!contains(e.target)) doClose();
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open, doClose, contains]);

  // ── Animation style ────────────────────────────────────────────────────

  const getAnimStyle = (): React.CSSProperties => {
    const base: React.CSSProperties = {
      transition: duration
        ? `opacity ${duration}ms cubic-bezier(0.16, 1, 0.3, 1), transform ${duration}ms cubic-bezier(0.16, 1, 0.3, 1)`
        : 'none',
    };
    const pos = placement.position;
    const slideMap = { top: '8px', bottom: '-8px', left: '8px', right: '-8px' };
    const axis = pos === 'top' || pos === 'bottom' ? 'Y' : 'X';

    if (animState === 'opening' || animState === 'idle') {
      return { ...base, opacity: 0, transform: `translate${axis}(${slideMap[pos]}) scale(0.97)` };
    }
    if (animState === 'open') {
      return { ...base, opacity: 1, transform: 'translateY(0) scale(1)' };
    }
    return { ...base, opacity: 0, transform: `translate${axis}(${slideMap[pos]}) scale(0.98)`, pointerEvents: 'none' };
  };

  // ── Trigger handlers ───────────────────────────────────────────────────

  const handleClick = useCallback(() => {
    if (trigger !== 'click') return;
    if (open) doClose();
    else doOpen();
  }, [trigger, open, doClose, doOpen]);

  const handleMouseEnter = useCallback(() => {
    if (trigger !== 'hover') return;
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    if (!open) doOpen();
  }, [trigger, open, doOpen]);

  const handleMouseLeave = useCallback(() => {
    if (trigger !== 'hover') return;
    hoverTimerRef.current = setTimeout(() => {
      doClose();
    }, 150);
  }, [trigger, doClose]);

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  // ── Portal ─────────────────────────────────────────────────────────────

  const resolvedPadding = disablePadding
    ? 0
    : padding !== undefined
      ? (typeof padding === 'number' ? `${padding}px` : padding)
      : '16px';

  const arrowAlong = placement.arrow - 6;
  const arrowPlacement: React.CSSProperties = (() => {
    switch (placement.position) {
      case 'bottom': return { top: -6, left: arrowAlong, transform: 'rotate(45deg)' };
      case 'left': return { right: -6, top: arrowAlong, transform: 'rotate(135deg)' };
      case 'top': return { bottom: -6, left: arrowAlong, transform: 'rotate(225deg)' };
      case 'right': return { left: -6, top: arrowAlong, transform: 'rotate(315deg)' };
    }
  })();

  const popoverEl = visible
    ? createPortal(
        <OverlayContext.Provider value={contextValue}>
          <div
            ref={popoverRef}
            className={className}
            data-position={placement.position}
            onMouseEnter={() => {
              if (trigger === 'hover' && hoverTimerRef.current) {
                clearTimeout(hoverTimerRef.current);
              }
            }}
            onMouseLeave={handleMouseLeave}
            onClick={closeOnClickInside ? () => doClose() : undefined}
            style={{
              position: 'fixed',
              top: placement.top,
              left: placement.left,
              zIndex,
              padding: resolvedPadding,
              backgroundColor: t.background,
              border: `1px solid ${t.border}`,
              borderRadius: '12px',
              color: t.text,
              fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
              fontSize: '14px',
              lineHeight: 'normal',
              boxShadow: t.shadow,
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              minWidth: matchWidth ? 0 : '120px',
              width: matchWidth ? placement.width : undefined,
              maxWidth: `calc(100vw - ${VIEWPORT_MARGIN * 2}px)`,
              boxSizing: 'border-box',
              ...getAnimStyle(),
              ...style,
            }}
          >
            {arrow && !centered && (
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  width: 10,
                  height: 10,
                  boxSizing: 'border-box',
                  backgroundColor: t.background,
                  borderTop: `1px solid ${t.border}`,
                  borderLeft: `1px solid ${t.border}`,
                  clipPath: 'polygon(0 0, 100% 0, 0 100%)',
                  pointerEvents: 'none',
                  ...arrowPlacement,
                }}
              />
            )}
            {typeof content === 'function' ? content(doClose) : content}
          </div>
        </OverlayContext.Provider>,
        document.body
      )
    : null;

  // Handlery konzumenta se skládají (volají se po našich), nikdy nepřepisují.
  const canRef = acceptsRef(children);
  const childRef = canRef ? getElementRef<HTMLElement>(children) : undefined;
  const mergedRef = useMemo(() => mergeRefs<HTMLElement>(triggerRef, childRef), [childRef]);
  const triggerProps = {
    onClick: (e: React.MouseEvent) => {
      handleClick();
      if (canRef) children.props.onClick?.(e);
    },
    onMouseEnter: (e: React.MouseEvent) => {
      handleMouseEnter();
      if (canRef) children.props.onMouseEnter?.(e);
    },
    onMouseLeave: (e: React.MouseEvent) => {
      handleMouseLeave();
      if (canRef) children.props.onMouseLeave?.(e);
    },
  };

  // Komponenta bez forwardRef: obal `display: contents` (bez vlivu na layout)
  const triggerEl = canRef
    ? React.cloneElement(children, { ref: mergedRef, ...triggerProps } as any)
    : (
      <span ref={triggerRef as React.RefObject<HTMLSpanElement>} style={{ display: 'contents' }} {...triggerProps}>
        {children}
      </span>
    );

  return (
    <>
      {triggerEl}
      {popoverEl}
    </>
  );
};

Popover.displayName = 'Popover';
