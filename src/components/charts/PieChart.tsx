import React, { useState } from 'react';
import { useTheme } from '../../hooks/useTheme';
import {
  PieDatum, chartTokens, seriesColor, useMounted,
  ChartTooltip, ChartEmpty, FONT, ANIM_MS, ANIM_EASING,
} from './chartShared';
import { arcPath, polarToCartesian, formatNumber, readableTextColor } from './chartUtils';

export interface PieChartProps {
  /** Slices to render (values must be >= 0). */
  data: PieDatum[];
  /** Diameter of the pie in px. @default 220 */
  size?: number;
  /** Inner radius as a fraction of the outer radius (0 = pie, >0 = donut). @default 0 */
  innerRatio?: number;
  /** Legend position. @default 'right' */
  legend?: 'right' | 'bottom' | 'none';
  /** Render the percentage on each slice. @default false */
  showLabels?: boolean;
  /** Show hover tooltip. @default true */
  showTooltip?: boolean;
  /** Gap between slices in degrees. @default 0 */
  padAngle?: number;
  /** Custom content rendered in the donut center (only meaningful when innerRatio > 0). */
  centerLabel?: React.ReactNode;
  /** Animate the draw-in on mount. @default true */
  animate?: boolean;
  /** Format tooltip / label numbers. @default toLocaleString */
  valueFormat?: (value: number) => string;
  /** Called when a slice is clicked. */
  onSliceClick?: (info: { label: string; value: number; index: number; percent: number }) => void;
  /** Accessible label for the chart. */
  ariaLabel?: string;
  /** Další inline styly pro obal. */
  style?: React.CSSProperties;
  /** Dodatečná CSS třída pro obal. */
  className?: string;
}

const PieChartBase: React.FC<PieChartProps & { defaultInnerRatio: number }> = ({
  data,
  size = 220,
  innerRatio,
  defaultInnerRatio,
  legend = 'right',
  showLabels = false,
  showTooltip = true,
  padAngle = 0,
  centerLabel,
  animate = true,
  valueFormat = formatNumber,
  onSliceClick,
  ariaLabel,
  style,
  className,
}) => {
  const t = chartTokens[useTheme()];
  const mounted = useMounted(animate);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const ratio = Math.max(0, Math.min(0.95, innerRatio ?? defaultInnerRatio));
  // Only positive values produce slices (and legend rows).
  const positive = data.filter((d) => d.value > 0);
  const total = positive.reduce((sum, d) => sum + d.value, 0);
  const hasData = positive.length > 0 && total > 0;

  if (!hasData) {
    return (
      <div className={className} style={style}>
        <ChartEmpty height={size} text="Žádná data" />
      </div>
    );
  }

  const cx = size / 2;
  const cy = size / 2;
  const rOuter = size / 2 - 2;
  const rInner = rOuter * ratio;
  const padRad = (padAngle * Math.PI) / 180;

  // Precompute slice angles. The pad is clamped per slice so a tiny slice's
  // gap can never exceed its own sweep (which would invert it into a huge wedge).
  let acc = -Math.PI / 2;
  const slices = positive.map((d, i) => {
    const frac = d.value / total;
    const sweep = frac * 2 * Math.PI;
    const effPad = Math.min(padRad, sweep * 0.5);
    const start = acc + effPad / 2;
    const end = acc + sweep - effPad / 2;
    acc += sweep;
    const mid = (start + end) / 2;
    return { datum: d, index: i, start, end, mid, percent: frac * 100, color: seriesColor(d.color, i) };
  });

  const HOVER_OFFSET = 6;

  const tooltipRows = activeIndex == null ? [] : [{
    color: slices[activeIndex].color,
    name: slices[activeIndex].datum.label,
    value: `${valueFormat(slices[activeIndex].datum.value)} (${Math.round(slices[activeIndex].percent)}%)`,
  }];

  const svg = (
    <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={ariaLabel ?? `Koláčový graf, ${data.length} položek`}>
        <g
          style={{
            transformBox: 'fill-box',
            transformOrigin: 'center',
            transform: mounted ? 'scale(1)' : 'scale(0.6)',
            opacity: mounted ? 1 : 0,
            transition: animate ? `transform ${ANIM_MS}ms ${ANIM_EASING}, opacity ${ANIM_MS}ms ${ANIM_EASING}` : undefined,
          }}
        >
          {slices.map((s) => {
            const active = activeIndex === s.index;
            const [ox, oy] = polarToCartesian(0, 0, active ? HOVER_OFFSET : 0, s.mid);
            return (
              <path
                key={s.index}
                d={arcPath(cx, cy, rOuter, rInner, s.start, s.end)}
                fill={s.color}
                stroke={t.sliceStroke}
                strokeWidth={2}
                opacity={activeIndex == null || active ? 1 : 0.45}
                transform={`translate(${ox} ${oy})`}
                style={{ transition: 'opacity 0.15s ease, transform 0.15s ease', cursor: onSliceClick ? 'pointer' : 'default' }}
                onMouseEnter={() => setActiveIndex(s.index)}
                onMouseLeave={() => setActiveIndex(null)}
                onClick={onSliceClick ? () => onSliceClick({ label: s.datum.label, value: s.datum.value, index: s.index, percent: s.percent }) : undefined}
              />
            );
          })}

          {/* Slice percentage labels */}
          {showLabels && mounted && slices.map((s) => {
            if (s.percent < 5) return null; // skip tiny slices
            const labelR = rInner + (rOuter - rInner) * (rInner > 0 ? 0.5 : 0.62);
            const [lx, ly] = polarToCartesian(cx, cy, labelR, s.mid);
            return (
              <text key={s.index} x={lx} y={ly} textAnchor="middle" dominantBaseline="middle" fontSize={12} fontWeight={600} fill={readableTextColor(s.color)} style={{ fontFamily: FONT, pointerEvents: 'none' }}>
                {Math.round(s.percent)}%
              </text>
            );
          })}
        </g>
      </svg>

      {ratio > 0 && centerLabel != null && (
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', textAlign: 'center' }}>
          {centerLabel}
        </div>
      )}

      {showTooltip && activeIndex != null && (
        <ChartTooltip x={cx} y={cy} rows={tooltipRows} containerWidth={size} />
      )}
    </div>
  );

  const legendEl = legend !== 'none' && (
    <div
      style={{
        display: 'flex',
        flexDirection: legend === 'right' ? 'column' : 'row',
        flexWrap: 'wrap',
        gap: legend === 'right' ? 8 : '6px 16px',
        justifyContent: legend === 'right' ? 'center' : 'center',
        alignContent: 'center',
      }}
    >
      {slices.map((s) => (
        <span
          key={s.index}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 7, cursor: 'default', opacity: activeIndex == null || activeIndex === s.index ? 1 : 0.5, transition: 'opacity 0.15s ease' }}
          onMouseEnter={() => setActiveIndex(s.index)}
          onMouseLeave={() => setActiveIndex(null)}
        >
          <span style={{ width: 10, height: 10, borderRadius: 3, backgroundColor: s.color, flexShrink: 0 }} />
          <span style={{ fontFamily: FONT, fontSize: 12, color: t.axisText, lineHeight: 'normal' }}>{s.datum.label}</span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={className}
      style={{
        display: 'inline-flex',
        flexDirection: legend === 'right' ? 'row' : 'column',
        alignItems: 'center',
        gap: 20,
        ...style,
      }}
    >
      {svg}
      {legendEl}
    </div>
  );
};

/**
 * Koláčový graf (SVG, bez závislostí) dle SM-UI design systému.
 *
 * Hover zvýraznění s vysunutím výseče, volitelné popisky s procenty, legenda,
 * draw-in animace a tmavý / světlý režim.
 *
 * @example
 * ```tsx
 * <PieChart data={[
 *   { label: 'Chrome', value: 64 },
 *   { label: 'Safari', value: 19 },
 *   { label: 'Firefox', value: 9 },
 * ]} />
 * ```
 */
export const PieChart: React.FC<PieChartProps> = (props) => <PieChartBase {...props} defaultInnerRatio={0} />;
PieChart.displayName = 'PieChart';

/**
 * Prstencový graf — `PieChart` s dírou uprostřed (a volitelným `centerLabel`).
 *
 * @example
 * ```tsx
 * <DonutChart
 *   data={browsers}
 *   centerLabel={<strong style={{ fontSize: 22 }}>92%</strong>}
 * />
 * ```
 */
export const DonutChart: React.FC<PieChartProps> = (props) => <PieChartBase {...props} defaultInnerRatio={0.6} />;
DonutChart.displayName = 'DonutChart';
