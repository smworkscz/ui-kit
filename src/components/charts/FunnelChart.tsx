import React, { useState } from 'react';
import { useTheme } from '../../hooks/useTheme';
import {
  chartTokens, seriesColor, useChartWidth, useMounted, ChartTooltip, ChartEmpty, FONT, ANIM_MS, ANIM_EASING,
} from './chartShared';
import { formatNumber, readableTextColor } from './chartUtils';

export interface FunnelStage {
  /** Stage label. */
  label: string;
  /** Stage value (must be >= 0). */
  value: number;
  /** Stage color. Defaults to the palette by position. */
  color?: string;
}

export interface FunnelChartProps {
  /** Stages from top (widest) to bottom. */
  stages: FunnelStage[];
  /** Height of a single stage in px. @default 44 */
  stageHeight?: number;
  /** Vertical gap between stages in px (also holds the conversion label). @default 22 */
  gap?: number;
  /** Show conversion percentage between stages (relative to the previous stage). @default true */
  showConversion?: boolean;
  /** Show the value and label inside each stage. @default true */
  showValues?: boolean;
  /** Show hover tooltip. @default true */
  showTooltip?: boolean;
  /** Corner radius of stages. @default 6 */
  stageRadius?: number;
  /** Explicit width in px. When omitted the chart fills its container (responsive). */
  width?: number;
  /** Animate the grow-in on mount. @default true */
  animate?: boolean;
  /** Format values. @default toLocaleString */
  valueFormat?: (value: number) => string;
  /** Called when a stage is clicked. */
  onStageClick?: (info: { label: string; index: number; value: number }) => void;
  /** Accessible label for the chart. */
  ariaLabel?: string;
  /** Další inline styly pro obal. */
  style?: React.CSSProperties;
  /** Dodatečná CSS třída pro obal. */
  className?: string;
}

/**
 * Trychtýř (SVG, bez závislostí): fáze s šířkou úměrnou hodnotě, vycentrované,
 * s konverzí v % mezi sousedními fázemi, tooltipem a grow-in animací.
 *
 * @example
 * ```tsx
 * <FunnelChart
 *   stages={[
 *     { label: 'Návštěvy', value: 5000 },
 *     { label: 'Registrace', value: 1200 },
 *     { label: 'Platba', value: 300 },
 *   ]}
 * />
 * ```
 */
export const FunnelChart: React.FC<FunnelChartProps> = ({
  stages,
  stageHeight = 44,
  gap = 22,
  showConversion = true,
  showValues = true,
  showTooltip = true,
  stageRadius = 6,
  width,
  animate = true,
  valueFormat = formatNumber,
  onStageClick,
  ariaLabel,
  style,
  className,
}) => {
  const t = chartTokens[useTheme()];
  const [ref, w] = useChartWidth(width);
  const mounted = useMounted(animate);
  const [active, setActive] = useState<number | null>(null);

  const n = stages.length;
  const content = (() => {
    if (n === 0) return <ChartEmpty height={120} text="Žádná data" />;
    if (w === 0) return <div style={{ height: 120 }} />;

    const pad = 8;
    const maxVal = Math.max(...stages.map((s) => s.value), 0) || 1;
    const rowGap = showConversion ? gap : Math.min(gap, 6);
    const height = n * stageHeight + (n - 1) * rowGap;
    const plotW = Math.max(0, w - pad * 2);
    const cx = w / 2;
    const pct = (a: number, b: number) => (b > 0 ? Math.round((a / b) * 1000) / 10 : 0);

    return (
      <div style={{ position: 'relative' }}>
        <svg
          width={w}
          height={height}
          viewBox={`0 0 ${w} ${height}`}
          role="img"
          aria-label={ariaLabel ?? `Trychtýř, ${n} fází`}
        >
          {stages.map((s, i) => {
            const y = i * (stageHeight + rowGap);
            const sw = Math.max(2, (Math.max(0, s.value) / maxVal) * plotW);
            const fill = seriesColor(s.color, i);
            const fg = readableTextColor(fill);
            const prev = i > 0 ? stages[i - 1].value : 0;
            return (
              <g
                key={i}
                onMouseEnter={showTooltip ? () => setActive(i) : undefined}
                onMouseLeave={showTooltip ? () => setActive(null) : undefined}
                onClick={onStageClick ? () => onStageClick({ label: s.label, index: i, value: s.value }) : undefined}
                style={{ cursor: onStageClick ? 'pointer' : 'default' }}
              >
                <title>{`${s.label}: ${valueFormat(s.value)}`}</title>
                <rect
                  x={cx - sw / 2}
                  y={y}
                  width={sw}
                  height={stageHeight}
                  rx={Math.min(stageRadius, sw / 2, stageHeight / 2)}
                  fill={fill}
                  opacity={active == null || active === i ? 1 : 0.55}
                  style={{
                    transformBox: 'fill-box',
                    transformOrigin: 'center',
                    transform: mounted ? 'scaleX(1)' : 'scaleX(0)',
                    transition: animate ? `transform ${ANIM_MS}ms ${ANIM_EASING} ${i * 60}ms, opacity 180ms ${ANIM_EASING}` : undefined,
                  }}
                />
                {showValues && (
                  <text
                    x={cx}
                    y={y + stageHeight / 2}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize={12}
                    fontWeight={600}
                    fill={fg}
                    pointerEvents="none"
                    opacity={mounted ? 1 : 0}
                    style={{ fontFamily: FONT, transition: animate ? `opacity ${ANIM_MS}ms ${ANIM_EASING} ${i * 60}ms` : undefined }}
                  >
                    {`${s.label}: ${valueFormat(s.value)}`}
                  </text>
                )}
                {showConversion && i > 0 && (
                  <text
                    x={cx}
                    y={y - rowGap / 2}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize={11}
                    fill={t.axisText}
                    pointerEvents="none"
                    style={{ fontFamily: FONT }}
                  >
                    {`${pct(s.value, prev)} %`}
                  </text>
                )}
              </g>
            );
          })}
        </svg>

        {showTooltip && active != null && (
          <ChartTooltip
            x={cx}
            y={active * (stageHeight + rowGap)}
            title={stages[active].label}
            rows={[
              { color: seriesColor(stages[active].color, active), name: 'Hodnota', value: valueFormat(stages[active].value) },
              { color: seriesColor(stages[active].color, active), name: 'Z celku', value: `${pct(stages[active].value, stages[0].value)} %` },
              ...(active > 0 ? [{ color: seriesColor(stages[active].color, active), name: 'Konverze', value: `${pct(stages[active].value, stages[active - 1].value)} %` }] : []),
            ]}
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

FunnelChart.displayName = 'FunnelChart';
