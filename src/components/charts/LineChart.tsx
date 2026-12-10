import React, { useId, useState } from 'react';
import { useTheme } from '../../hooks/useTheme';
import {
  ChartSeries, LegendPosition, chartTokens, seriesColor, useChartWidth, useMounted,
  ChartLegend, ChartTooltip, ChartEmpty, TooltipRow, LegendItem, FONT, ANIM_MS, ANIM_EASING,
} from './chartShared';
import { niceScale, linearTicks, seriesExtent, buildLinePath, buildAreaPath, formatNumber } from './chartUtils';

export interface LineChartProps {
  /** One or more data series, each aligned to `categories`. */
  series: ChartSeries[];
  /** X-axis category labels. */
  categories: string[];
  /** Chart height in px. @default 260 */
  height?: number;
  /** Explicit width in px. When omitted the chart fills its container (responsive). */
  width?: number;
  /** Fill the area under each line. @default false (AreaChart sets true) */
  area?: boolean;
  /** Line interpolation. @default 'smooth' */
  curve?: 'smooth' | 'linear';
  /** Show horizontal grid lines. @default true */
  showGrid?: boolean;
  /** Show the x-axis labels. @default true */
  showXAxis?: boolean;
  /** Show the y-axis labels. @default true */
  showYAxis?: boolean;
  /** Show point markers. @default true */
  showDots?: boolean;
  /** Show hover tooltip. @default true */
  showTooltip?: boolean;
  /** Legend position. @default 'top' for >1 series, jinak 'none' */
  legend?: LegendPosition;
  /** Fixed y domain `[min, max]`. Defaults to a "nice" auto range including 0. */
  yDomain?: [number, number];
  /** Approximate number of y-axis ticks. @default 5 */
  yTickCount?: number;
  /** Line thickness in px. @default 2 */
  strokeWidth?: number;
  /** Area fill opacity. @default 0.15 */
  fillOpacity?: number;
  /** Animate the draw-in on mount. @default true */
  animate?: boolean;
  /** Format y values / tooltip numbers. @default toLocaleString */
  valueFormat?: (value: number) => string;
  /** Plot margins (px). */
  margin?: { top?: number; right?: number; bottom?: number; left?: number };
  /** Called when a point is clicked. */
  onPointClick?: (info: { category: string; categoryIndex: number; series: string; value: number }) => void;
  /** Accessible label for the chart. */
  ariaLabel?: string;
  /** Další inline styly pro obal. */
  style?: React.CSSProperties;
  /** Dodatečná CSS třída pro obal. */
  className?: string;
}

const DEFAULT_MARGIN = { top: 12, right: 16, bottom: 24, left: 44 };
const Y_LABEL_FONT = 11;
const Y_LABEL_GAP = 8;

// Odhad šířky popisku osy Y (11px Zalando Sans ~ 0.6em na znak), aby se levý
// okraj odvodil od nejširšího popisku a "200 ms" se neořízlo na "00 ms".
const estimateTextWidth = (text: string): number => {
  let w = 0;
  for (const ch of text) w += /[0-9]/.test(ch) ? 6.4 : ch === ' ' ? 3 : /[.,:]/.test(ch) ? 3 : /[A-Z]/.test(ch) ? 7.6 : 6;
  return Math.ceil(w);
};

const LineChartBase: React.FC<LineChartProps & { defaultArea: boolean }> = ({
  series,
  categories,
  height = 260,
  width,
  area,
  defaultArea,
  curve = 'smooth',
  showGrid = true,
  showXAxis = true,
  showYAxis = true,
  showDots = true,
  showTooltip = true,
  legend,
  yDomain,
  yTickCount = 5,
  strokeWidth = 2,
  fillOpacity = 0.15,
  animate = true,
  valueFormat = formatNumber,
  margin,
  onPointClick,
  ariaLabel,
  style,
  className,
}) => {
  const t = chartTokens[useTheme()];
  const [ref, measuredWidth] = useChartWidth(width);
  const mounted = useMounted(animate);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const clipId = useId();

  const isArea = area ?? defaultArea;
  const legendPos: LegendPosition = legend ?? (series.length > 1 ? 'top' : 'none');
  const w = measuredWidth;
  const n = categories.length;

  const hasData = series.length > 0 && n > 0 && series.some((s) => s.data.length > 0);

  const legendItems: LegendItem[] = series.map((s, i) => ({ name: s.name, color: seriesColor(s.color, i) }));

  const content = (() => {
    if (!hasData) return <ChartEmpty height={height} text="Žádná data" />;
    if (w === 0) return <div style={{ height }} />; // wait for measurement

    const [dMin, dMax] = seriesExtent(series);
    const scale = yDomain
      ? { min: yDomain[0], max: yDomain[1], ticks: linearTicks(yDomain[0], yDomain[1], yTickCount) }
      : niceScale(dMin, dMax, yTickCount);

    // Levý okraj podle nejširšího popisku osy Y (explicitní margin.left má přednost)
    const autoLeft = showYAxis
      ? Math.max(...scale.ticks.map((tick) => estimateTextWidth(valueFormat(tick)))) + Y_LABEL_GAP + 4
      : 8;
    const m = { ...DEFAULT_MARGIN, left: Math.max(DEFAULT_MARGIN.left, autoLeft), ...margin };

    const plotW = Math.max(0, w - m.left - m.right);
    const plotH = Math.max(0, height - m.top - m.bottom);

    const xPos = (i: number) => m.left + (n <= 1 ? plotW / 2 : (i / (n - 1)) * plotW);
    const yPos = (v: number) =>
      m.top + (scale.max === scale.min ? plotH : (1 - (v - scale.min) / (scale.max - scale.min)) * plotH);
    const baselineY = yPos(Math.max(scale.min, Math.min(scale.max, 0)));

    // Points bound to categories (idx < n) and limited to finite values, so a
    // gap/NaN drops only that point instead of invalidating the whole path.
    const seriesPoints = series.map((s) => {
      const arr: Array<{ idx: number; x: number; y: number }> = [];
      for (let idx = 0; idx < n; idx++) {
        const v = s.data[idx];
        if (!isFinite(v)) continue;
        arr.push({ idx, x: xPos(idx), y: yPos(v) });
      }
      return arr;
    });

    const onMove = (e: React.MouseEvent<SVGRectElement>) => {
      if (!showTooltip || n === 0) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const idx = n <= 1 ? 0 : Math.round((x / plotW) * (n - 1));
      setActiveIndex(Math.max(0, Math.min(n - 1, idx)));
    };

    const tooltipRows: TooltipRow[] = activeIndex == null ? [] : series.map((s, i) => ({
      color: seriesColor(s.color, i),
      name: s.name,
      value: valueFormat(s.data[activeIndex] ?? 0),
    }));

    return (
      <div style={{ position: 'relative' }}>
        <svg
          width={w}
          height={height}
          viewBox={`0 0 ${w} ${height}`}
          role="img"
          aria-label={ariaLabel ?? `Čárový graf, ${series.length} sérií`}
        >
          {/* Grid + y-axis labels */}
          {scale.ticks.map((tick) => {
            const y = yPos(tick);
            if (y < m.top - 0.5 || y > m.top + plotH + 0.5) return null;
            return (
              <g key={tick}>
                {showGrid && <line x1={m.left} y1={y} x2={m.left + plotW} y2={y} stroke={t.gridLine} strokeWidth={1} />}
                {showYAxis && (
                  <text x={m.left - Y_LABEL_GAP} y={y} textAnchor="end" dominantBaseline="middle" style={{ fontFamily: FONT }} fontSize={Y_LABEL_FONT} fill={t.axisText}>
                    {valueFormat(tick)}
                  </text>
                )}
              </g>
            );
          })}

          {/* X-axis labels */}
          {showXAxis && categories.map((cat, i) => {
            // Thin out labels if crowded.
            const maxLabels = Math.max(2, Math.floor(plotW / 56));
            const stepEvery = Math.ceil(n / maxLabels);
            if (n > maxLabels && i % stepEvery !== 0 && i !== n - 1) return null;
            return (
              <text key={i} x={xPos(i)} y={m.top + plotH + 16} textAnchor="middle" style={{ fontFamily: FONT }} fontSize={11} fill={t.axisText}>
                {cat}
              </text>
            );
          })}

          {/* Crosshair */}
          {activeIndex != null && (
            <line x1={xPos(activeIndex)} y1={m.top} x2={xPos(activeIndex)} y2={m.top + plotH} stroke={t.crosshair} strokeWidth={1} strokeDasharray="3 3" />
          )}

          <defs>
            <clipPath id={clipId}>
              <rect x={m.left} y={m.top} width={plotW} height={plotH} />
            </clipPath>
          </defs>

          {/* Area fills + lines (clipped to the plot so smoothing can't overshoot) */}
          <g clipPath={`url(#${clipId})`}>
            {isArea && series.map((s, i) => {
              const color = seriesColor(s.color, i);
              const pts = seriesPoints[i].map((p) => [p.x, p.y] as [number, number]);
              return (
                <path
                  key={`area-${i}`}
                  d={buildAreaPath(pts, baselineY, curve === 'smooth')}
                  fill={color}
                  fillOpacity={mounted ? fillOpacity : 0}
                  stroke="none"
                  style={{ transition: animate ? `fill-opacity ${ANIM_MS}ms ${ANIM_EASING}` : undefined }}
                />
              );
            })}
            {series.map((s, i) => {
              const color = seriesColor(s.color, i);
              const pts = seriesPoints[i].map((p) => [p.x, p.y] as [number, number]);
              return (
                <path
                  key={`line-${i}`}
                  d={buildLinePath(pts, curve === 'smooth')}
                  fill="none"
                  stroke={color}
                  strokeWidth={strokeWidth}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray={animate ? 1 : undefined}
                  strokeDashoffset={animate ? (mounted ? 0 : 1) : undefined}
                  style={{ transition: animate ? `stroke-dashoffset ${ANIM_MS}ms ${ANIM_EASING}` : undefined }}
                />
              );
            })}
          </g>

          {/* Dots */}
          {showDots && series.map((s, i) => (
            seriesPoints[i].map((p) => (
              <circle
                key={`dot-${i}-${p.idx}`}
                cx={p.x}
                cy={p.y}
                r={activeIndex === p.idx ? 4.5 : 3}
                fill={seriesColor(s.color, i)}
                stroke={t.sliceStroke}
                strokeWidth={1.5}
                opacity={mounted ? 1 : 0}
                style={{
                  transition: animate ? `opacity ${ANIM_MS}ms ${ANIM_EASING}, r 0.12s ease` : 'r 0.12s ease',
                  cursor: onPointClick ? 'pointer' : 'default',
                }}
                onClick={onPointClick ? () => onPointClick({ category: categories[p.idx], categoryIndex: p.idx, series: s.name, value: s.data[p.idx] }) : undefined}
              />
            ))
          ))}

          {/* Pointer capture overlay */}
          {showTooltip && (
            <rect
              x={m.left}
              y={m.top}
              width={plotW}
              height={plotH}
              fill="transparent"
              onMouseMove={onMove}
              onMouseLeave={() => setActiveIndex(null)}
            />
          )}
        </svg>

        {showTooltip && activeIndex != null && (
          <ChartTooltip x={xPos(activeIndex)} y={m.top} title={categories[activeIndex]} rows={tooltipRows} containerWidth={w} />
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

/**
 * Čárový graf (SVG, bez závislostí) dle SM-UI design systému.
 *
 * Více sérií, hladká / linear křivka, mřížka, osy, hover tooltip s crosshairem,
 * legenda, draw-in animace a tmavý / světlý režim.
 *
 * @example
 * ```tsx
 * <LineChart
 *   categories={['Po', 'Út', 'St', 'Čt', 'Pá']}
 *   series={[{ name: 'Návštěvy', data: [120, 200, 150, 80, 170] }]}
 * />
 * ```
 */
export const LineChart: React.FC<LineChartProps> = (props) => <LineChartBase {...props} defaultArea={false} />;
LineChart.displayName = 'LineChart';

/**
 * Plošný graf — `LineChart` s výplní pod čarou.
 *
 * @example
 * ```tsx
 * <AreaChart categories={mesice} series={[{ name: 'Tržby', data: trzby }]} />
 * ```
 */
export const AreaChart: React.FC<LineChartProps> = (props) => <LineChartBase {...props} defaultArea={true} />;
AreaChart.displayName = 'AreaChart';
