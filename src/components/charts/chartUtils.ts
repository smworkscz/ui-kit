// ─── Chart math (pure, no React) ─────────────────────────────────────────────

/** Round a range to a "nice" number (1, 2, 5 × 10ⁿ). */
function niceNum(range: number, round: boolean): number {
  const exponent = Math.floor(Math.log10(range));
  const fraction = range / Math.pow(10, exponent);
  let nice: number;
  if (round) {
    if (fraction < 1.5) nice = 1;
    else if (fraction < 3) nice = 2;
    else if (fraction < 7) nice = 5;
    else nice = 10;
  } else {
    if (fraction <= 1) nice = 1;
    else if (fraction <= 2) nice = 2;
    else if (fraction <= 5) nice = 5;
    else nice = 10;
  }
  return nice * Math.pow(10, exponent);
}

export interface NiceScale {
  min: number;
  max: number;
  ticks: number[];
  step: number;
}

/** Compute a rounded axis domain and evenly spaced tick values. */
export function niceScale(min: number, max: number, maxTicks = 5): NiceScale {
  if (!isFinite(min) || !isFinite(max)) return { min: 0, max: 1, ticks: [0, 1], step: 1 };
  if (min > max) { const tmp = min; min = max; max = tmp; }
  if (min === max) {
    // Flat data — pad so the axis isn't degenerate.
    if (min === 0) return { min: 0, max: 1, ticks: [0, 0.5, 1], step: 0.5 };
    max = min + Math.abs(min) * 0.5;
  }
  const range = niceNum(max - min, false);
  const step = niceNum(range / Math.max(1, maxTicks - 1), true);
  const niceMin = Math.floor(min / step) * step;
  const niceMax = Math.ceil(max / step) * step;
  const ticks: number[] = [];
  for (let v = niceMin; v <= niceMax + step * 0.5; v += step) {
    ticks.push(Number(v.toFixed(10)));
  }
  return { min: niceMin, max: niceMax, ticks, step };
}

/** Min/max across a set of category-aligned series, always including a 0 baseline. */
export function seriesExtent(series: { data: number[] }[]): [number, number] {
  let min = 0;
  let max = 0;
  for (const s of series) {
    for (const v of s.data) {
      if (!isFinite(v)) continue;
      if (v < min) min = v;
      if (v > max) max = v;
    }
  }
  return [min, max];
}

/** Sum of category-aligned series at a given index (for stacked charts). */
export function stackedExtent(series: { data: number[] }[], categoryCount: number): [number, number] {
  let min = 0;
  let max = 0;
  for (let i = 0; i < categoryCount; i++) {
    let posSum = 0;
    let negSum = 0;
    for (const s of series) {
      const v = s.data[i];
      if (!isFinite(v)) continue;
      if (v >= 0) posSum += v;
      else negSum += v;
    }
    if (posSum > max) max = posSum;
    if (negSum < min) min = negSum;
  }
  return [min, max];
}

/** Evenly spaced ticks across an exact domain (endpoints inclusive). */
export function linearTicks(min: number, max: number, count = 5): number[] {
  const segments = Math.max(1, count - 1);
  const ticks: number[] = [];
  for (let i = 0; i <= segments; i++) {
    ticks.push(Number((min + (i / segments) * (max - min)).toFixed(10)));
  }
  return ticks;
}

/** Pick a readable text color (#1a1a1a or #ffffff) for a hex background. */
export function readableTextColor(bg: string): string {
  const hex = bg.trim();
  const m6 = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex);
  const m3 = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/i.exec(hex);
  let r: number, g: number, b: number;
  if (m6) {
    r = parseInt(m6[1], 16); g = parseInt(m6[2], 16); b = parseInt(m6[3], 16);
  } else if (m3) {
    r = parseInt(m3[1] + m3[1], 16); g = parseInt(m3[2] + m3[2], 16); b = parseInt(m3[3] + m3[3], 16);
  } else {
    return '#ffffff';
  }
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.5 ? '#1a1a1a' : '#ffffff';
}

/** Build an SVG path for a polyline, optionally smoothed (Catmull-Rom → cubic bezier). */
export function buildLinePath(points: Array<[number, number]>, smooth: boolean): string {
  if (points.length === 0) return '';
  if (!smooth || points.length < 3) {
    return points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0]},${p[1]}`).join(' ');
  }
  let d = `M${points[0][0]},${points[0][1]}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i === 0 ? 0 : i - 1];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2 < points.length ? i + 2 : points.length - 1];
    const cp1x = p1[0] + (p2[0] - p0[0]) / 6;
    const cp1y = p1[1] + (p2[1] - p0[1]) / 6;
    const cp2x = p2[0] - (p3[0] - p1[0]) / 6;
    const cp2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${cp1x},${cp1y} ${cp2x},${cp2y} ${p2[0]},${p2[1]}`;
  }
  return d;
}

/** Build a filled area path (line + down to baseline + back). */
export function buildAreaPath(points: Array<[number, number]>, baselineY: number, smooth: boolean): string {
  if (points.length === 0) return '';
  const top = buildLinePath(points, smooth);
  const last = points[points.length - 1];
  const first = points[0];
  return `${top} L${last[0]},${baselineY} L${first[0]},${baselineY} Z`;
}

/** Convert a polar angle (radians, 0 = +x) to a cartesian point. */
export function polarToCartesian(cx: number, cy: number, r: number, angle: number): [number, number] {
  return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
}

/**
 * SVG path for a pie/donut slice. Angles in radians; the renderer should start
 * at -π/2 (12 o'clock) and increase clockwise. `rInner = 0` yields a full pie wedge.
 */
export function arcPath(
  cx: number,
  cy: number,
  rOuter: number,
  rInner: number,
  startAngle: number,
  endAngle: number,
): string {
  // Full circle / ring — an arc from a point back to itself renders nothing,
  // so draw two half-arcs. For the ring, the inner circle is wound the opposite
  // way so the non-zero fill rule leaves the hole empty.
  if (endAngle - startAngle >= 2 * Math.PI - 1e-6) {
    const outer = `M${cx - rOuter},${cy} a${rOuter},${rOuter} 0 1 0 ${rOuter * 2},0 a${rOuter},${rOuter} 0 1 0 ${-rOuter * 2},0 Z`;
    if (rInner <= 0) return outer;
    const inner = `M${cx - rInner},${cy} a${rInner},${rInner} 0 1 1 ${rInner * 2},0 a${rInner},${rInner} 0 1 1 ${-rInner * 2},0 Z`;
    return `${outer} ${inner}`;
  }

  const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;
  const [sxO, syO] = polarToCartesian(cx, cy, rOuter, startAngle);
  const [exO, eyO] = polarToCartesian(cx, cy, rOuter, endAngle);

  if (rInner <= 0) {
    return `M${cx},${cy} L${sxO},${syO} A${rOuter},${rOuter} 0 ${largeArc} 1 ${exO},${eyO} Z`;
  }

  const [sxI, syI] = polarToCartesian(cx, cy, rInner, startAngle);
  const [exI, eyI] = polarToCartesian(cx, cy, rInner, endAngle);
  return [
    `M${sxO},${syO}`,
    `A${rOuter},${rOuter} 0 ${largeArc} 1 ${exO},${eyO}`,
    `L${exI},${eyI}`,
    `A${rInner},${rInner} 0 ${largeArc} 0 ${sxI},${syI}`,
    'Z',
  ].join(' ');
}

/** Default numeric formatter — locale thousands separators, trims noise. */
export function formatNumber(n: number): string {
  if (!isFinite(n)) return '';
  return Number(n.toFixed(2)).toLocaleString();
}
