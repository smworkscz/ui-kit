import React, { useRef, useState, useEffect, useCallback } from 'react';
import { useTheme } from '../../hooks/useTheme';
import { controlHeight, controlFontSize } from '../../tokens';
import { mergeRefs } from '../../utils/refs';

// ─── Design tokens ──────────────────────────────────────────────────────────

const tokens = {
  dark: {
    bg: 'rgba(255,255,255,0.06)',
    border: 'rgba(255,255,255,0.08)',
    text: 'rgba(255,255,255,0.55)',
    textHover: 'rgba(255,255,255,0.8)',
    textActive: '#ffffff',  // white on orange indicator
    textDisabled: 'rgba(255,255,255,0.25)',
    indicator: '#FC4F00',
    indicatorBorder: 'rgba(255,255,255,0.05)',
    indicatorShadow: '0 1px 6px rgba(252,79,0,0.3)',
  },
  light: {
    bg: 'rgba(0,0,0,0.04)',
    border: 'rgba(0,0,0,0.06)',
    text: 'rgba(0,0,0,0.45)',
    textHover: 'rgba(0,0,0,0.7)',
    textActive: '#ffffff',  // white on orange indicator
    textDisabled: 'rgba(0,0,0,0.2)',
    indicator: '#FC4F00',
    indicatorBorder: 'rgba(0,0,0,0.03)',
    indicatorShadow: '0 1px 6px rgba(252,79,0,0.2)',
  },
} as const;

// ─── Size config ────────────────────────────────────────────────────────────

const sizeConfig = {
  xs: { padding: 3, itemPaddingX: 8, borderRadius: '6px', itemRadius: '4px' },
  sm: { padding: 3, itemPaddingX: 10, borderRadius: '6px', itemRadius: '4px' },
  md: { padding: 4, itemPaddingX: 14, borderRadius: '8px', itemRadius: '6px' },
  lg: { padding: 4, itemPaddingX: 18, borderRadius: '10px', itemRadius: '7px' },
} as const;

// ─── Types ──────────────────────────────────────────────────────────────────

export type SegmentedControlSize = 'xs' | 'sm' | 'md' | 'lg';

export interface SegmentedControlItem<V extends string = string> {
  /** Unikátní hodnota segmentu. */
  value: V;
  /** Zobrazovaný text. Výchozí: `value`. */
  label?: string;
  /** Ikona zobrazená v segmentu. Může být samostatně nebo s label. */
  icon?: React.ReactNode;
  /** Zakáže tento segment. */
  disabled?: boolean;
}

export interface SegmentedControlProps<V extends string = string>
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'children'> {
  /**
   * Data — pole řetězců nebo objektů `{ value, label?, disabled? }`.
   * Řetězce jsou automaticky převedeny na objekty s `value === label`.
   */
  data: (V | SegmentedControlItem<V>)[];
  /** Aktuálně vybraná hodnota (řízená komponenta). */
  value: V;
  /** Callback volaný při změně výběru. */
  onChange: (value: V) => void;
  /**
   * Velikostní preset (výška 28 / 32 / 36 / 40 px).
   * @default 'md'
   */
  size?: SegmentedControlSize;
  /**
   * Roztáhne komponentu na celou šířku kontejneru.
   * @default false
   */
  fullWidth?: boolean;
  /**
   * Orientace segmentů.
   * @default 'horizontal'
   */
  orientation?: 'horizontal' | 'vertical';
  /**
   * Zakáže celou komponentu.
   * @default false
   */
  disabled?: boolean;
  /** Dodatečná CSS třída. */
  className?: string;
  /** Další inline styly. */
  style?: React.CSSProperties;
}

// ─── SegmentedControl ───────────────────────────────────────────────────────

const SegmentedControlInner = React.forwardRef<HTMLDivElement, SegmentedControlProps<string>>(({
  data,
  value,
  onChange,
  size = 'md',
  fullWidth = false,
  orientation = 'horizontal',
  disabled = false,
  className,
  style,
  ...rest
}, ref) => {
  const theme = useTheme();
  const t = tokens[theme];
  const sc = sizeConfig[size];
  const h = controlHeight[size];
  const itemHeight = h - 2 - sc.padding * 2;

  const isVertical = orientation === 'vertical';

  const items: SegmentedControlItem[] = data.map((d) =>
    typeof d === 'string' ? { value: d, label: d } : d,
  );

  const activeIndex = items.findIndex((item) => item.value === value);

  const containerRef = useRef<HTMLDivElement>(null);
  const segmentRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [indicator, setIndicator] = useState({ left: 0, top: 0, width: 0, height: 0 });

  // offset* ignoruje transformace (scale otevírajícího se Modalu), na rozdíl od getBoundingClientRect
  const updateIndicator = useCallback(() => {
    const activeEl = segmentRefs.current[activeIndex];
    if (!activeEl || activeIndex < 0) return;
    const next = {
      left: activeEl.offsetLeft,
      top: activeEl.offsetTop,
      width: activeEl.offsetWidth,
      height: activeEl.offsetHeight,
    };
    setIndicator((prev) =>
      prev.left === next.left && prev.top === next.top && prev.width === next.width && prev.height === next.height
        ? prev
        : next,
    );
  }, [activeIndex]);

  useEffect(() => {
    updateIndicator();
  }, [updateIndicator, value, data, size, orientation, fullWidth]);

  useEffect(() => {
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(updateIndicator);
    if (containerRef.current) ro.observe(containerRef.current);
    segmentRefs.current.forEach((el) => el && ro.observe(el));
    return () => ro.disconnect();
  }, [updateIndicator, data, size, orientation, fullWidth]);

  return (
    <div
      role="radiogroup"
      {...rest}
      ref={mergeRefs(containerRef, ref)}
      className={className}
      style={{
        position: 'relative',
        display: 'inline-flex',
        width: fullWidth ? '100%' : undefined,
        height: isVertical ? undefined : h,
        flexDirection: isVertical ? 'column' : 'row',
        alignItems: 'stretch',
        backgroundColor: t.bg,
        border: `1px solid ${t.border}`,
        borderRadius: sc.borderRadius,
        padding: sc.padding,
        boxSizing: 'border-box',
        opacity: disabled ? 0.5 : 1,
        cursor: disabled ? 'not-allowed' : undefined,
        ...style,
      }}
    >
      {activeIndex >= 0 && indicator.width > 0 && (
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            boxSizing: 'border-box',
            borderRadius: sc.itemRadius,
            backgroundColor: t.indicator,
            border: `1px solid ${t.indicatorBorder}`,
            boxShadow: t.indicatorShadow,
            transition: `all 180ms cubic-bezier(0.16, 1, 0.3, 1)`,
            pointerEvents: 'none',
            zIndex: 0,
            left: indicator.left,
            top: indicator.top,
            width: indicator.width,
            height: indicator.height,
          }}
        />
      )}

      {items.map((item, idx) => {
        const isActive = item.value === value;
        const isItemDisabled = disabled || item.disabled;

        return (
          <button
            key={item.value}
            ref={(el) => { segmentRefs.current[idx] = el; }}
            type="button"
            role="radio"
            aria-checked={isActive}
            disabled={isItemDisabled}
            onClick={() => {
              if (!isItemDisabled) onChange(item.value);
            }}
            style={{
              position: 'relative',
              zIndex: 1,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              flex: fullWidth ? 1 : undefined,
              boxSizing: 'border-box',
              height: isVertical ? itemHeight : undefined,
              padding: `0 ${sc.itemPaddingX}px`,
              margin: 0,
              border: '0 none',
              borderStyle: 'none',
              outline: 'none',
              borderRadius: sc.itemRadius,
              backgroundColor: 'transparent',
              fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
              fontSize: controlFontSize[size],
              fontWeight: isActive ? 500 : 400,
              color: isItemDisabled
                ? t.textDisabled
                : isActive
                  ? t.textActive
                  : t.text,
              cursor: isItemDisabled ? 'not-allowed' : 'pointer',
              transition: 'color 180ms ease',
              textAlign: 'center',
              whiteSpace: 'nowrap',
              userSelect: 'none',
              lineHeight: 1.2,
            }}
            onMouseEnter={(e) => {
              if (!isItemDisabled && !isActive) {
                e.currentTarget.style.color = t.textHover;
              }
            }}
            onMouseLeave={(e) => {
              if (!isItemDisabled && !isActive) {
                e.currentTarget.style.color = t.text;
              }
            }}
          >
            {item.icon && <span style={{ display: 'inline-flex', alignItems: 'center', flexShrink: 0 }}>{item.icon}</span>}
            {(item.label || (!item.icon && item.value)) && <span>{item.label ?? item.value}</span>}
          </button>
        );
      })}
    </div>
  );
});

/**
 * Segmentovaný přepínač dle SM-UI design systému.
 *
 * Podobný záložkám, ale v kompaktnějším inline formátu
 * s animovaným indikátorem posuvným mezi segmenty. Generický podle hodnot (`V`).
 *
 * @example
 * ```tsx
 * const [view, setView] = useState<'list' | 'grid' | 'table'>('list');
 *
 * <SegmentedControl
 *   data={['list', 'grid', 'table']}
 *   value={view}
 *   onChange={setView}
 * />
 * ```
 */
export const SegmentedControl = SegmentedControlInner as unknown as (<V extends string = string>(
  props: SegmentedControlProps<V> & React.RefAttributes<HTMLDivElement>,
) => React.ReactElement | null) & { displayName?: string };

SegmentedControl.displayName = 'SegmentedControl';
