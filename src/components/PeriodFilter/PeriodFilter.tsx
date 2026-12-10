import React from 'react';
import { SegmentedControl } from '../SegmentedControl/SegmentedControl';
import { Select } from '../Select/Select';
import { DatePicker } from '../DatePicker/DatePicker';

export type PeriodKind = 'year' | 'quarter' | 'month' | 'custom';

export interface PeriodValue {
  /** Režim filtru. */
  kind: PeriodKind;
  /** Rok (pro `year`, `quarter`, `month`). */
  year?: number;
  /** Kvartál 1 až 4 (pro `quarter`). */
  quarter?: number;
  /** Měsíc 1 až 12 (pro `month`). */
  month?: number;
  /** Začátek (pro `custom`). */
  from?: Date | null;
  /** Konec (pro `custom`). */
  to?: Date | null;
}

export interface PeriodFilterLabels {
  year: string;
  quarter: string;
  month: string;
  custom: string;
  /** Popisek kvartálu, např. `(q) => 'Q' + q`. */
  quarterOption: (quarter: number) => string;
  /** Názvy měsíců (12 položek). */
  months: string[];
  /** Placeholder rozsahu dat. */
  rangePlaceholder: string;
}

export interface PeriodFilterProps {
  /** Aktuální hodnota. */
  value: PeriodValue;
  /** Voláno při změně režimu nebo hodnoty. */
  onChange: (value: PeriodValue) => void;
  /** Nabízené roky: seznam, nebo rozsah `{ from, to }`. @default posledních 6 let včetně aktuálního */
  years?: number[] | { from: number; to: number };
  /** Zobrazené režimy v pořadí. @default ['year', 'quarter', 'month', 'custom'] */
  kinds?: PeriodKind[];
  /** Velikost všech prvků. @default 'md' */
  size?: 'xs' | 'sm' | 'md' | 'lg';
  /** Přepsání textů (výchozí jsou české). */
  labels?: Partial<PeriodFilterLabels>;
  /** Zakáže všechny prvky. @default false */
  disabled?: boolean;
  /** Další inline styly pro kořenový element. */
  style?: React.CSSProperties;
  /** Dodatečná CSS třída pro kořenový element. */
  className?: string;
}

const defaultLabels: PeriodFilterLabels = {
  year: 'Rok',
  quarter: 'Kvartál',
  month: 'Měsíc',
  custom: 'Vlastní',
  quarterOption: (q) => `${q}. kvartál`,
  months: ['Leden', 'Únor', 'Březen', 'Duben', 'Květen', 'Červen', 'Červenec', 'Srpen', 'Září', 'Říjen', 'Listopad', 'Prosinec'],
  rangePlaceholder: 'Od - do',
};

/**
 * Převede hodnotu `PeriodFilter` na rozsah `{ from, to }` (`from` 00:00:00.000,
 * `to` 23:59:59.999 posledního dne). Chybějící části se doplní aktuálním rokem /
 * kvartálem / měsícem, neúplný `custom` vrátí celý aktuální rok.
 */
export function resolvePeriod(value: PeriodValue): { from: Date; to: Date } {
  const now = new Date();
  const year = value.year ?? now.getFullYear();
  const end = (y: number, m: number) => new Date(y, m + 1, 0, 23, 59, 59, 999);
  switch (value.kind) {
    case 'quarter': {
      const q = Math.min(4, Math.max(1, value.quarter ?? Math.floor(now.getMonth() / 3) + 1));
      return { from: new Date(year, (q - 1) * 3, 1), to: end(year, (q - 1) * 3 + 2) };
    }
    case 'month': {
      const m = Math.min(12, Math.max(1, value.month ?? now.getMonth() + 1)) - 1;
      return { from: new Date(year, m, 1), to: end(year, m) };
    }
    case 'custom': {
      if (value.from && value.to) {
        const from = new Date(value.from.getFullYear(), value.from.getMonth(), value.from.getDate());
        const t = value.to;
        return { from, to: new Date(t.getFullYear(), t.getMonth(), t.getDate(), 23, 59, 59, 999) };
      }
      return { from: new Date(now.getFullYear(), 0, 1), to: end(now.getFullYear(), 11) };
    }
    default:
      return { from: new Date(year, 0, 1), to: end(year, 11) };
  }
}

/**
 * Jeden filtr období: rok / kvartál / měsíc / vlastní rozsah. Skládá
 * `SegmentedControl` (režim), `Select` (rok, kvartál, měsíc) a `DatePicker` (rozsah).
 * Pro převod hodnoty na datumy použijte `resolvePeriod(value)`.
 *
 * @example
 * ```tsx
 * const [period, setPeriod] = useState<PeriodValue>({ kind: 'year', year: 2026 });
 * const { from, to } = resolvePeriod(period);
 * <PeriodFilter value={period} onChange={setPeriod} years={{ from: 2022, to: 2026 }} />
 * ```
 */
export const PeriodFilter: React.FC<PeriodFilterProps> = ({
  value,
  onChange,
  years,
  kinds = ['year', 'quarter', 'month', 'custom'],
  size = 'md',
  labels,
  disabled = false,
  style,
  className,
}) => {
  const l = { ...defaultLabels, ...labels };
  const now = new Date();
  const year = value.year ?? now.getFullYear();

  const yearList = Array.isArray(years)
    ? [...years]
    : (() => {
        const to = years?.to ?? now.getFullYear();
        const from = years?.from ?? to - 5;
        const list: number[] = [];
        for (let y = to; y >= from; y--) list.push(y);
        return list;
      })();
  if (!yearList.includes(year)) yearList.push(year);

  const changeKind = (kind: string) => {
    const k = kind as PeriodKind;
    onChange({
      ...value,
      kind: k,
      year: value.year ?? now.getFullYear(),
      quarter: value.quarter ?? Math.floor(now.getMonth() / 3) + 1,
      month: value.month ?? now.getMonth() + 1,
    });
  };

  const yearSelect = (
    <div style={{ width: 96 }}>
      <Select<number>
        size={size}
        disabled={disabled}
        options={yearList.map((y) => ({ value: y, label: String(y) }))}
        value={year}
        onChange={(y) => onChange({ ...value, year: y })}
      />
    </div>
  );

  return (
    <div
      className={className}
      style={{ display: 'inline-flex', alignItems: 'center', flexWrap: 'wrap', gap: 8, ...style }}
    >
      <SegmentedControl
        size={size}
        disabled={disabled}
        data={kinds.map((k) => ({ value: k, label: l[k] }))}
        value={value.kind}
        onChange={changeKind}
      />
      {value.kind === 'year' && yearSelect}
      {value.kind === 'quarter' && (
        <>
          {yearSelect}
          <div style={{ width: 128 }}>
            <Select<number>
              size={size}
              disabled={disabled}
              options={[1, 2, 3, 4].map((q) => ({ value: q, label: l.quarterOption(q) }))}
              value={value.quarter ?? Math.floor(now.getMonth() / 3) + 1}
              onChange={(q) => onChange({ ...value, quarter: q })}
            />
          </div>
        </>
      )}
      {value.kind === 'month' && (
        <>
          {yearSelect}
          <div style={{ width: 140 }}>
            <Select<number>
              size={size}
              disabled={disabled}
              options={l.months.map((m, i) => ({ value: i + 1, label: m }))}
              value={value.month ?? now.getMonth() + 1}
              onChange={(m) => onChange({ ...value, month: m })}
            />
          </div>
        </>
      )}
      {value.kind === 'custom' && (
        <DatePicker
          mode="range"
          size={size}
          disabled={disabled}
          placeholder={l.rangePlaceholder}
          value={[value.from ?? null, value.to ?? null]}
          onChange={([from, to]) => onChange({ ...value, from, to })}
        />
      )}
    </div>
  );
};

PeriodFilter.displayName = 'PeriodFilter';
