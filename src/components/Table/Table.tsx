import React from 'react';
import { CaretUpDownIcon } from '@phosphor-icons/react';
import { useTheme } from '../../hooks/useTheme';
import { Skeleton } from '../Skeleton/Skeleton';

// ─── Design tokens ───────────────────────────────────────────────────────────

const tokens = {
  dark: {
    background: 'rgba(3,3,3,0.75)',
    headerBg: 'rgba(255,255,255,0.04)',
    border: 'rgba(255,255,255,0.08)',
    text: '#ffffff',
    textSecondary: '#ACACAC',
    rowHover: 'rgba(255,255,255,0.04)',
    stripedBg: 'rgba(255,255,255,0.06)',
    sortActive: '#FC4F00',
    sortInactive: 'rgba(255,255,255,0.25)',
    tone: {
      success: { bg: 'rgba(34,197,94,0.10)', bar: '#22C55E' },
      warning: { bg: 'rgba(245,158,11,0.10)', bar: '#F59E0B' },
      error: { bg: 'rgba(239,68,68,0.10)', bar: '#EF4444' },
      info: { bg: 'rgba(59,130,246,0.10)', bar: '#3B82F6' },
    },
  },
  light: {
    background: 'rgba(255,255,255,0.85)',
    headerBg: 'rgba(0,0,0,0.02)',
    border: 'rgba(0,0,0,0.08)',
    text: '#1a1a1a',
    textSecondary: '#888888',
    rowHover: 'rgba(0,0,0,0.03)',
    stripedBg: 'rgba(0,0,0,0.04)',
    sortActive: '#FC4F00',
    sortInactive: 'rgba(0,0,0,0.2)',
    tone: {
      success: { bg: 'rgba(34,197,94,0.08)', bar: '#16A34A' },
      warning: { bg: 'rgba(245,158,11,0.08)', bar: '#D97706' },
      error: { bg: 'rgba(239,68,68,0.08)', bar: '#DC2626' },
      info: { bg: 'rgba(59,130,246,0.08)', bar: '#2563EB' },
    },
  },
} as const;

// ─── Types ───────────────────────────────────────────────────────────────────

export type TableRowTone = 'success' | 'warning' | 'error' | 'info';

export interface TableColumn<T = any> {
  /** Klíč odpovídající hodnotě v datovém objektu. */
  key: string;
  /** Text záhlaví sloupce. */
  header: string;
  /** Povolí řazení podle tohoto sloupce. @default false */
  sortable?: boolean;
  /** Šířka sloupce (CSS hodnota). */
  width?: string | number;
  /** Zarovnání obsahu záhlaví i buněk. @default 'left' */
  align?: 'left' | 'center' | 'right';
  /** Vlastní vykreslovací funkce pro buňku. */
  render?: (value: any, row: T, index: number) => React.ReactNode;
}

export interface TableProps<T = any>
  extends Omit<React.TableHTMLAttributes<HTMLTableElement>, 'children' | 'style' | 'className'> {
  /** Definice sloupců tabulky. */
  columns: TableColumn<T>[];
  /** Data k zobrazení — pole objektů. */
  data: T[];
  /** Při `true` se místo dat zobrazí skeleton řádky. @default false */
  loading?: boolean;
  /** Text zobrazený při prázdných datech. @default 'Žádná data' */
  emptyText?: string;
  /** Voláno při kliknutí na řaditelný sloupec. Řazení dat je na straně uživatele — komponenta pouze informuje o zvoleném klíči a směru. */
  onSort?: (key: string, direction: 'asc' | 'desc') => void;
  /** Aktuální klíč řazení (pouze vizuální indikátor, samotné řazení provádí uživatel). */
  sortKey?: string;
  /** Aktuální směr řazení (pouze vizuální indikátor). */
  sortDirection?: 'asc' | 'desc';
  /** Střídání barvy řádků. @default false */
  striped?: boolean;
  /** Zvýraznění řádku při najetí myší. @default true */
  hoverable?: boolean;
  /** Callback při kliknutí na řádek. */
  onRowClick?: (row: T, index: number) => void;
  /** Render akčních tlačítek v posledním sloupci. */
  rowActions?: (row: T) => React.ReactNode;
  /** Vlastní inline styl řádku (např. barva pozadí). Má přednost před `rowTone`. */
  rowStyle?: (row: T, index: number) => React.CSSProperties | undefined;
  /** Barevné označení řádku: tónované pozadí a barevný proužek vlevo. */
  rowTone?: (row: T, index: number) => 'success' | 'warning' | 'error' | 'info' | undefined;
  /**
   * Rámeček, zaoblení a pozadí tabulky. `false` = bez rámu a s průhledným
   * pozadím, vhodné do `Card` (jinak se rám i pozadí zdvojí).
   * @default true
   */
  bordered?: boolean;
  /** Dodatečná CSS třída. */
  className?: string;
  /** Další inline styly. */
  style?: React.CSSProperties;
}

// ─── Table ───────────────────────────────────────────────────────────────────

/**
 * Datová tabulka dle SM-UI design systému.
 *
 * Podporuje řazení, loading stav se Skeleton řádky,
 * prázdný stav, střídání barev řádků a tmavý / světlý režim.
 *
 * @example
 * ```tsx
 * <Table
 *   columns={[
 *     { key: 'name', header: 'Jméno', sortable: true },
 *     { key: 'email', header: 'E-mail' },
 *   ]}
 *   data={users}
 *   onSort={handleSort}
 *   sortKey="name"
 *   sortDirection="asc"
 *   striped
 * />
 * ```
 */
export function Table<T = any>({
  columns,
  data,
  loading = false,
  emptyText = 'Žádná data',
  onSort,
  sortKey,
  sortDirection,
  striped = false,
  hoverable = true,
  onRowClick,
  rowActions,
  rowStyle,
  rowTone,
  bordered = true,
  className,
  style,
  ...rest
}: TableProps<T>) {
  const theme = useTheme();
  const t = tokens[theme];

  const handleSort = (col: TableColumn<T>) => {
    if (!col.sortable || !onSort) return;
    const nextDir: 'asc' | 'desc' =
      sortKey === col.key && sortDirection === 'asc' ? 'desc' : 'asc';
    onSort(col.key, nextDir);
  };

  const tableStyle: React.CSSProperties = {
    width: '100%',
    borderCollapse: 'separate',
    borderSpacing: 0,
    fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
    fontSize: '14px',
    color: t.text,
    backgroundColor: bordered ? t.background : 'transparent',
    border: bordered ? `1px solid ${t.border}` : 'none',
    borderRadius: bordered ? '12px' : 0,
    overflow: 'hidden',
    ...style,
  };

  const thStyle = (col: TableColumn<T>): React.CSSProperties => ({
    padding: '12px 16px',
    textAlign: col.align || 'left',
    fontFamily: "var(--sm-ui-font-display, 'Zalando Sans Expanded', sans-serif)",
    fontWeight: 500,
    fontSize: '11px',
    textTransform: 'uppercase',
    letterSpacing: '0.03em',
    color: t.textSecondary,
    backgroundColor: t.headerBg,
    borderBottom: `1px solid ${t.border}`,
    whiteSpace: 'nowrap',
    cursor: col.sortable ? 'pointer' : 'default',
    userSelect: 'none',
    width: col.width != null ? (typeof col.width === 'number' ? `${col.width}px` : col.width) : undefined,
  });

  const tdStyle: React.CSSProperties = {
    padding: '10px 16px',
    borderBottom: `1px solid ${t.border}`,
    lineHeight: 'normal',
  };

  const skeletonRows = 5;

  return (
    <table {...rest} className={className} style={tableStyle}>
      <thead>
        <tr>
          {columns.map((col) => (
            <th
              key={col.key}
              style={thStyle(col)}
              onClick={() => handleSort(col)}
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent:
                    col.align === 'right' ? 'flex-end' : col.align === 'center' ? 'center' : 'flex-start',
                }}
              >
                {col.header}
                {col.sortable && (
                  <CaretUpDownIcon
                    size={14}
                    color={sortKey === col.key ? t.sortActive : t.sortInactive}
                    style={{ flexShrink: 0, marginLeft: '4px' }}
                  />
                )}
              </span>
            </th>
          ))}
          {rowActions && <th style={{ ...thStyle({ key: '', header: '', sortable: false }), width: 'auto' }} />}
        </tr>
      </thead>
      <tbody>
        {loading
          ? Array.from({ length: skeletonRows }).map((_, rowIdx) => (
              <tr key={`skel-${rowIdx}`}>
                {columns.map((col) => (
                  <td key={col.key} style={tdStyle}>
                    <Skeleton variant="text" width="80%" />
                  </td>
                ))}
              </tr>
            ))
          : data.length === 0
            ? (
                <tr>
                  <td
                    colSpan={columns.length}
                    style={{
                      ...tdStyle,
                      textAlign: 'center',
                      padding: '32px 16px',
                      color: t.textSecondary,
                      borderBottom: 'none',
                    }}
                  >
                    {emptyText}
                  </td>
                </tr>
              )
            : data.map((row, rowIdx) => {
                const tone = rowTone?.(row, rowIdx);
                const toneTokens = tone ? t.tone[tone] : undefined;
                const custom = rowStyle?.(row, rowIdx);
                const baseBg =
                  custom?.backgroundColor ??
                  toneTokens?.bg ??
                  (striped && rowIdx % 2 === 1 ? t.stripedBg : 'transparent');
                return (
                <tr
                  key={rowIdx}
                  style={{
                    backgroundColor: baseBg,
                    transition: 'background-color 0.12s ease',
                    cursor: onRowClick ? 'pointer' : 'default',
                    ...custom,
                  }}
                  onClick={(e) => {
                    if (onRowClick && !(e.target as HTMLElement).closest('[data-no-row-click]')) {
                      onRowClick(row, rowIdx);
                    }
                  }}
                  onMouseEnter={(e) => {
                    if (hoverable || onRowClick) {
                      (e.currentTarget as HTMLElement).style.backgroundColor = t.rowHover;
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (hoverable || onRowClick) {
                      (e.currentTarget as HTMLElement).style.backgroundColor = baseBg as string;
                    }
                  }}
                >
                  {columns.map((col, colIdx) => (
                    <td
                      key={col.key}
                      style={{
                        ...tdStyle,
                        textAlign: col.align || 'left',
                        borderBottom:
                          rowIdx === data.length - 1 ? 'none' : tdStyle.borderBottom,
                        ...(colIdx === 0 && toneTokens
                          ? { boxShadow: `inset 3px 0 0 ${toneTokens.bar}` }
                          : {}),
                      }}
                    >
                      {col.render
                        ? col.render((row as any)[col.key], row, rowIdx)
                        : (row as any)[col.key]}
                    </td>
                  ))}
                  {rowActions && (
                    <td
                      data-no-row-click
                      style={{
                        ...tdStyle,
                        borderBottom: rowIdx === data.length - 1 ? 'none' : tdStyle.borderBottom,
                        textAlign: 'right',
                        whiteSpace: 'nowrap',
                      }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      {rowActions(row)}
                    </td>
                  )}
                </tr>
                );
              })}
      </tbody>
    </table>
  );
}

Table.displayName = 'Table';
