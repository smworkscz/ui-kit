import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { Card } from '../Card/Card';
import { useIsomorphicLayoutEffect } from '../../utils/isomorphicLayoutEffect';

// ─── Types ───────────────────────────────────────────────────────────────────

/** Počet sloupců podle šířky kontejneru: `md` od 640px, `lg` od 1024px. */
export interface ResponsiveColSpan {
  /** Základ (úzký kontejner). Bez hodnoty zabere celý řádek. */
  base?: number;
  /** Šířka kontejneru od 640px. */
  md?: number;
  /** Šířka kontejneru od 1024px. */
  lg?: number;
}

export type WidgetColSpan = number | ResponsiveColSpan;

export interface WidgetGridProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Počet sloupců mřížky. @default 12 */
  columns?: number;
  /** Mezera mezi widgety v px. @default 16 */
  gap?: number;
  /** Minimální výška řádku v px (řádek může růst podle obsahu). Bez hodnoty se řádky přizpůsobí obsahu a `rowSpan` je jen rezerva. */
  rowHeight?: number;
  /** Widgety (`WidgetGrid.Item` / `Widget`). */
  children?: React.ReactNode;
}

export interface WidgetProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Počet sloupců, přes které se widget roztáhne, případně objekt `{ base, md, lg }` podle šířky kontejneru. @default počet sloupců mřížky (celý řádek) */
  colSpan?: WidgetColSpan;
  /** Počet řádků, přes které se widget roztáhne. @default 1 */
  rowSpan?: number;
  /** Nadpis widgetu v záhlaví. */
  title?: React.ReactNode;
  /** Podnadpis widgetu. */
  subtitle?: React.ReactNode;
  /** Akce vpravo v záhlaví (odkaz, tlačítko, badge). */
  actions?: React.ReactNode;
  /** Odsazení obsahu. @default 'md' */
  padding?: 'none' | 'sm' | 'md' | 'lg';
  /** Zobrazí rámeček widgetu. @default true */
  bordered?: boolean;
}

// ─── Context ─────────────────────────────────────────────────────────────────

const BP_MD = 640;
const BP_LG = 1024;

const GridContext = createContext<{ width: number; columns: number }>({ width: 0, columns: 12 });

const resolveSpan = (span: WidgetColSpan | undefined, width: number, columns: number): number => {
  let v: number | undefined;
  if (typeof span === 'number') v = span;
  else if (span) {
    v = span.base;
    if (width >= BP_MD && span.md !== undefined) v = span.md;
    if (width >= BP_LG && span.lg !== undefined) v = span.lg;
  }
  if (v === undefined || !Number.isFinite(v)) return columns;
  return Math.min(columns, Math.max(1, Math.round(v)));
};

// ─── Widget ──────────────────────────────────────────────────────────────────

/**
 * Widget v mřížce (`WidgetGrid.Item`). Vykreslí se jako `Card` se záhlavím.
 */
export const Widget: React.FC<WidgetProps> = ({
  colSpan,
  rowSpan = 1,
  title,
  subtitle,
  actions,
  padding = 'md',
  bordered = true,
  children,
  style,
  ...rest
}) => {
  const { width, columns } = useContext(GridContext);
  const span = resolveSpan(colSpan, width, columns);
  return (
    <div
      {...rest}
      style={{
        gridColumn: `span ${span}`,
        gridRow: rowSpan > 1 ? `span ${Math.round(rowSpan)}` : undefined,
        minWidth: 0,
        ...style,
      }}
    >
      <Card
        title={title}
        subtitle={subtitle}
        headerActions={actions}
        padding={padding}
        bordered={bordered}
        style={{ height: '100%', boxSizing: 'border-box' }}
      >
        {children}
      </Card>
    </div>
  );
};
Widget.displayName = 'WidgetGrid.Item';

// ─── WidgetGrid ──────────────────────────────────────────────────────────────

/**
 * Mřížka widgetů pro dashboardy a přehledy. CSS grid se `columns` sloupci;
 * `colSpan` widgetu lze zadat i responzivně podle šířky samotné mřížky.
 *
 * @example
 * ```tsx
 * <WidgetGrid>
 *   <WidgetGrid.Item colSpan={{ base: 12, md: 6, lg: 4 }} title="Tržby">...</WidgetGrid.Item>
 *   <WidgetGrid.Item colSpan={{ base: 12, lg: 8 }} title="Objednávky">...</WidgetGrid.Item>
 * </WidgetGrid>
 * ```
 */
const WidgetGridRoot: React.FC<WidgetGridProps> = ({
  columns = 12,
  gap = 16,
  rowHeight,
  children,
  style,
  ...rest
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useIsomorphicLayoutEffect(() => {
    if (ref.current) setWidth(ref.current.getBoundingClientRect().width);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect.width;
      if (w !== undefined) setWidth(w);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <GridContext.Provider value={{ width, columns }}>
      <div
        {...rest}
        ref={ref}
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
          gap,
          gridAutoRows: rowHeight ? `minmax(${rowHeight}px, auto)` : 'auto',
          ...style,
        }}
      >
        {children}
      </div>
    </GridContext.Provider>
  );
};
WidgetGridRoot.displayName = 'WidgetGrid';

export const WidgetGrid = Object.assign(WidgetGridRoot, { Item: Widget });
