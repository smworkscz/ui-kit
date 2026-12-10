import React, { useEffect, useRef, useState } from 'react';
import { useIsomorphicLayoutEffect } from '../../utils/isomorphicLayoutEffect';
import { useTheme } from '../../hooks/useTheme';

// ─── Design tokens ────────────────────────────────────────────────────────────

export const chartTokens = {
  dark: {
    gridLine: 'rgba(255,255,255,0.08)',
    axisLine: 'rgba(255,255,255,0.18)',
    axisText: '#ACACAC',
    label: '#ffffff',
    sliceStroke: '#181818',
    tooltipBg: 'rgba(24,24,24,0.95)',
    tooltipBorder: 'rgba(255,255,255,0.12)',
    tooltipText: '#ffffff',
    tooltipMuted: '#ACACAC',
    tooltipShadow: '0 12px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04) inset',
    crosshair: 'rgba(255,255,255,0.25)',
    emptyText: '#ACACAC',
  },
  light: {
    gridLine: 'rgba(0,0,0,0.06)',
    axisLine: 'rgba(0,0,0,0.14)',
    axisText: '#888888',
    label: '#1a1a1a',
    sliceStroke: '#ffffff',
    tooltipBg: 'rgba(255,255,255,0.97)',
    tooltipBorder: 'rgba(0,0,0,0.1)',
    tooltipText: '#1a1a1a',
    tooltipMuted: '#888888',
    tooltipShadow: '0 12px 40px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.03) inset',
    crosshair: 'rgba(0,0,0,0.2)',
    emptyText: '#888888',
  },
} as const;

/** Default series palette — brand orange first, then a distinct categorical set. */
export const CHART_PALETTE = [
  '#FC4F00',
  '#2D7FF9',
  '#00A205',
  '#F5A623',
  '#9C27B0',
  '#00B8D9',
  '#EF3838',
  '#7C4DFF',
] as const;

export const seriesColor = (color: string | undefined, index: number): string =>
  color ?? CHART_PALETTE[index % CHART_PALETTE.length];

export const ANIM_MS = 600;
export const ANIM_EASING = 'cubic-bezier(0.16, 1, 0.3, 1)';
export const FONT = "var(--sm-ui-font, 'Zalando Sans', sans-serif)";

// ─── Shared types ─────────────────────────────────────────────────────────────

export interface ChartSeries {
  /** Series name shown in legend / tooltip. */
  name: string;
  /** Values aligned 1:1 with `categories`. */
  data: number[];
  /** Series color. Defaults to the palette by position. */
  color?: string;
}

export interface PieDatum {
  /** Slice label. */
  label: string;
  /** Slice value (must be >= 0). */
  value: number;
  /** Slice color. Defaults to the palette by position. */
  color?: string;
}

export type LegendPosition = 'top' | 'bottom' | 'none';

// ─── Responsive width hook ──────────────────────────────────────────────────

/**
 * Returns a ref + measured pixel width. When `explicit` is given it is used
 * verbatim; otherwise the element's width is tracked via ResizeObserver.
 */
export function useChartWidth(explicit?: number): [React.RefObject<HTMLDivElement>, number] {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(explicit ?? 0);

  useIsomorphicLayoutEffect(() => {
    if (explicit != null) { setWidth(explicit); return; }
    const el = ref.current;
    if (!el) return;
    const measure = () => setWidth(el.clientWidth);
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [explicit]);

  return [ref, width];
}

/** Flips to true on the frame after mount — drives the draw-in animation. */
export function useMounted(enabled: boolean): boolean {
  const [mounted, setMounted] = useState(!enabled);
  useEffect(() => {
    if (!enabled) return;
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, [enabled]);
  return mounted;
}

// ─── Legend ─────────────────────────────────────────────────────────────────

export interface LegendItem {
  name: string;
  color: string;
}

export const ChartLegend: React.FC<{ items: LegendItem[]; position: LegendPosition }> = ({ items, position }) => {
  const t = chartTokens[useTheme()];
  if (position === 'none' || items.length === 0) return null;

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '6px 16px',
        justifyContent: 'center',
        padding: position === 'top' ? '0 0 12px' : '12px 0 0',
      }}
    >
      {items.map((item) => (
        <span key={item.name} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, userSelect: 'none' }}>
          <span style={{ width: 10, height: 10, borderRadius: 3, backgroundColor: item.color, flexShrink: 0 }} />
          <span style={{ fontFamily: FONT, fontSize: 12, color: t.axisText, lineHeight: 'normal' }}>{item.name}</span>
        </span>
      ))}
    </div>
  );
};

// ─── Tooltip ──────────────────────────────────────────────────────────────────

export interface TooltipRow {
  color: string;
  name: string;
  value: string;
}

/**
 * Absolutely-positioned tooltip inside the chart wrapper. `x` is clamped so it
 * never overflows the container width.
 */
export const ChartTooltip: React.FC<{
  x: number;
  y: number;
  title?: string;
  rows: TooltipRow[];
  containerWidth: number;
}> = ({ x, y, title, rows, containerWidth }) => {
  const t = chartTokens[useTheme()];
  const W = Math.min(160, Math.max(80, containerWidth - 8));
  const left = Math.max(4, Math.min(x + 12, containerWidth - W - 4));

  return (
    <div
      style={{
        position: 'absolute',
        left,
        top: Math.max(4, y - 8),
        width: W,
        pointerEvents: 'none',
        backgroundColor: t.tooltipBg,
        border: `1px solid ${t.tooltipBorder}`,
        borderRadius: 8,
        boxShadow: t.tooltipShadow,
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        padding: '8px 10px',
        zIndex: 1,
      }}
    >
      {title != null && (
        <div style={{ fontFamily: FONT, fontSize: 11, color: t.tooltipMuted, marginBottom: 6, lineHeight: 'normal' }}>
          {title}
        </div>
      )}
      {rows.map((r) => (
        <div key={r.name} style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
          <span style={{ width: 8, height: 8, borderRadius: 2, backgroundColor: r.color, flexShrink: 0 }} />
          <span style={{ fontFamily: FONT, fontSize: 12, color: t.tooltipMuted, flex: 1, lineHeight: 'normal', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {r.name}
          </span>
          <span style={{ fontFamily: FONT, fontSize: 12, fontWeight: 600, color: t.tooltipText, lineHeight: 'normal' }}>
            {r.value}
          </span>
        </div>
      ))}
    </div>
  );
};

// ─── Empty state ──────────────────────────────────────────────────────────────

export const ChartEmpty: React.FC<{ height: number; text: string }> = ({ height, text }) => {
  const t = chartTokens[useTheme()];
  return (
    <div
      style={{
        height,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: FONT,
        fontSize: 13,
        color: t.emptyText,
        userSelect: 'none',
      }}
    >
      {text}
    </div>
  );
};
