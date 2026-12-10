import React, { useState } from 'react';
import { useTheme } from '../../hooks/useTheme';
import {
  chartTokens, useChartWidth, useMounted, ChartTooltip, ChartEmpty, FONT, ANIM_MS, ANIM_EASING,
} from './chartShared';
import { formatNumber } from './chartUtils';

export interface HeatmapProps {
  /** Matrix of values, `data[row][column]`. `null` / `undefined` renders an empty cell. */
  data: (number | null | undefined)[][];
  /** Row labels (left axis). */
  rows: string[];
  /** Column labels (top axis). */
  columns: string[];
  /** Base color of the sequential scale (low values are transparent, high values are solid). @default '#FC4F00' */
  color?: string;
  /** Fixed value domain `[min, max]`. Defaults to the min / max of the data. */
  domain?: [number, number];
  /** Height of a single row in px. @default 32 */
  cellHeight?: number;
  /** Gap between cells in px. @default 3 */
  gap?: number;
  /** Corner radius of cells. @default 4 */
  cellRadius?: number;
  /** Print the value inside each cell. @default false */
  showValues?: boolean;
  /** Show hover tooltip. @default true */
  showTooltip?: boolean;
  /** Explicit width in px. When omitted the chart fills its container (responsive). */
  width?: number;
  /** Animate the fade-in on mount. @default true */
  animate?: boolean;
  /** Format cell / tooltip values. @default toLocaleString */
  valueFormat?: (value: number) => string;
  /** Label of the value in the tooltip. @default 'Hodnota' */
  valueLabel?: string;
  /** Called when a cell is clicked. */
  onCellClick?: (info: { row: string; rowIndex: number; column: string; columnIndex: number; value: number | null }) => void;
  /** Accessible label for the chart. */
  ariaLabel?: string;
  /** Další inline styly pro obal. */
  style?: React.CSSProperties;
  /** Dodatečná CSS třída pro obal. */
  className?: string;
}

const MIN_ALPHA = 0.1;

/**
 * Teplotní mapa (SVG, bez závislostí): mřížka řádků x sloupců se sekvenční barevnou
 * škálou z jedné barvy, popisky os, tooltip a title u každé buňky.
 *
 * @example
 * ```tsx
 * <Heatmap
 *   rows={['Po', 'Út', 'St']}
 *   columns={['8h', '12h', '16h']}
 *   data={[[1, 5, 3], [4, 9, 2], [0, 6, 8]]}
 * />
 * ```
 */
export const Heatmap: React.FC<HeatmapProps> = ({
  data,
  rows,
  columns,
  color = '#FC4F00',
  domain,
  cellHeight = 32,
  gap = 3,
  cellRadius = 4,
  showValues = false,
  showTooltip = true,
  width,
  animate = true,
  valueFormat = formatNumber,
  valueLabel = 'Hodnota',
  onCellClick,
  ariaLabel,
  style,
  className,
}) => {
  const t = chartTokens[useTheme()];
  const [ref, w] = useChartWidth(width);
  const mounted = useMounted(animate);
  const [active, setActive] = useState<{ r: number; c: number } | null>(null);

  const nr = rows.length;
  const nc = columns.length;
  const hasData = nr > 0 && nc > 0;

  const content = (() => {
    if (!hasData) return <ChartEmpty height={120} text="Žádná data" />;
    if (w === 0) return <div style={{ height: 120 }} />;

    const labelChars = rows.reduce((mx, r) => Math.max(mx, r.length), 0);
    const left = Math.min(140, Math.max(32, Math.round(labelChars * 6.5) + 12));
    const top = 24;
    const plotW = Math.max(0, w - left);
    const cw = plotW / nc;
    const height = top + nr * cellHeight;

    let min = Infinity;
    let max = -Infinity;
    for (const row of data) for (const v of row) {
      if (v == null || !isFinite(v)) continue;
      if (v < min) min = v;
      if (v > max) max = v;
    }
    const [dMin, dMax] = domain ?? (min === Infinity ? [0, 1] : [min, max]);
    const span = dMax - dMin || 1;
    const ratio = (v: number) => Math.max(0, Math.min(1, (v - dMin) / span));

    const val = (r: number, c: number): number | null => {
      const v = data[r]?.[c];
      return v == null || !isFinite(v) ? null : v;
    };
    const activeValue = active ? val(active.r, active.c) : null;

    return (
      <div style={{ position: 'relative' }}>
        <svg
          width={w}
          height={height}
          viewBox={`0 0 ${w} ${height}`}
          role="img"
          aria-label={ariaLabel ?? `Teplotní mapa, ${nr} řádků, ${nc} sloupců`}
        >
          {columns.map((col, c) => (
            <text key={c} x={left + c * cw + cw / 2} y={top - 8} textAnchor="middle" style={{ fontFamily: FONT }} fontSize={11} fill={t.axisText}>{col}</text>
          ))}
          {rows.map((row, r) => (
            <text key={r} x={left - 8} y={top + r * cellHeight + cellHeight / 2} textAnchor="end" dominantBaseline="middle" style={{ fontFamily: FONT }} fontSize={11} fill={t.axisText}>{row}</text>
          ))}

          {rows.map((row, r) => columns.map((col, c) => {
            const v = val(r, c);
            const x = left + c * cw + gap / 2;
            const y = top + r * cellHeight + gap / 2;
            const cellW = Math.max(0, cw - gap);
            const cellH = Math.max(0, cellHeight - gap);
            const k = v == null ? 0 : ratio(v);
            const isActive = active?.r === r && active?.c === c;
            return (
              <g
                key={`${r}-${c}`}
                onMouseEnter={showTooltip ? () => setActive({ r, c }) : undefined}
                onMouseLeave={showTooltip ? () => setActive(null) : undefined}
                onClick={onCellClick ? () => onCellClick({ row, rowIndex: r, column: col, columnIndex: c, value: v }) : undefined}
                style={{ cursor: onCellClick ? 'pointer' : 'default' }}
              >
                <title>{`${row} / ${col}: ${v == null ? '-' : valueFormat(v)}`}</title>
                <rect
                  x={x}
                  y={y}
                  width={cellW}
                  height={cellH}
                  rx={Math.min(cellRadius, cellW / 2, cellH / 2)}
                  fill={v == null ? t.gridLine : color}
                  fillOpacity={v == null ? 1 : MIN_ALPHA + k * (1 - MIN_ALPHA)}
                  stroke={isActive ? t.label : 'none'}
                  strokeWidth={isActive ? 1.5 : 0}
                  opacity={mounted ? 1 : 0}
                  style={{ transition: animate ? `opacity ${ANIM_MS}ms ${ANIM_EASING} ${(r + c) * 15}ms` : undefined }}
                />
                {showValues && v != null && (
                  <text
                    x={x + cellW / 2}
                    y={y + cellH / 2}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize={11}
                    fontWeight={600}
                    fill={k > 0.6 ? '#ffffff' : t.label}
                    pointerEvents="none"
                    style={{ fontFamily: FONT }}
                  >
                    {valueFormat(v)}
                  </text>
                )}
              </g>
            );
          }))}
        </svg>

        {showTooltip && active && (
          <ChartTooltip
            x={left + active.c * cw + cw / 2}
            y={top + active.r * cellHeight}
            title={`${rows[active.r]} / ${columns[active.c]}`}
            rows={[{ color, name: valueLabel, value: activeValue == null ? '-' : valueFormat(activeValue) }]}
            containerWidth={w}
          />
        )}
      </div>
    );
  })();

  return (
    <div ref={ref} className={className} style={{ width: width ?? '100%', ...style }}>
      {content}
    </div>
  );
};

Heatmap.displayName = 'Heatmap';
