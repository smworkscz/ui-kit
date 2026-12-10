import React, { useState, useRef, useEffect, useCallback, useContext } from 'react';
import { useIsomorphicLayoutEffect } from '../../utils/isomorphicLayoutEffect';
import { createPortal } from 'react-dom';
import { CaretRight as CaretRightIcon } from '@phosphor-icons/react';
import { useTheme } from '../../hooks/useTheme';
import { useOverlay, OverlayContext } from '../../hooks/useOverlayStack';
import { useReducedMotion } from '../../hooks/useReducedMotion';

// ─── Design tokens ──────────────────────────────────────────────────────────

const tokens = {
  dark: {
    dropdownBg: 'rgba(24,24,24,0.95)',
    dropdownBorder: 'rgba(255,255,255,0.12)',
    text: '#eaeaea',
    textDisabled: '#666666',
    hoverBg: 'rgba(255,255,255,0.06)',
    dangerText: '#EF3838',
    dangerHover: 'rgba(239,56,56,0.08)',
    divider: 'rgba(255,255,255,0.08)',
    shadow: '0 12px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04) inset',
  },
  light: {
    dropdownBg: 'rgba(255,255,255,0.95)',
    dropdownBorder: 'rgba(0,0,0,0.1)',
    text: '#1a1a1a',
    textDisabled: '#bbbbbb',
    hoverBg: 'rgba(0,0,0,0.04)',
    dangerText: '#EF3838',
    dangerHover: 'rgba(239,56,56,0.06)',
    divider: 'rgba(0,0,0,0.06)',
    shadow: '0 12px 40px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.03) inset',
  },
} as const;

// ─── Animation duration ─────────────────────────────────────────────────────

const ANIM_DURATION = 180; // ms
const GAP = 6;

// ─── Types ──────────────────────────────────────────────────────────────────

export type DropdownMenuPosition = 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right';

export interface DropdownMenuItem {
  /** Zobrazovaný popisek položky. Může být text nebo ReactNode pro vlastní obsah. */
  label: React.ReactNode;
  /** Volitelná ikona vykreslená před textem. */
  icon?: React.ReactNode;
  /** Voláno při kliknutí na položku. */
  onClick?: () => void;
  /** Při `true` nelze položku vybrat. @default false */
  disabled?: boolean;
  /** Při `true` se položka zobrazí červeně (nebezpečná akce). @default false */
  danger?: boolean;
  /** Při `true` se místo položky vykreslí oddělovací čára. @default false */
  divider?: boolean;
  /** Text kategorie — zobrazí se jako malý nadpis sekce (uppercase label). */
  category?: string;
  /** Klávesová zkratka nebo jiný obsah zobrazený vpravo (např. '⌘S', badge). */
  shortcut?: React.ReactNode;
  /** Obsah vpravo za popiskem (badge, tečka, počet). Zobrazí se i u položek se `subItems`. */
  suffix?: React.ReactNode;
  /** Při `true` se dropdown po kliknutí nezavře. Pro toggle položky. @default false */
  keepOpenOnClick?: boolean;
  /** Kaskádové submenu. Když nastaveno, klik/hover otevře submenu místo zavření. */
  subItems?: DropdownMenuItem[];
  /**
   * Vykreslí `label` bez paddingu a hoveru položky (plně vlastní řádek).
   * Výchozí je ReactNode label vykreslen se stejným paddingem jako text.
   * @default false
   */
  unstyled?: boolean;
}

export interface DropdownMenuProps {
  /** Spouštěcí element (tlačítko apod.). */
  trigger: React.ReactNode;
  /** Seznam položek nabídky. */
  items: DropdownMenuItem[];
  /**
   * Pozice rozbalovací nabídky vůči triggeru.
   * `bottom-*` otevírá pod trigger, `top-*` nad něj; `-left` / `-right` = zarovnání okraje.
   * @default 'bottom-left'
   */
  position?: DropdownMenuPosition;
  /**
   * Zarovnání nabídky k triggeru podél vodorovné osy. Přepíše zarovnání
   * z `position` (`-left` = `'start'`, `-right` = `'end'`).
   */
  align?: 'start' | 'center' | 'end';
  /**
   * Mezera mezi triggerem a nabídkou v px.
   * @default 6
   */
  offset?: number;
  /**
   * Když se nabídka na zvolené straně nevejde, otočí se na protilehlou.
   * @default true
   */
  autoFlip?: boolean;
  /** Otevřít nabídku pravým kliknutím místo levým. @default false */
  triggerOnRightClick?: boolean;
  /** Řízený stav otevření. Když zadáno, kit stav sám nemění a volá jen `onOpenChange`. */
  open?: boolean;
  /** Výchozí stav pro neřízený režim. @default false */
  defaultOpen?: boolean;
  /** Voláno při požadavku na otevření / zavření. */
  onOpenChange?: (open: boolean) => void;
  /** Dodatečná CSS třída pro obalový element. */
  className?: string;
  /** Další inline styly pro obalový element. */
  style?: React.CSSProperties;
}

// ─── SubMenu (internal) ─────────────────────────────────────────────────────

const SubMenu: React.FC<{
  items: DropdownMenuItem[];
  parentRef: React.RefObject<HTMLDivElement | null>;
  itemIndex: number;
  theme: 'dark' | 'light';
  onClose: () => void;
}> = ({ items, parentRef, itemIndex, theme, onClose }) => {
  const t = tokens[theme];
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ top: 0, left: 0 });
  const [hlIdx, setHlIdx] = useState(-1);
  const parentOverlay = useContext(OverlayContext);

  useEffect(() => {
    if (!parentRef.current) return;
    // Find the item element by index
    const parent = parentRef.current;
    const itemEl = parent.querySelectorAll('[role="menuitem"]')[itemIndex] as HTMLElement | undefined;
    if (!itemEl) return;

    const itemRect = itemEl.getBoundingClientRect();
    const subWidth = ref.current?.offsetWidth ?? 180;
    const spaceRight = window.innerWidth - itemRect.right - 4;

    setPos({
      top: itemRect.top,
      left: spaceRight >= subWidth ? itemRect.right + 4 : itemRect.left - subWidth - 4,
    });
  }, [parentRef, itemIndex]);

  return createPortal(
    <div
      ref={ref}
      role="menu"
      style={{
        position: 'fixed',
        top: pos.top,
        left: pos.left,
        minWidth: '160px',
        backgroundColor: t.dropdownBg,
        border: `1px solid ${t.dropdownBorder}`,
        borderRadius: '12px',
        boxShadow: t.shadow,
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        zIndex: (parentOverlay?.zIndex ?? 99999) + 1,
        overflow: 'hidden',
        boxSizing: 'border-box',
        padding: '6px',
      }}
      onMouseLeave={() => setHlIdx(-1)}
    >
      {items.map((item, idx) => {
        if (item.divider) return <div key={idx} role="separator" style={{ height: '1px', backgroundColor: t.divider, margin: '4px 6px' }} />;
        if (item.category) return <div key={idx} style={{ fontFamily: "var(--sm-ui-font-display, 'Zalando Sans Expanded', sans-serif)", fontSize: '10px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.03em', color: t.textDisabled, padding: `${idx > 0 ? '10px' : '6px'} 10px 4px`, userSelect: 'none' }}>{item.category}</div>;

        const isDanger = item.danger;
        const isDisabled = item.disabled;
        const isHighlighted = idx === hlIdx;
        const textColor = isDisabled ? t.textDisabled : isDanger ? t.dangerText : t.text;
        const hoverBg = isDanger ? t.dangerHover : t.hoverBg;

        return (
          <div
            key={idx}
            role="menuitem"
            style={{
              display: 'flex', alignItems: 'center', gap: '10px', padding: '9px 10px',
              borderRadius: '6px', fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)", fontSize: '14px',
              fontWeight: 400, lineHeight: 'normal', color: textColor,
              backgroundColor: isHighlighted ? hoverBg : 'transparent',
              cursor: isDisabled ? 'not-allowed' : 'pointer', opacity: isDisabled ? 0.5 : 1,
              transition: 'background-color 0.12s ease', userSelect: 'none',
            }}
            onClick={() => { if (!isDisabled) { item.onClick?.(); onClose(); } }}
            onMouseEnter={() => { if (!isDisabled) setHlIdx(idx); }}
          >
            {item.icon && <span style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>{item.icon}</span>}
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1 }}>{item.label}</span>
            {item.suffix && <span style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>{item.suffix}</span>}
            {item.shortcut && <span style={{ fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)", fontSize: '11px', color: t.textDisabled, flexShrink: 0, marginLeft: 'auto', paddingLeft: '16px' }}>{item.shortcut}</span>}
          </div>
        );
      })}
    </div>,
    document.body,
  );
};

// ─── DropdownMenu ───────────────────────────────────────────────────────────

/**
 * Rozbalovací nabídka dle SM-UI design systému.
 *
 * Otevírá se kliknutím na trigger element, zavírá se kliknutím
 * mimo nebo klávesou Escape. Používá React portál
 * s chytrým pozicováním (otočí se na druhou stranu, pokud není místo).
 *
 * @example
 * ```tsx
 * <DropdownMenu
 *   trigger={<Button>Akce</Button>}
 *   items={[
 *     { label: 'Upravit', onClick: () => {} },
 *     { label: 'Duplikovat', onClick: () => {} },
 *     { divider: true, label: '' },
 *     { label: 'Smazat', danger: true, onClick: () => {} },
 *   ]}
 * />
 * ```
 */
export const DropdownMenu: React.FC<DropdownMenuProps> = ({
  trigger,
  items,
  position = 'bottom-left',
  align,
  offset = GAP,
  autoFlip = true,
  triggerOnRightClick = false,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  className,
  style,
}) => {
  const theme = useTheme();
  const t = tokens[theme];
  const reducedMotion = useReducedMotion();
  const duration = reducedMotion ? 0 : ANIM_DURATION;

  const triggerRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isControlled = controlledOpen !== undefined;
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const open = isControlled ? controlledOpen : internalOpen;

  const [visible, setVisible] = useState(open);
  const [animState, setAnimState] = useState<'idle' | 'opening' | 'open' | 'closing'>(open ? 'open' : 'idle');
  const [dropdownPos, setDropdownPos] = useState<{
    top: number;
    left: number;
    openAbove: boolean;
  }>({ top: 0, left: 0, openAbove: position.startsWith('top') });
  const [highlightIndex, setHighlightIndex] = useState(-1);
  const [openSubmenu, setOpenSubmenu] = useState<number | null>(null);
  const submenuTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // ── Open / close ────────────────────────────────────────────────────────

  const setOpenState = useCallback((next: boolean) => {
    if (!isControlled) setInternalOpen(next);
    onOpenChange?.(next);
  }, [isControlled, onOpenChange]);

  const doOpen = useCallback(() => setOpenState(true), [setOpenState]);
  const doClose = useCallback(() => setOpenState(false), [setOpenState]);

  const { zIndex, contextValue, contains } = useOverlay({
    open,
    kind: 'popover',
    onEscape: doClose,
    getNodes: () => [triggerRef.current, dropdownRef.current],
  });

  useEffect(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = undefined;
    }
    if (open) {
      setVisible(true);
      setAnimState('opening');
      setHighlightIndex(-1);
      const raf = requestAnimationFrame(() => {
        requestAnimationFrame(() => setAnimState('open'));
      });
      return () => cancelAnimationFrame(raf);
    }
    if (visible) {
      setAnimState('closing');
      setOpenSubmenu(null);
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

  // ── Position the portal dropdown ────────────────────────────────────────

  const updatePosition = useCallback(() => {
    if (!triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const dropdownHeight = dropdownRef.current?.offsetHeight ?? 200;
    const dropdownWidth = dropdownRef.current?.offsetWidth ?? 200;
    const spaceBelow = window.innerHeight - rect.bottom - offset;
    const spaceAbove = rect.top - offset;

    const wantAbove = position.startsWith('top');
    let openAbove = wantAbove;
    if (autoFlip) {
      if (wantAbove && spaceAbove < dropdownHeight && spaceBelow > spaceAbove) openAbove = false;
      if (!wantAbove && spaceBelow < dropdownHeight && spaceAbove > spaceBelow) openAbove = true;
    }

    const effAlign = align ?? (position.endsWith('right') ? 'end' : 'start');
    let left: number;
    if (effAlign === 'end') {
      left = rect.right - dropdownWidth;
    } else if (effAlign === 'center') {
      left = rect.left + rect.width / 2 - dropdownWidth / 2;
    } else {
      left = rect.left;
    }
    // Clamp do viewportu
    left = Math.max(4, Math.min(left, window.innerWidth - dropdownWidth - 4));

    setDropdownPos({
      top: openAbove ? rect.top - offset : rect.bottom + offset,
      left,
      openAbove,
    });
  }, [position, align, offset, autoFlip]);

  useIsomorphicLayoutEffect(() => {
    if (!visible) return;
    updatePosition();
    window.addEventListener('scroll', updatePosition, true);
    window.addEventListener('resize', updatePosition);
    return () => {
      window.removeEventListener('scroll', updatePosition, true);
      window.removeEventListener('resize', updatePosition);
    };
  }, [visible, updatePosition]);

  // ── Close on outside click ──────────────────────────────────────────────

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (!contains(e.target)) doClose();
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open, doClose, contains]);

  // ── Keyboard ────────────────────────────────────────────────────────────

  useEffect(() => {
    if (!open) return;
    const actionableItems = items
      .map((item, idx) => ({ item, idx }))
      .filter(({ item }) => !item.divider && !item.category && !item.disabled && !(item.unstyled && !item.onClick));

    const handler = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowDown': {
          e.preventDefault();
          const currentActionIdx = actionableItems.findIndex(({ idx }) => idx === highlightIndex);
          const next = currentActionIdx < actionableItems.length - 1 ? currentActionIdx + 1 : 0;
          setHighlightIndex(actionableItems[next]?.idx ?? -1);
          break;
        }
        case 'ArrowUp': {
          e.preventDefault();
          const currentActionIdx = actionableItems.findIndex(({ idx }) => idx === highlightIndex);
          const prev = currentActionIdx > 0 ? currentActionIdx - 1 : actionableItems.length - 1;
          setHighlightIndex(actionableItems[prev]?.idx ?? -1);
          break;
        }
        case 'Enter':
        case ' ':
          if (highlightIndex >= 0) {
            e.preventDefault();
            const item = items[highlightIndex];
            if (item && !item.divider && !item.disabled) {
              item.onClick?.();
              if (!item.keepOpenOnClick) doClose();
            }
          }
          break;
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [open, highlightIndex, items, doClose]);

  // ── Animation styles ────────────────────────────────────────────────────

  const getDropdownAnimStyle = (): React.CSSProperties => {
    const above = dropdownPos.openAbove;
    const slideIn = above ? 'translateY(8px)' : 'translateY(-8px)';
    const slideOut = above ? 'translateY(6px)' : 'translateY(-6px)';
    const base: React.CSSProperties = {
      transition: duration
        ? `opacity ${duration}ms cubic-bezier(0.16, 1, 0.3, 1), transform ${duration}ms cubic-bezier(0.16, 1, 0.3, 1)`
        : 'none',
    };
    if (animState === 'opening' || animState === 'idle') {
      return { ...base, opacity: 0, transform: `${slideIn} scale(0.97)` };
    }
    if (animState === 'open') {
      return { ...base, opacity: 1, transform: 'translateY(0) scale(1)' };
    }
    return { ...base, opacity: 0, transform: `${slideOut} scale(0.98)`, pointerEvents: 'none' };
  };

  // ── Dropdown portal ─────────────────────────────────────────────────────

  const dropdown = visible
    ? createPortal(
        <OverlayContext.Provider value={contextValue}>
        <div
          ref={dropdownRef}
          role="menu"
          style={{
            position: 'fixed',
            ...(dropdownPos.openAbove
              ? { bottom: window.innerHeight - dropdownPos.top, left: dropdownPos.left }
              : { top: dropdownPos.top, left: dropdownPos.left }),
            minWidth: '180px',
            maxWidth: 'calc(100vw - 8px)',
            backgroundColor: t.dropdownBg,
            border: `1px solid ${t.dropdownBorder}`,
            borderRadius: '12px',
            boxShadow: t.shadow,
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            zIndex,
            overflow: 'hidden',
            boxSizing: 'border-box',
            padding: '6px',
            transformOrigin: dropdownPos.openAbove ? 'bottom center' : 'top center',
            ...getDropdownAnimStyle(),
          }}
        >
          {items.map((item, idx) => {
            if (item.category) {
              return (
                <div
                  key={idx}
                  style={{
                    fontFamily: "var(--sm-ui-font-display, 'Zalando Sans Expanded', sans-serif)",
                    fontSize: '10px',
                    fontWeight: 500,
                    textTransform: 'uppercase',
                    letterSpacing: '0.03em',
                    color: t.textDisabled,
                    padding: `${idx > 0 ? '10px' : '6px'} 10px 4px`,
                    userSelect: 'none',
                  }}
                >
                  {item.category}
                </div>
              );
            }

            if (item.divider) {
              return (
                <div
                  key={idx}
                  role="separator"
                  style={{
                    height: '1px',
                    backgroundColor: t.divider,
                    margin: '4px 6px',
                  }}
                />
              );
            }

            const isDanger = item.danger;
            const isDisabled = item.disabled;
            const isHighlighted = idx === highlightIndex;
            const isCustomNode = typeof item.label !== 'string';
            const textColor = isDisabled
              ? t.textDisabled
              : isDanger
                ? t.dangerText
                : t.text;
            const hoverBg = isDanger ? t.dangerHover : t.hoverBg;

            // Plně vlastní řádek — bez paddingu, hoveru a zavření
            if (item.unstyled) {
              return (
                <div
                  key={idx}
                  role={item.onClick ? 'menuitem' : undefined}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    borderRadius: '6px',
                    fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
                    fontSize: '14px',
                    fontWeight: 400,
                    lineHeight: 'normal',
                    color: t.text,
                    userSelect: 'none',
                    cursor: item.onClick ? 'pointer' : undefined,
                  }}
                  onClick={item.onClick ? () => { item.onClick?.(); if (!item.keepOpenOnClick) doClose(); } : undefined}
                >
                  {item.label}
                </div>
              );
            }

            return (
              <div
                key={idx}
                role="menuitem"
                aria-disabled={isDisabled}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '9px 10px',
                  borderRadius: '6px',
                  fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
                  fontSize: '14px',
                  fontWeight: 400,
                  lineHeight: 'normal',
                  color: textColor,
                  backgroundColor: isHighlighted ? hoverBg : 'transparent',
                  cursor: isDisabled ? 'not-allowed' : 'pointer',
                  opacity: isDisabled ? 0.5 : 1,
                  transition: 'background-color 0.12s ease',
                  userSelect: 'none',
                }}
                onClick={() => {
                  if (isDisabled) return;
                  if (item.subItems) {
                    setOpenSubmenu(openSubmenu === idx ? null : idx);
                    return;
                  }
                  item.onClick?.();
                  if (!item.keepOpenOnClick) doClose();
                }}
                onMouseEnter={() => {
                  if (!isDisabled) setHighlightIndex(idx);
                  if (item.subItems) {
                    if (submenuTimerRef.current) clearTimeout(submenuTimerRef.current);
                    submenuTimerRef.current = setTimeout(() => setOpenSubmenu(idx), 300);
                  } else {
                    if (submenuTimerRef.current) clearTimeout(submenuTimerRef.current);
                    setOpenSubmenu(null);
                  }
                }}
                onMouseLeave={() => {
                  setHighlightIndex(-1);
                  if (item.subItems && submenuTimerRef.current) {
                    clearTimeout(submenuTimerRef.current);
                  }
                }}
              >
                {item.icon && (
                  <span style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
                    {item.icon}
                  </span>
                )}
                {isCustomNode ? (
                  <span style={{ display: 'flex', alignItems: 'center', flex: 1, minWidth: 0 }}>
                    {item.label}
                  </span>
                ) : (
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1 }}>
                    {item.label}
                  </span>
                )}
                {item.suffix && (
                  <span style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
                    {item.suffix}
                  </span>
                )}
                {item.shortcut && !item.subItems && (
                  <span style={{
                    fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
                    fontSize: '11px',
                    color: t.textDisabled,
                    flexShrink: 0,
                    marginLeft: 'auto',
                    paddingLeft: '16px',
                    display: 'flex',
                    alignItems: 'center',
                  }}>
                    {item.shortcut}
                  </span>
                )}
                {item.subItems && (
                  <CaretRightIcon size={12} color={t.textDisabled} style={{ flexShrink: 0, marginLeft: 'auto' }} />
                )}
                {/* Submenu portal */}
                {item.subItems && openSubmenu === idx && (
                  <SubMenu items={item.subItems} parentRef={dropdownRef} itemIndex={idx} theme={theme} onClose={doClose} />
                )}
              </div>
            );
          })}
        </div>
        </OverlayContext.Provider>,
        document.body
      )
    : null;

  const toggle = () => {
    if (open) doClose();
    else doOpen();
  };

  return (
    <div
      className={className}
      style={{ display: 'inline-flex', position: 'relative', ...style }}
    >
      {/* Capture fáze: vlastní onClick triggeru (i se stopPropagation) otevření nezablokuje */}
      <div
        ref={triggerRef}
        onClickCapture={triggerOnRightClick ? undefined : toggle}
        onContextMenu={triggerOnRightClick ? (e) => {
          e.preventDefault();
          toggle();
        } : undefined}
        style={{ display: 'inline-flex', cursor: 'pointer' }}
      >
        {trigger}
      </div>
      {dropdown}
    </div>
  );
};

DropdownMenu.displayName = 'DropdownMenu';
