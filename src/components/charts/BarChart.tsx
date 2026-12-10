import React, { useId, useState } from 'react';
import { useTheme } from '../../hooks/useTheme';
import {
  ChartSeries, LegendPosition, chartTokens, seriesColor, useChartWidth, useMounted,
  ChartLegend, ChartTooltip, ChartEmpty, TooltipRow, LegendItem, FONT, ANIM_MS, ANIM_EASING,
} from './chartShared';
import { niceScale, linearTicks, seriesExtent, stackedExtent, formatNumber } from './chartUtils';

export interface BarSeries extends Omit<ChartSeries, 'color'> {
  /**
   * Series color. A string colors the whole series; a function
   * `(value, index, category) => string` colors each bar individually.
   * Defaults to the palette by position (the legend uses the palette color for function colors).
   */
  color?: string | ((value: number, index: number, category: string) => string);
}

export interface BarChartProps {
  /** One or more data series, each aligned to `categories`. */
  series: BarSeries[];
  /** Category labels. */
  categories: string[];
  /** Chart height in px. @default 260 */
  height?: number;
  /** Explicit width in px. When omitted the chart fills its container (responsive). */
  width?: number;
  /** Bar direction. @default 'vertical' */
  orientation?: 'vertical' | 'horizontal';
  /** Stack series instead of grouping them side by side. @default false */
  stacked?: boolean;
  /** Show grid lines on the value axis. @default true */
  showGrid?: boolean;
  /** Show category-axis labels. @default true */
  showCategoryAxis?: boolean;
  /** Show value-axis labels. @default true */
  showValueAxis?: boolean;
  /** Show hover tooltip. @default true */
  showTooltip?: boolean;
  /** Print the value on top of each bar. @default false */
  showValues?: boolean;
  /** Legend position. @default 'top' for >1 series, jinak 'none' */
  legend?: LegendPosition;
  /** Fixed value domain `[min, max]`. Defaults to a "nice" auto range including 0. */
  valueDomain?: [number, number];
  /** Approximate number of value-axis ticks. @default 5 */
  valueTickCount?: number;
  /** Corner radius of bars. @default 4 */
  barRadius?: number;
  /** Max thickness of a single bar (group) in px. */
  maxBarSize?: number;
  /** Animate the grow-in on mount. @default true */
  animate?: boolean;
  /** Format value-axis / tooltip numbers. @default toLocaleString */
  valueFormat?: (value: number) => string;
  /** Plot margins (px). */
  margin?: { top?: number; right?: number; bottom?: number; left?: number };
  /** Called when a bar is clicked. */
  onBarClick?: (info: { category: string; categoryIndex: number; series: string; value: number }) => void;
  /** Accessible label for the chart. */
  ariaLabel?: string;
  /** Další inline styly pro obal. */
  style?: React.CSSProperties;
  /** Dodatečná CSS třída pro obal. */
  className?: string;
}

/**
 * Sloupcový graf (SVG, bez závislostí) dle SM-UI design systému.
 *
 * Vertikální i horizontální orientace, seskupené (grouped) i skládané (stacked)
 * série, mřížka, osy, hover tooltip, legenda, grow-in animace a tmavý / světlý režim.
 *
 * @example
 * ```tsx
 * <BarChart
 *   categories={['Q1', 'Q2', 'Q3', 'Q4']}
 *   series={[{ name: 'Tržby', data: [120, 200, 150, 280] }]}
 * />
 *
 * <BarChart
 *   stacked
 *   categories={['Po', 'Út', 'St']}
 *   series={[{ name: 'Web', data: [10, 20, 15] }, { name: 'App', data: [5, 8, 12] }]}
 * />
 * ```
 */
export const BarChart: React.FC<BarChartProps> = ({
  series,
  categories,
  height = 260,
  width,
  orientation = 'vertical',
  stacked = false,
  showGrid = true,
  showCategoryAxis = true,
  showValueAxis = true,
  showTooltip = true,
  showValues = false,
  legend,
  valueDomain,
  valueTickCount = 5,
  barRadius = 4,
  maxBarSize,
  animate = true,
  valueFormat = formatNumber,
  margin,
  onBarClick,
  ariaLabel,
  style,
  className,
}) => {
  const t = chartTokens[useTheme()];
  const [ref, measuredWidth] = useChartWidth(width);
  const mounted = useMounted(animate);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const clipId = useId();

  const vertical = orientation === 'vertical';
  const legendPos: LegendPosition = legend ?? (series.length > 1 ? 'top' : 'none');
  const m = { top: 12, right: 16, bottom: 24, left: vertical ? 44 : 72, ...margin };
  const w = measuredWidth;
  const n = categories.length;

  const hasData = series.length > 0 && n > 0 && series.some((s) => s.data.length > 0);
  const legendItems: LegendItem[] = series.map((s, i) => ({ name: s.name, color: seriesColor(typeof s.color === 'string' ? s.color : undefined, i) }));
  const barColor = (s: BarSeries, si: number, v: number, ci: number) =>
    typeof s.color === 'function' ? s.color(v, ci, categories[ci]) : seriesColor(s.color, si);

  const content = (() => {
    if (!hasData) return <ChartEmpty height={height} text="Žádná data" />;
    if (w === 0) return <div style={{ height }} />;

    const plotW = Math.max(0, w - m.left - m.right);
    const plotH = Math.max(0, height - m.top - m.bottom);

    // Cross axis = categories, main axis = values.
    const crossPlot = vertical ? plotW : plotH;
    const crossOffset = vertical ? m.left : m.top;
    const mainPlot = vertical ? plotH : plotW;
    const mainOffset = vertical ? m.top : m.left;

    const [eMin, eMax] = stacked ? stackedExtent(series, n) : seriesExtent(series);
    const scale = valueDomain
      ? { min: valueDomain[0], max: valueDomain[1], ticks: linearTicks(valueDomain[0], valueDomain[1], valueTickCount) }
      : niceScale(eMin, eMax, valueTickCount);

    // value -> pixel position along the main axis (from its container origin).
    const span = scale.max - scale.min || 1;
    const valuePos = (v: number) =>
      vertical
        ? mainOffset + (1 - (v - scale.min) / span) * mainPlot
        : mainOffset + ((v - scale.min) / span) * mainPlot;
    const zeroPos = valuePos(Math.max(scale.min, Math.min(scale.max, 0)));

    const band = crossPlot / n;
    const groupPad = 0.28;
    let groupSize = band * (1 - groupPad);
    if (maxBarSize && groupSize > maxBarSize) groupSize = maxBarSize;
    const groupStartInBand = (band - groupSize) / 2;
    const subCount = stacked ? 1 : series.length;
    const subSize = groupSize / subCount;

    interface Bar { x: number; y: number; width: number; height: number; color: string; positive: boolean; }
    const bars: Bar[] = [];

    for (let ci = 0; ci < n; ci++) {
      const bandStart = crossOffset + ci * band + groupStartInBand;
      let posAcc = 0;
      let negAcc = 0;
      series.forEach((s, si) => {
        const v = s.data[ci] ?? 0;
        const color = barColor(s, si, v, ci);
        let crossA: number; // start along cross axis
        let mainA: number;   // pixel for value start
        let mainB: number;   // pixel for value end

        if (stacked) {
          crossA = bandStart;
          const base = v >= 0 ? posAcc : negAcc;
          const tip = base + v;
          mainA = valuePos(base);
          mainB = valuePos(tip);
          if (v >= 0) posAcc = tip; else negAcc = tip;
        } else {
          crossA = bandStart + si * subSize;
          mainA = zeroPos;
          mainB = valuePos(v);
        }

        const crossSize = stacked ? groupSize : subSize;
        const mainStart = Math.min(mainA, mainB);
        const mainLen = Math.abs(mainB - mainA);

        bars.push(
          vertical
            ? { x: crossA, y: mainStart, width: crossSize, height: mainLen, color, positive: v >= 0 }
            : { x: mainStart, y: crossA, width: mainLen, height: crossSize, color, positive: v >= 0 },
        );
      });
    }

    const tooltipRows: TooltipRow[] = activeIndex == null ? [] : series.map((s, i) => ({
      color: barColor(s, i, s.data[activeIndex] ?? 0, activeIndex),
      name: s.name,
      value: valueFormat(s.data[activeIndex] ?? 0),
    }));
    const bandCenter = (i: number) => crossOffset + i * band + band / 2;

    return (
      <div style={{ position: 'relative' }}>
        <svg
          width={w}
          height={height}
          viewBox={`0 0 ${w} ${height}`}
          role="img"
          aria-label={ariaLabel ?? `Sloupcový graf, ${series.length} sérií`}
        >
          {/* Grid + value-axis labels */}
          {scale.ticks.map((tick) => {
            const p = valuePos(tick);
            return (
              <g key={tick}>
                {showGrid && (
                  vertical
                    ? <line x1={m.left} y1={p} x2={m.left + plotW} y2={p} stroke={t.gridLine} strokeWidth={1} />
                    : <line x1={p} y1={m.top} x2={p} y2={m.top + plotH} stroke={t.gridLine} strokeWidth={1} />
                )}
                {showValueAxis && (
                  vertical
                    ? <text x={m.left - 8} y={p} textAnchor="end" dominantBaseline="middle" style={{ fontFamily: FONT }} fontSize={11} fill={t.axisText}>{valueFormat(tick)}</text>
                    : <text x={p} y={m.top + plotH + 16} textAnchor="middle" style={{ fontFamily: FONT }} fontSize={11} fill={t.axisText}>{valueFormat(tick)}</text>
                )}
              </g>
            );
          })}

          {/* Category-axis labels */}
          {showCategoryAxis && categories.map((cat, i) => (
            vertical
              ? <text key={i} x={bandCenter(i)} y={m.top + plotH + 16} textAnchor="middle" style={{ fontFamily: FONT }} fontSize={11} fill={t.axisText}>{cat}</text>
              : <text key={i} x={m.left - 8} y={bandCenter(i)} textAnchor="end" dominantBaseline="middle" style={{ fontFamily: FONT }} fontSize={11} fill={t.axisText}>{cat}</text>
          ))}

          <defs>
            <clipPath id={clipId}>
              <rect x={m.left} y={m.top} width={plotW} height={plotH} />
            </clipPath>
          </defs>

          {/* Bars (clipped to the plot so an explicit domain can't overflow) */}
          <g clipPath={`url(#${clipId})`}>
            {bars.map((b, i) => (
              <rect
                key={i}
                x={b.x}
                y={b.y}
                width={b.width}
                height={b.height}
                rx={Math.min(barRadius, b.width / 2, b.height / 2)}
                fill={b.color}
                style={{
                  transformBox: 'fill-box',
                  transformOrigin: vertical ? (b.positive ? 'bottom' : 'top') : (b.positive ? 'left' : 'right'),
                  transform: mounted ? 'scale(1)' : (vertical ? 'scaleY(0)' : 'scaleX(0)'),
                  transition: animate ? `transform ${ANIM_MS}ms ${ANIM_EASING}` : undefined,
                }}
              />
            ))}
          </g>

          {/* Value labels (offset outward from the bar tip, sign-aware) */}
          {showValues && !stacked && series.length === 1 && series[0].data.map((v, i) => (
            vertical
              ? <text key={i} x={bandCenter(i)} y={v >= 0 ? valuePos(v) - 6 : valuePos(v) + 14} textAnchor="middle" fontSize={11} fontWeight={600} fill={t.label} opacity={mounted ? 1 : 0} style={{ fontFamily: FONT, transition: animate ? `opacity ${ANIM_MS}ms ${ANIM_EASING}` : undefined }}>{valueFormat(v)}</text>
              : <text key={i} x={v >= 0 ? valuePos(v) + 6 : valuePos(v) - 6} y={bandCenter(i)} textAnchor={v >= 0 ? 'start' : 'end'} dominantBaseline="middle" fontSize={11} fontWeight={600} fill={t.label} opacity={mounted ? 1 : 0} style={{ fontFamily: FONT, transition: animate ? `opacity ${ANIM_MS}ms ${ANIM_EASING}` : undefined }}>{valueFormat(v)}</text>
          ))}

          {/* Per-category hover overlays */}
          {showTooltip && categories.map((_, i) => (
            vertical
              ? <rect key={i} x={crossOffset + i * band} y={m.top} width={band} height={plotH} fill="transparent" onMouseEnter={() => setActiveIndex(i)} onMouseLeave={() => setActiveIndex(null)} onClick={onBarClick ? () => onBarClick({ category: categories[i], categoryIndex: i, series: series[0]?.name ?? '', value: series[0]?.data[i] ?? 0 }) : undefined} style={{ cursor: onBarClick ? 'pointer' : 'default' }} />
              : <rect key={i} x={m.left} y={crossOffset + i * band} width={plotW} height={band} fill="transparent" onMouseEnter={() => setActiveIndex(i)} onMouseLeave={() => setActiveIndex(null)} onClick={onBarClick ? () => onBarClick({ category: categories[i], categoryIndex: i, series: series[0]?.name ?? '', value: series[0]?.data[i] ?? 0 }) : undefined} style={{ cursor: onBarClick ? 'pointer' : 'default' }} />
          ))}
        </svg>

        {showTooltip && activeIndex != null && (
          <ChartTooltip
            x={vertical ? bandCenter(activeIndex) : plotW / 2 + m.left}
            y={vertical ? m.top : bandCenter(activeIndex)}
            title={categories[activeIndex]}
            rows={tooltipRows}
            containerWidth={w}
          />
        )}
      </div>
    );
  })();

  return (
    <div ref={ref} className={className} style={{ width: width ?? '100%', ...style }}>
      {legendPos === 'top' && <ChartLegend items={legendItems} position="top" />}
      {content}
      {legendPos === 'bottom' && <ChartLegend items={legendItems} position="bottom" />}
    </div>
  );
};

BarChart.displayName = 'BarChart';
