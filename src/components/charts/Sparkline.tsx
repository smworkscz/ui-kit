import React from 'react';
import { CHART_PALETTE, useMounted, ANIM_MS, ANIM_EASING } from './chartShared';
import { buildLinePath, buildAreaPath } from './chartUtils';

export interface SparklineProps {
  /** Data points. */
  data: number[];
  /** Width in px. @default 100 */
  width?: number;
  /** Height in px. @default 32 */
  height?: number;
  /** Visual type. @default 'line' */
  type?: 'line' | 'area' | 'bar';
  /** Line / bar / fill color. @default brand orange */
  color?: string;
  /** Line interpolation (line/area). @default 'smooth' */
  curve?: 'smooth' | 'linear';
  /** Line thickness. @default 1.5 */
  strokeWidth?: number;
  /** Area fill opacity. @default 0.18 */
  fillOpacity?: number;
  /** Highlight the last point with a dot. @default false */
  showLastDot?: boolean;
  /** Animate the draw-in on mount. @default true */
  animate?: boolean;
  /** Accessible label. */
  ariaLabel?: string;
  /** Další inline styly. */
  style?: React.CSSProperties;
  /** Dodatečná CSS třída. */
  className?: string;
}

/**
 * Mini graf bez os a popisků — pro vložení do `Stat` karet, tabulek a řádků.
 *
 * Měřítko se přizpůsobuje datům (ne nutně od nuly).
 *
 * @example
 * ```tsx
 * <Sparkline data={[3, 7, 4, 9, 6, 11, 8]} />
 * <Sparkline type="area" color="#00A205" data={trend} showLastDot />
 * <Sparkline type="bar" data={[4, 8, 6, 10, 7]} />
 * ```
 */
export const Sparkline: React.FC<SparklineProps> = ({
  data,
  width = 100,
  height = 32,
  type = 'line',
  color = CHART_PALETTE[0],
  curve = 'smooth',
  strokeWidth = 1.5,
  fillOpacity = 0.18,
  showLastDot = false,
  animate = true,
  ariaLabel,
  style,
  className,
}) => {
  const mounted = useMounted(animate);

  if (data.length === 0) {
    return <span className={className} style={{ display: 'inline-block', width, height, ...style }} aria-label={ariaLabel} />;
  }

  const pad = Math.max(2, strokeWidth);
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const n = data.length;

  const xPos = (i: number) => (n <= 1 ? width / 2 : (i / (n - 1)) * width);
  const yPos = (v: number) => pad + (1 - (v - min) / span) * (height - pad * 2);

  const wrapStyle: React.CSSProperties = { display: 'inline-block', lineHeight: 0, ...style };

  if (type === 'bar') {
    // Bars scale from a 0 baseline (not the data min) so the smallest bar
    // stays visible and flat data still renders.
    const bmin = Math.min(0, min);
    const bspan = max - bmin || 1;
    const yOf = (v: number) => pad + (1 - (v - bmin) / bspan) * (height - pad * 2);
    const zeroY = yOf(0);
    const barGap = n > 1 ? Math.min(2, width / n / 4) : 0;
    const barW = (width - barGap * (n - 1)) / n;
    return (
      <span className={className} style={wrapStyle}>
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={ariaLabel ?? 'Sparkline'}>
          {data.map((v, i) => {
            const x = i * (barW + barGap);
            const vy = yOf(v);
            const top = Math.min(vy, zeroY);
            const h = Math.abs(vy - zeroY);
            return (
              <rect
                key={i}
                x={x}
                y={top}
                width={Math.max(0.5, barW)}
                height={Math.max(0, h)}
                rx={Math.min(1.5, barW / 2)}
                fill={color}
                style={{
                  transformBox: 'fill-box',
                  transformOrigin: v >= 0 ? 'bottom' : 'top',
                  transform: mounted ? 'scaleY(1)' : 'scaleY(0)',
                  transition: animate ? `transform ${ANIM_MS}ms ${ANIM_EASING}` : undefined,
                }}
              />
            );
          })}
        </svg>
      </span>
    );
  }

  const pts = data.map((v, i) => [xPos(i), yPos(v)] as [number, number]);
  const linePath = buildLinePath(pts, curve === 'smooth');
  const last = pts[pts.length - 1];

  return (
    <span className={className} style={wrapStyle}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={ariaLabel ?? 'Sparkline'}>
        {type === 'area' && (
          <path
            d={buildAreaPath(pts, height - pad, curve === 'smooth')}
            fill={color}
            fillOpacity={mounted ? fillOpacity : 0}
            style={{ transition: animate ? `fill-opacity ${ANIM_MS}ms ${ANIM_EASING}` : undefined }}
          />
        )}
        <path
          d={linePath}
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
        {showLastDot && (
          <circle cx={last[0]} cy={last[1]} r={Math.max(2, strokeWidth + 0.5)} fill={color} opacity={mounted ? 1 : 0} style={{ transition: animate ? `opacity ${ANIM_MS}ms ${ANIM_EASING}` : undefined }} />
        )}
      </svg>
    </span>
  );
};

Sparkline.displayName = 'Sparkline';
