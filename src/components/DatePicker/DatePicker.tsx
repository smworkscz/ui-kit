import React, { useState, useRef, useEffect, useCallback, useId } from 'react';
import { createPortal } from 'react-dom';
import { CalendarBlank as CalendarBlankIcon, X as XIcon, CaretLeft as CaretLeftIcon, CaretRight as CaretRightIcon } from '@phosphor-icons/react';
import { useTheme } from '../../hooks/useTheme';
import { useOverlay, OverlayContext } from '../../hooks/useOverlayStack';
import { controlHeight, controlFontSize, controlPaddingX, controlIconSize, fieldLabelGap } from '../../tokens';

// ─── Spinner ─────────────────────────────────────────────────────────────────

const Spinner: React.FC<{ size?: number; color?: string }> = ({ size = 16, color }) => {
  const [angle, setAngle] = useState(0);
  const rafRef = useRef<number | undefined>(undefined);
  const startRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const animate = (ts: number) => {
      if (startRef.current === undefined) startRef.current = ts;
      setAngle(((ts - startRef.current) / 800 * 360) % 360);
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current !== undefined) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      style={{ transform: `rotate(${angle}deg)`, flexShrink: 0, display: 'block' }}
    >
      <circle cx="8" cy="8" r="6" stroke={color ?? 'currentColor'} strokeWidth="2" strokeOpacity="0.25" />
      <path d="M8 2a6 6 0 0 1 6 6" stroke={color ?? 'currentColor'} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
};

// ─── Time field ───────────────────────────────────────────────────────────

/**
 * Vstup pro hodiny / minuty s plynulým psaním.
 *
 * Hodnota zobrazená v poli se během psaní drží v lokálním stavu (`draft`),
 * takže přepadování na dvě číslice ani clamp nezasahují do psaní. Po opuštění
 * pole (blur) se hodnota normalizuje na dvě číslice. Šipky nahoru/dolů hodnotu
 * krokují (s přetečením), `Enter` potvrdí.
 */
const TimeField: React.FC<{
  value: number;
  max: number;
  onCommit: (n: number) => void;
  ariaLabel: string;
  baseStyle: React.CSSProperties;
  borderColor: string;
  focusBorderColor: string;
}> = ({ value, max, onCommit, ariaLabel, baseStyle, borderColor, focusBorderColor }) => {
  const [draft, setDraft] = useState<string | null>(null);
  const [focused, setFocused] = useState(false);
  const display = draft ?? String(value).padStart(2, '0');

  const clamp = (n: number) => Math.max(0, Math.min(max, n));

  return (
    <input
      type="text"
      inputMode="numeric"
      value={display}
      aria-label={ariaLabel}
      maxLength={2}
      onFocus={(e) => { setFocused(true); e.currentTarget.select(); }}
      onChange={(e) => {
        const digits = e.target.value.replace(/\D/g, '').slice(0, 2);
        if (digits === '') { setDraft(''); return; }
        // Keep the draft in sync with the clamped value so the field never
        // shows a number that disagrees with the committed model value.
        const n = clamp(parseInt(digits, 10));
        setDraft(digits.length === 2 ? String(n).padStart(2, '0') : String(n));
        onCommit(n);
      }}
      onBlur={() => {
        setFocused(false);
        if (draft !== null && draft !== '') onCommit(clamp(parseInt(draft, 10)));
        setDraft(null);
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowUp') { e.preventDefault(); setDraft(null); onCommit(value >= max ? 0 : value + 1); }
        else if (e.key === 'ArrowDown') { e.preventDefault(); setDraft(null); onCommit(value <= 0 ? max : value - 1); }
        else if (e.key === 'Enter') { e.preventDefault(); e.currentTarget.blur(); }
      }}
      style={{ ...baseStyle, border: `1px solid ${focused ? focusBorderColor : borderColor}` }}
    />
  );
};

// ─── Design tokens ──────────────────────────────────────────────────────────

const tokens = {
  dark: {
    background: 'rgba(3,3,3,0.75)',
    backgroundDisabled: 'rgba(3,3,3,0.4)',
    border: 'rgba(255,255,255,0.3)',
    borderFocus: 'rgba(255,255,255,0.7)',
    borderError: '#EF3838',
    text: '#ffffff',
    placeholder: '#ACACAC',
    label: '#ffffff',
    helperText: '#ACACAC',
    dropdownBg: 'rgba(24,24,24,0.95)',
    dropdownBorder: 'rgba(255,255,255,0.12)',
    dayHover: 'rgba(255,255,255,0.06)',
    daySelected: '#FC4F00',
    daySelectedText: '#ffffff',
    dayRangeMiddle: 'rgba(252,79,0,0.15)',
    dayToday: 'rgba(255,255,255,0.2)',
    dayOutside: 'rgba(255,255,255,0.25)',
    dayDisabled: 'rgba(255,255,255,0.12)',
    divider: 'rgba(255,255,255,0.08)',
    scrollbarThumb: 'rgba(255,255,255,0.15)',
  },
  light: {
    background: 'rgba(255,255,255,0.85)',
    backgroundDisabled: 'rgba(240,240,240,0.6)',
    border: 'rgba(0,0,0,0.2)',
    borderFocus: 'rgba(0,0,0,0.6)',
    borderError: '#EF3838',
    text: '#1a1a1a',
    placeholder: '#888888',
    label: '#1a1a1a',
    helperText: '#888888',
    dropdownBg: 'rgba(255,255,255,0.95)',
    dropdownBorder: 'rgba(0,0,0,0.1)',
    dayHover: 'rgba(0,0,0,0.04)',
    daySelected: '#FC4F00',
    daySelectedText: '#ffffff',
    dayRangeMiddle: 'rgba(252,79,0,0.10)',
    dayToday: 'rgba(0,0,0,0.1)',
    dayOutside: 'rgba(0,0,0,0.3)',
    dayDisabled: 'rgba(0,0,0,0.15)',
    divider: 'rgba(0,0,0,0.06)',
    scrollbarThumb: 'rgba(0,0,0,0.15)',
  },
} as const;

// ─── Animation duration ─────────────────────────────────────────────────────

const ANIM_DURATION = 180;

// ─── Size config ────────────────────────────────────────────────────────────

const sizeConfig = {
  xs: { padding: `0 ${controlPaddingX.xs}px`, fontSize: `${controlFontSize.xs}px`, iconSize: controlIconSize.xs, gap: '6px', height: controlHeight.xs },
  sm: { padding: `0 ${controlPaddingX.sm}px`, fontSize: `${controlFontSize.sm}px`, iconSize: controlIconSize.sm, gap: '8px', height: controlHeight.sm },
  md: { padding: `0 ${controlPaddingX.md}px`, fontSize: `${controlFontSize.md}px`, iconSize: controlIconSize.md, gap: '10px', height: controlHeight.md },
  lg: { padding: `0 ${controlPaddingX.lg}px`, fontSize: `${controlFontSize.lg}px`, iconSize: controlIconSize.lg, gap: '12px', height: controlHeight.lg },
} as const;

/**
 * Popover sizing — independent of the trigger's width.
 *
 * Historically the popover stretched to `Math.max(triggerWidth, 300)`,
 * which made the calendar look fine for narrow triggers but bloated to
 * 600+ px for full-width inputs (e.g. inside a modal), with proportionally
 * giant cells and broken visual hierarchy. The popover now uses these
 * fixed widths per size, anchored under the trigger but not stretched.
 *
 * Cells use `width: 100%` + `aspectRatio: 1` inside a 7-column grid, so
 * popover width directly drives cell size. Approximate cell sizes:
 *   sm 280 px → 7 cols → ~35 px cell
 *   md 320 px → 7 cols → ~42 px cell
 *   lg 380 px → 7 cols → ~50 px cell
 */
const popoverConfig = {
  sm: {
    width: 280,
    headerPadding: '8px 10px',
    gridPadding: '0 10px 6px',
    monthYearGridPadding: '6px 10px',
    headerFontSize: '13px',
    weekdayFontSize: '10px',
    dayFontSize: '12px',
    timePadding: '8px 10px',
    timeLabelFontSize: '11px',
  },
  md: {
    width: 320,
    headerPadding: '10px 12px',
    gridPadding: '0 12px 8px',
    monthYearGridPadding: '8px 12px',
    headerFontSize: '14px',
    weekdayFontSize: '11px',
    dayFontSize: '13px',
    timePadding: '10px 12px',
    timeLabelFontSize: '12px',
  },
  lg: {
    width: 380,
    headerPadding: '12px 14px',
    gridPadding: '0 14px 10px',
    monthYearGridPadding: '10px 14px',
    headerFontSize: '16px',
    weekdayFontSize: '12px',
    dayFontSize: '14px',
    timePadding: '12px 14px',
    timeLabelFontSize: '13px',
  },
} as const;

// ─── Helpers ────────────────────────────────────────────────────────────────

const DAY_NAMES = ['Po', 'Út', 'St', 'Čt', 'Pá', 'So', 'Ne'];
const MONTH_NAMES = [
  'Leden', 'Únor', 'Březen', 'Duben', 'Květen', 'Červen',
  'Červenec', 'Srpen', 'Září', 'Říjen', 'Listopad', 'Prosinec',
];

/** Vrátí pole dat pro kalendářní mřížku (6 řádků × 7 sloupců). */
function getCalendarDays(year: number, month: number, firstDayOfWeek: number): Date[] {
  const firstOfMonth = new Date(year, month, 1);
  let dayOfWeek = firstOfMonth.getDay(); // 0=Sunday
  // Převod na ISO index (0=Monday) a posun dle firstDayOfWeek
  dayOfWeek = (dayOfWeek === 0 ? 7 : dayOfWeek) - firstDayOfWeek;
  if (dayOfWeek < 0) dayOfWeek += 7;

  const start = new Date(year, month, 1 - dayOfWeek);
  const days: Date[] = [];
  for (let i = 0; i < 42; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    days.push(d);
  }
  return days;
}

/** Formátuje datum jako dd.mm.yyyy */
function formatDate(d: Date): string {
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  return `${dd}.${mm}.${d.getFullYear()}`;
}

/** Formátuje datum s časem jako dd.mm.yyyy HH:mm */
function formatDateTime(d: Date): string {
  const hh = String(d.getHours()).padStart(2, '0');
  const min = String(d.getMinutes()).padStart(2, '0');
  return `${formatDate(d)} ${hh}:${min}`;
}

/** Porovná dva datumy jen podle dne (bez času). */
function isSameDay(a: Date, b: Date): boolean {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

/** Je datum v rozmezí (inkluzivně)? */
function isInRange(d: Date, start: Date, end: Date): boolean {
  const t = d.getTime();
  const s = Math.min(start.getTime(), end.getTime());
  const e = Math.max(start.getTime(), end.getTime());
  return t >= s && t <= e;
}

/** Je datum dnešní? */
function isToday(d: Date): boolean {
  return isSameDay(d, new Date());
}

// ─── Types ──────────────────────────────────────────────────────────────────

export type DatePickerSize = 'xs' | 'sm' | 'md' | 'lg';

interface DatePickerBaseProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue' | 'placeholder' | 'children'> {
  /**
   * Zobrazí výběr času (hodiny a minuty) pod kalendářem.
   * @default false
   */
  showTime?: boolean;
  /**
   * Řízené otevření kalendářového popoveru. Pokud je zadáno, komponenta je
   * "controlled" — stav otevření řídí rodič a reaguje na `onOpenChange`.
   */
  open?: boolean;
  /**
   * Výchozí stav otevření pro neřízené (uncontrolled) použití.
   * @default false
   */
  defaultOpen?: boolean;
  /** Voláno při požadavku na otevření / zavření popoveru (`true` = otevřít). */
  onOpenChange?: (open: boolean) => void;
  /**
   * Popisek zobrazený nad vstupním polem.
   * Stylizován velkými písmeny dle SM-UI design systému.
   */
  label?: string;
  /** Zástupný text zobrazený při prázdné hodnotě. */
  placeholder?: string;
  /**
   * Při `true` se pole zobrazí jako nevalidní (červený okraj).
   * Při zadání řetězce se pod polem zobrazí chybová zpráva.
   */
  error?: boolean | string;
  /** Nápovědný text zobrazený pod vstupním polem. */
  helperText?: string;
  /** Zakáže celý DatePicker. @default false */
  disabled?: boolean;
  /**
   * Při `true` je DatePicker neinteraktivní a zobrazí spinner.
   * @default false
   */
  loading?: boolean;
  /** Zobrazí tlačítko pro vymazání výběru. @default false */
  clearable?: boolean;
  /**
   * Velikostní preset (výška 28 / 32 / 36 / 40 px).
   * @default 'md'
   */
  size?: DatePickerSize;
  /** Roztáhne pole na celou šířku kontejneru. @default false */
  fullWidth?: boolean;
  /** Označí pole jako povinné (hvězdička u popisku). */
  required?: boolean;
  /** Minimální datum, které lze vybrat. */
  minDate?: Date;
  /** Maximální datum, které lze vybrat. */
  maxDate?: Date;
  /** Předvolby zobrazené v levém sloupci popoveru. */
  presets?: Array<{ label: string; value: Date | [Date, Date] }>;
  /** Hlavička sekce předvoleb. @default 'Rychlý výběr' */
  presetsLabel?: string;
  /** Disable specific dates. Vrací true = den je grayed-out. */
  disabledDates?: (date: Date) => boolean;
  /**
   * První den v týdnu (ISO: 1=pondělí).
   * @default 1
   */
  firstDayOfWeek?: number;
  /** Další inline styly pro kořenový obal. */
  style?: React.CSSProperties;
  /** Dodatečná CSS třída pro kořenový obal. */
  className?: string;
}

export interface DatePickerSingleProps extends DatePickerBaseProps {
  /**
   * Režim výběru data. `'single'` — výběr jednoho data.
   * @default 'single'
   */
  mode?: 'single';
  /** Aktuální hodnota. */
  value?: Date | null;
  /** Voláno při změně výběru. */
  onChange?: (value: Date | null) => void;
}

export interface DatePickerRangeProps extends DatePickerBaseProps {
  /** Režim výběru data. `'range'` — výběr rozsahu (od–do). */
  mode: 'range';
  /** Aktuální hodnota rozsahu. */
  value?: [Date | null, Date | null];
  /** Voláno při změně výběru. Při rozpracovaném výběru je konec `null`. */
  onChange?: (value: [Date | null, Date | null]) => void;
}

/** Props podle `mode`: `onChange` / `value` jsou typované pro `single` i `range`. */
export type DatePickerProps = DatePickerSingleProps | DatePickerRangeProps;

export interface DatePickerGroupProps {
  /** Text popisku nad DatePickerem, velkými písmeny dle SM-UI design systému. */
  label: string;
  /** `htmlFor` propojující `<label>` s DatePickerem. Automaticky generováno, pokud chybí. */
  htmlFor?: string;
  /** DatePicker element(y) vykreslené uvnitř skupiny. */
  children?: React.ReactNode;
  /** Další inline styly pro obal. */
  style?: React.CSSProperties;
  /** Dodatečná CSS třída pro obal. */
  className?: string;
}

// ─── DatePicker ─────────────────────────────────────────────────────────────

/**
 * Výběr data (a volitelně času) dle SM-UI design systému.
 *
 * Podporuje jednoduchý výběr / rozsah, volitelný výběr času,
 * omezení min/max datem, chybový stav a tmavý / světlý režim.
 *
 * Dropdown se vykresluje přes React portál, takže ho neořízne
 * rodičovský kontejner s `overflow: hidden`.
 *
 * @example
 * ```tsx
 * // Jednoduchý výběr
 * <DatePicker
 *   label="Datum narození"
 *   value={datum}
 *   onChange={setDatum}
 *   clearable
 * />
 *
 * // Rozsah s časem
 * <DatePicker
 *   mode="range"
 *   showTime
 *   value={rozsah}
 *   onChange={setRozsah}
 *   placeholder="Vyberte rozsah…"
 * />
 * ```
 */
export const DatePicker: React.FC<DatePickerProps> = ({
  mode = 'single',
  showTime = false,
  open: openProp,
  defaultOpen,
  onOpenChange,
  value,
  onChange,
  label,
  placeholder,
  error,
  helperText,
  disabled = false,
  loading = false,
  clearable = false,
  size = 'md',
  fullWidth = false,
  required,
  minDate,
  maxDate,
  presets,
  presetsLabel = 'Rychlý výběr',
  disabledDates,
  firstDayOfWeek = 1,
  style,
  className,
  ...rest
}) => {
  const theme = useTheme();
  const t = tokens[theme];
  const autoId = useId();
  const labelId = `${autoId}-label`;
  const sc = sizeConfig[size];
  const pc = popoverConfig[size === 'xs' ? 'sm' : size];
  const emit = onChange as ((v: Date | null | [Date | null, Date | null]) => void) | undefined;
  // Konec rozsahu: čas z předchozí hodnoty se podrží, aby druhý klik neresetoval na 00:00
  const lastEndTimeRef = useRef<[number, number] | null>(null);

  const triggerRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isOpenControlled = openProp !== undefined;
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen ?? false);
  const open = isOpenControlled ? !!openProp : uncontrolledOpen;
  const setOpen = useCallback((next: boolean) => {
    if (!isOpenControlled) setUncontrolledOpen(next);
    onOpenChange?.(next);
  }, [isOpenControlled, onOpenChange]);

  const [visible, setVisible] = useState(false);
  const [animState, setAnimState] = useState<'idle' | 'opening' | 'open' | 'closing'>('idle');
  const [dropdownPos, setDropdownPos] = useState<{ top: number; left: number; width: number; openAbove: boolean }>({ top: 0, left: 0, width: 0, openAbove: false });
  const [hoveredDay, setHoveredDay] = useState<Date | null>(null);

  // Kalendář stav
  const now = new Date();
  const [viewYear, setViewYear] = useState(now.getFullYear());
  const [viewMonth, setViewMonth] = useState(now.getMonth());
  const [viewMode, setViewMode] = useState<'days' | 'months' | 'years'>('days');

  // Range: fáze výběru (0 = žádný start, 1 = start vybrán, čeká se na konec)
  const [rangePhase, setRangePhase] = useState<0 | 1>(0);

  const isDisabled = disabled || loading;
  const hasError = Boolean(error);
  const errorMessage = typeof error === 'string' ? error : undefined;

  // ── Normalizace hodnoty ────────────────────────────────────────────────

  const singleValue: Date | null = mode === 'single' && value instanceof Date ? value : null;
  const rangeValue: [Date | null, Date | null] = mode === 'range' && Array.isArray(value)
    ? value as [Date | null, Date | null]
    : [null, null];

  const hasValue = mode === 'single' ? singleValue !== null : (rangeValue[0] !== null || rangeValue[1] !== null);
  const showClear = clearable && hasValue && !isDisabled;

  // ── Zobrazení formátované hodnoty ──────────────────────────────────────

  const displayValue = (() => {
    if (mode === 'single') {
      if (!singleValue) return '';
      return showTime ? formatDateTime(singleValue) : formatDate(singleValue);
    }
    const [s, e] = rangeValue;
    if (!s && !e) return '';
    const fmt = showTime ? formatDateTime : formatDate;
    return `${s ? fmt(s) : '…'} – ${e ? fmt(e) : '…'}`;
  })();

  const placeholderText = placeholder ?? (mode === 'single'
    ? (showTime ? 'dd.mm.rrrr hh:mm' : 'dd.mm.rrrr')
    : (showTime ? 'dd.mm.rrrr hh:mm – dd.mm.rrrr hh:mm' : 'dd.mm.rrrr – dd.mm.rrrr'));

  // ── Open / close with animation ───────────────────────────────────────

  const doOpen = useCallback(() => setOpen(true), [setOpen]);
  const doClose = useCallback(() => setOpen(false), [setOpen]);

  // Overlay stack: Escape jen pro nejvyšší overlay, z-index nad rodičem (Modal / Popover)
  const { zIndex, contextValue, contains } = useOverlay({
    open,
    kind: 'popover',
    onEscape: doClose,
    getNodes: () => [triggerRef.current, dropdownRef.current],
  });

  // Drive mount + open/close animation from the `open` flag, so it works
  // identically for controlled (`open` prop) and uncontrolled usage.
  useEffect(() => {
    if (open) {
      // Nastavit view na aktuální vybraný měsíc
      const refDate = mode === 'single' ? singleValue : rangeValue[0];
      if (refDate) {
        setViewYear(refDate.getFullYear());
        setViewMonth(refDate.getMonth());
      }
      setViewMode('days');
      setVisible(true);
      setAnimState('opening');
      // Two chained frames guarantee a painted 'opening' frame before 'open',
      // so the enter transition always plays.
      let raf2 = 0;
      const raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => setAnimState('open'));
      });
      return () => { cancelAnimationFrame(raf1); cancelAnimationFrame(raf2); };
    }
    if (visible) {
      setAnimState('closing');
      // Abandon any half-finished range selection so the next open starts fresh.
      setRangePhase(0);
      const timer = setTimeout(() => {
        setVisible(false);
        setAnimState('idle');
      }, ANIM_DURATION);
      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // ── Position the portal dropdown ──────────────────────────────────────

  const updatePosition = useCallback(() => {
    if (!triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const dropdownHeight = dropdownRef.current?.offsetHeight ?? 380;
    const spaceBelow = window.innerHeight - rect.bottom - 6;
    const spaceAbove = rect.top - 6;
    const openAbove = spaceBelow < dropdownHeight && spaceAbove > spaceBelow;

    // Popover has its own fixed width per `size` — it does NOT stretch to the
    // trigger. Account for the optional presets sidebar (140 px wide). Also
    // clamp the right edge inside the viewport so the popover doesn't get cut
    // off when the trigger sits near the right margin.
    const popoverWidth = pc.width + ((presets && presets.length > 0) ? 140 : 0);
    const maxLeft = Math.max(8, window.innerWidth - popoverWidth - 8);
    const left = Math.min(rect.left, maxLeft);

    setDropdownPos({
      top: openAbove ? rect.top - 6 : rect.bottom + 6,
      left,
      width: popoverWidth,
      openAbove,
    });
  }, [pc.width, presets]);

  useEffect(() => {
    if (!visible) return;
    updatePosition();
    window.addEventListener('scroll', updatePosition, true);
    window.addEventListener('resize', updatePosition);
    return () => {
      window.removeEventListener('scroll', updatePosition, true);
      window.removeEventListener('resize', updatePosition);
    };
  }, [visible, updatePosition]);

  // ── Close on outside click ────────────────────────────────────────────

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (!contains(e.target)) doClose();
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open, doClose, contains]);

  // ── Keyboard ──────────────────────────────────────────────────────────

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (isDisabled) return;
    if (e.key === 'Escape' && open) {
      e.preventDefault();
      doClose();
    }
    if ((e.key === 'Enter' || e.key === ' ') && !open) {
      e.preventDefault();
      doOpen();
    }
  };

  // ── Day click handler ─────────────────────────────────────────────────

  const isDayDisabled = useCallback((d: Date): boolean => {
    if (minDate) {
      const min = new Date(minDate.getFullYear(), minDate.getMonth(), minDate.getDate());
      if (d < min) return true;
    }
    if (maxDate) {
      const max = new Date(maxDate.getFullYear(), maxDate.getMonth(), maxDate.getDate());
      if (d > max) return true;
    }
    if (disabledDates && disabledDates(d)) return true;
    return false;
  }, [minDate, maxDate, disabledDates]);

  const handleDayClick = useCallback((d: Date) => {
    if (isDayDisabled(d)) return;
    if (!emit) return;

    if (mode === 'single') {
      // Přenést čas z předchozí hodnoty, pokud showTime
      if (showTime && singleValue) {
        d.setHours(singleValue.getHours(), singleValue.getMinutes());
      }
      emit(new Date(d));
      if (!showTime) doClose();
    } else {
      // Range mode
      if (rangePhase === 0) {
        // Přenést čas
        if (showTime && rangeValue[0]) {
          d.setHours(rangeValue[0].getHours(), rangeValue[0].getMinutes());
        }
        // Zapamatovat čas dosavadního konce pro druhý klik
        const prevEnd = rangeValue[1] ?? rangeValue[0];
        lastEndTimeRef.current = prevEnd ? [prevEnd.getHours(), prevEnd.getMinutes()] : null;
        emit([new Date(d), null]);
        setRangePhase(1);
      } else {
        const start = rangeValue[0]!;
        if (showTime) {
          const [h, m] = rangeValue[1]
            ? [rangeValue[1].getHours(), rangeValue[1].getMinutes()]
            : lastEndTimeRef.current ?? [start.getHours(), start.getMinutes()];
          d.setHours(h, m);
        }
        const [s, e] = d >= start ? [start, new Date(d)] : [new Date(d), start];
        emit([s, e]);
        setRangePhase(0);
        if (!showTime) doClose();
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, showTime, singleValue, rangeValue, rangePhase, emit, doClose, isDayDisabled]);

  // ── Time change handlers ──────────────────────────────────────────────

  const setTimePart = useCallback((which: 'hour' | 'minute', num: number, index?: number) => {
    if (!emit) return;

    // Base date used when no date is selected yet — midnight today, so the
    // untouched time part stays 00 instead of leaking the current wall clock.
    const freshBase = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };

    if (mode === 'single') {
      const d = singleValue ? new Date(singleValue) : freshBase();
      if (which === 'hour') d.setHours(num);
      else d.setMinutes(num);
      emit(d);
    } else {
      const idx = index ?? 0;
      const arr: [Date | null, Date | null] = [
        rangeValue[0] ? new Date(rangeValue[0]) : null,
        rangeValue[1] ? new Date(rangeValue[1]) : null,
      ];
      const d = arr[idx] ?? freshBase();
      if (which === 'hour') d.setHours(num);
      else d.setMinutes(num);
      arr[idx] = d;
      emit(arr);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, singleValue, rangeValue, emit]);

  // ── Navigation ────────────────────────────────────────────────────────

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear((y) => y - 1); }
    else setViewMonth((m) => m - 1);
  };

  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear((y) => y + 1); }
    else setViewMonth((m) => m + 1);
  };

  // ── Clear handler ─────────────────────────────────────────────────────

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!emit) return;
    if (mode === 'single') emit(null);
    else emit([null, null]);
    setRangePhase(0);
  };

  // ── Animation styles ──────────────────────────────────────────────────

  const getDropdownAnimStyle = (): React.CSSProperties => {
    const above = dropdownPos.openAbove;
    const slideIn = above ? 'translateY(8px)' : 'translateY(-8px)';
    const slideOut = above ? 'translateY(6px)' : 'translateY(-6px)';
    const base: React.CSSProperties = {
      transition: `opacity ${ANIM_DURATION}ms cubic-bezier(0.16, 1, 0.3, 1), transform ${ANIM_DURATION}ms cubic-bezier(0.16, 1, 0.3, 1)`,
    };
    if (animState === 'opening' || animState === 'idle') {
      return { ...base, opacity: 0, transform: `${slideIn} scale(0.97)` };
    }
    if (animState === 'open') {
      return { ...base, opacity: 1, transform: 'translateY(0) scale(1)' };
    }
    return { ...base, opacity: 0, transform: `${slideOut} scale(0.98)`, pointerEvents: 'none' };
  };

  // ── Calendar days ─────────────────────────────────────────────────────

  const calendarDays = getCalendarDays(viewYear, viewMonth, firstDayOfWeek);

  // ── Render time inputs ────────────────────────────────────────────────

  const renderTimeInputs = (dateVal: Date | null, rangeIdx?: number) => {
    const h = dateVal ? dateVal.getHours() : 0;
    const m = dateVal ? dateVal.getMinutes() : 0;

    const baseStyle: React.CSSProperties = {
      width: '42px',
      background: 'transparent',
      borderRadius: '4px',
      padding: '4px 6px',
      fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
      fontSize: '13px',
      color: t.text,
      textAlign: 'center',
      outline: 'none',
      boxSizing: 'border-box',
    };

    const labelSuffix = rangeIdx === undefined ? '' : rangeIdx === 0 ? ' (od)' : ' (do)';

    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
        <TimeField
          value={h}
          max={23}
          onCommit={(n) => setTimePart('hour', n, rangeIdx)}
          ariaLabel={`Hodiny${labelSuffix}`}
          baseStyle={baseStyle}
          borderColor={t.border}
          focusBorderColor={t.borderFocus}
        />
        <span style={{ color: t.text, fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)", fontSize: '13px' }}>:</span>
        <TimeField
          value={m}
          max={59}
          onCommit={(n) => setTimePart('minute', n, rangeIdx)}
          ariaLabel={`Minuty${labelSuffix}`}
          baseStyle={baseStyle}
          borderColor={t.border}
          focusBorderColor={t.borderFocus}
        />
      </div>
    );
  };

  // ── Render month selection ────────────────────────────────────────────

  const renderMonthView = () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px', padding: pc.monthYearGridPadding }}>
      {MONTH_NAMES.map((name, idx) => {
        const isCurrentMonth = idx === viewMonth;
        return (
          <button
            key={idx}
            type="button"
            onClick={() => { setViewMonth(idx); setViewMode('days'); }}
            style={{
              background: isCurrentMonth ? t.daySelected : 'transparent',
              color: isCurrentMonth ? t.daySelectedText : t.text,
              border: 'none',
              borderRadius: '6px',
              padding: '8px 4px',
              fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
              fontSize: pc.dayFontSize,
              cursor: 'pointer',
              transition: 'background-color 0.12s ease',
            }}
            onMouseEnter={(e) => {
              if (!isCurrentMonth) (e.target as HTMLElement).style.backgroundColor = t.dayHover;
            }}
            onMouseLeave={(e) => {
              if (!isCurrentMonth) (e.target as HTMLElement).style.backgroundColor = 'transparent';
            }}
          >
            {name}
          </button>
        );
      })}
    </div>
  );

  // ── Render year selection ─────────────────────────────────────────────

  const renderYearView = () => {
    const startYear = Math.floor(viewYear / 12) * 12;
    const years = Array.from({ length: 12 }, (_, i) => startYear + i);

    return (
      <>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: pc.monthYearGridPadding }}>
          <button
            type="button"
            onClick={() => setViewYear((y) => y - 12)}
            style={{
              background: 'none', border: 'none', cursor: 'pointer', padding: '4px',
              borderRadius: '4px', display: 'flex', alignItems: 'center',
            }}
          >
            <CaretLeftIcon size={16} color={t.text} />
          </button>
          <span style={{ fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)", fontSize: pc.headerFontSize, color: t.text }}>
            {startYear} – {startYear + 11}
          </span>
          <button
            type="button"
            onClick={() => setViewYear((y) => y + 12)}
            style={{
              background: 'none', border: 'none', cursor: 'pointer', padding: '4px',
              borderRadius: '4px', display: 'flex', alignItems: 'center',
            }}
          >
            <CaretRightIcon size={16} color={t.text} />
          </button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px', padding: pc.monthYearGridPadding }}>
          {years.map((y) => {
            const isCurrent = y === viewYear;
            return (
              <button
                key={y}
                type="button"
                onClick={() => { setViewYear(y); setViewMode('months'); }}
                style={{
                  background: isCurrent ? t.daySelected : 'transparent',
                  color: isCurrent ? t.daySelectedText : t.text,
                  border: 'none',
                  borderRadius: '6px',
                  padding: '8px 4px',
                  fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
                  fontSize: pc.dayFontSize,
                  cursor: 'pointer',
                  transition: 'background-color 0.12s ease',
                }}
                onMouseEnter={(e) => {
                  if (!isCurrent) (e.target as HTMLElement).style.backgroundColor = t.dayHover;
                }}
                onMouseLeave={(e) => {
                  if (!isCurrent) (e.target as HTMLElement).style.backgroundColor = 'transparent';
                }}
              >
                {y}
              </button>
            );
          })}
        </div>
      </>
    );
  };

  // ── Dropdown ──────────────────────────────────────────────────────────

  const dropdown = visible
    ? createPortal(
      <OverlayContext.Provider value={contextValue}>
      <div
        ref={dropdownRef}
        style={{
          position: 'fixed',
          ...(dropdownPos.openAbove
            ? { bottom: window.innerHeight - dropdownPos.top, left: dropdownPos.left }
            : { top: dropdownPos.top, left: dropdownPos.left }),
          width: dropdownPos.width,
          backgroundColor: t.dropdownBg,
          border: `1px solid ${t.dropdownBorder}`,
          borderRadius: '12px',
          boxShadow: theme === 'dark'
            ? '0 12px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04) inset'
            : '0 12px 40px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.03) inset',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          zIndex,
          overflow: 'hidden',
          boxSizing: 'border-box',
          transformOrigin: dropdownPos.openAbove ? 'bottom center' : 'top center',
          ...getDropdownAnimStyle(),
        }}
      >
        <div style={{ display: 'flex' }}>
          {/* Presets sidebar */}
          {presets && presets.length > 0 && (
            <div style={{
              width: '140px',
              flexShrink: 0,
              borderRight: `1px solid ${t.dropdownBorder}`,
              padding: '8px',
              overflowY: 'auto',
              maxHeight: '320px',
            }}>
              <div style={{
                fontFamily: "var(--sm-ui-font-display, 'Zalando Sans Expanded', sans-serif)",
                fontSize: '9px',
                fontWeight: 500,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: t.dayOutside,
                padding: '4px 6px 8px',
                userSelect: 'none',
              }}>
                {presetsLabel}
              </div>
              {presets.map((preset, pIdx) => {
                const isActive = (() => {
                  if (mode === 'range' && Array.isArray(preset.value)) {
                    const [rs, re] = rangeValue;
                    const [ps, pe] = preset.value;
                    return rs && re && ps && pe
                      && rs.getFullYear() === ps.getFullYear() && rs.getMonth() === ps.getMonth() && rs.getDate() === ps.getDate()
                      && re.getFullYear() === pe.getFullYear() && re.getMonth() === pe.getMonth() && re.getDate() === pe.getDate();
                  }
                  if (!Array.isArray(preset.value) && singleValue) {
                    return singleValue.getFullYear() === preset.value.getFullYear()
                      && singleValue.getMonth() === preset.value.getMonth()
                      && singleValue.getDate() === preset.value.getDate();
                  }
                  return false;
                })();

                return (
                  <div
                    key={pIdx}
                    style={{
                      padding: '7px 8px',
                      borderRadius: '6px',
                      fontSize: '13px',
                      fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
                      color: isActive ? t.daySelected : t.text,
                      fontWeight: isActive ? 600 : 400,
                      backgroundColor: isActive ? `${t.daySelected}18` : 'transparent',
                      cursor: 'pointer',
                      userSelect: 'none',
                      transition: 'background-color 0.12s ease',
                      marginBottom: '1px',
                    }}
                    onClick={() => {
                      emit?.(preset.value);
                      doClose();
                    }}
                    onMouseEnter={(e) => { if (!isActive) (e.currentTarget as HTMLElement).style.backgroundColor = t.dayHover; }}
                    onMouseLeave={(e) => { if (!isActive) (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent'; }}
                  >
                    {preset.label}
                  </div>
                );
              })}
            </div>
          )}
          <div style={{ flex: 1, minWidth: 0 }}>
            {viewMode === 'years' ? renderYearView() : viewMode === 'months' ? (
              <>
                {/* Hlavička — zpět na rok */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: pc.headerPadding }}>
                  <button
                    type="button"
                    onClick={() => setViewMode('years')}
                    style={{
                      background: 'none', border: 'none', cursor: 'pointer',
                      fontFamily: "var(--sm-ui-font-display, 'Zalando Sans Expanded', sans-serif)", fontSize: pc.headerFontSize,
                      fontWeight: 500, color: t.text, padding: '4px 8px', borderRadius: '4px',
                    }}
                  >
                    {viewYear}
                  </button>
                </div>
                {renderMonthView()}
              </>
            ) : (
              <>
                {/* Hlavička měsíce */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: pc.headerPadding,
                }}>
                  <button
                    type="button"
                    onClick={prevMonth}
                    style={{
                      background: 'none', border: 'none', cursor: 'pointer', padding: '4px',
                      borderRadius: '4px', display: 'flex', alignItems: 'center',
                    }}
                  >
                    <CaretLeftIcon size={16} color={t.text} />
                  </button>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <button
                      type="button"
                      onClick={() => setViewMode('months')}
                      style={{
                        background: 'none', border: 'none', cursor: 'pointer',
                        fontFamily: "var(--sm-ui-font-display, 'Zalando Sans Expanded', sans-serif)", fontSize: pc.headerFontSize,
                        fontWeight: 500, color: t.text, padding: '4px 8px', borderRadius: '4px',
                      }}
                    >
                      {MONTH_NAMES[viewMonth]}
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('years')}
                      style={{
                        background: 'none', border: 'none', cursor: 'pointer',
                        fontFamily: "var(--sm-ui-font-display, 'Zalando Sans Expanded', sans-serif)", fontSize: pc.headerFontSize,
                        fontWeight: 500, color: t.text, padding: '4px 8px', borderRadius: '4px',
                      }}
                    >
                      {viewYear}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={nextMonth}
                    style={{
                      background: 'none', border: 'none', cursor: 'pointer', padding: '4px',
                      borderRadius: '4px', display: 'flex', alignItems: 'center',
                    }}
                  >
                    <CaretRightIcon size={16} color={t.text} />
                  </button>
                </div>

                {/* Dny v týdnu */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(7, 1fr)',
                  padding: pc.gridPadding.replace(/(\d+px)$/, '4px'),
                  gap: '0',
                }}>
                  {DAY_NAMES.map((name) => (
                    <div
                      key={name}
                      style={{
                        textAlign: 'center',
                        fontFamily: "var(--sm-ui-font-display, 'Zalando Sans Expanded', sans-serif)",
                        fontSize: pc.weekdayFontSize,
                        fontWeight: 400,
                        color: t.placeholder,
                        padding: '4px 0',
                        userSelect: 'none',
                      }}
                    >
                      {name}
                    </div>
                  ))}
                </div>

                {/* Kalendářní mřížka */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(7, 1fr)',
                  padding: pc.gridPadding,
                  gap: '2px',
                }}>
                  {calendarDays.map((day, idx) => {
                    const isOutside = day.getMonth() !== viewMonth;
                    const isDis = isDayDisabled(day);
                    const isTod = isToday(day);

                    // Výběr logika
                    let isSelected = false;
                    let isRangeStart = false;
                    let isRangeEnd = false;
                    let isRangeMiddle = false;

                    if (mode === 'single' && singleValue) {
                      isSelected = isSameDay(day, singleValue);
                    } else if (mode === 'range') {
                      const [s, e] = rangeValue;
                      if (s && isSameDay(day, s)) { isRangeStart = true; isSelected = true; }
                      if (e && isSameDay(day, e)) { isRangeEnd = true; isSelected = true; }
                      if (s && e && isInRange(day, s, e) && !isRangeStart && !isRangeEnd) {
                        isRangeMiddle = true;
                      }
                      // Hover preview pro range
                      if (rangePhase === 1 && s && hoveredDay && !isDis) {
                        if (isSameDay(day, hoveredDay) && !isSameDay(day, s)) {
                          isSelected = true;
                        }
                        if (isInRange(day, s, hoveredDay) && !isSameDay(day, s) && !isSameDay(day, hoveredDay)) {
                          isRangeMiddle = true;
                        }
                      }
                    }

                    let bg: string = 'transparent';
                    let color: string = t.text;

                    if (isSelected) {
                      bg = t.daySelected;
                      color = t.daySelectedText;
                    } else if (isRangeMiddle) {
                      bg = t.dayRangeMiddle;
                    }

                    if (isOutside) {
                      color = isSelected ? t.daySelectedText : t.dayOutside;
                    }
                    if (isDis) {
                      color = t.dayDisabled;
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={isDis}
                        onClick={() => handleDayClick(day)}
                        onMouseEnter={() => { if (!isDis) setHoveredDay(day); }}
                        onMouseLeave={() => setHoveredDay(null)}
                        style={{
                          position: 'relative',
                          width: '100%',
                          aspectRatio: '1',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          background: bg,
                          color,
                          border: 'none',
                          borderRadius: isRangeStart ? '6px 0 0 6px'
                            : isRangeEnd ? '0 6px 6px 0'
                              : isRangeMiddle ? '0'
                                : '6px',
                          fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
                          fontSize: pc.dayFontSize,
                          fontWeight: isSelected ? 600 : 400,
                          cursor: isDis ? 'not-allowed' : 'pointer',
                          opacity: isDis ? 0.4 : 1,
                          transition: 'background-color 0.1s ease',
                          outline: isTod && !isSelected ? `1.5px solid ${t.dayToday}` : 'none',
                          outlineOffset: '-1.5px',
                          padding: 0,
                          boxSizing: 'border-box',
                        }}
                      >
                        {day.getDate()}
                      </button>
                    );
                  })}
                </div>

                {/* Výběr času */}
                {showTime && (
                  <div style={{
                    borderTop: `1px solid ${t.divider}`,
                    padding: pc.timePadding,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: mode === 'range' ? 'space-between' : 'center',
                    gap: '8px',
                  }}>
                    {mode === 'single' ? (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)", fontSize: pc.timeLabelFontSize, color: t.placeholder }}>Čas:</span>
                        {renderTimeInputs(singleValue)}
                      </div>
                    ) : (
                      <>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span style={{ fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)", fontSize: pc.timeLabelFontSize, color: t.placeholder }}>Od:</span>
                          {renderTimeInputs(rangeValue[0], 0)}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span style={{ fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)", fontSize: pc.timeLabelFontSize, color: t.placeholder }}>Do:</span>
                          {renderTimeInputs(rangeValue[1], 1)}
                        </div>
                      </>
                    )}
                  </div>
                )}
              </>
            )}
          </div>{/* end flex-1 content */}
        </div>{/* end flex row */}
      </div>
      </OverlayContext.Provider>,
      document.body
    )
    : null;

  // ── Trigger styles ────────────────────────────────────────────────────

  const triggerStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: sc.gap,
    backgroundColor: isDisabled ? t.backgroundDisabled : t.background,
    border: `1px solid ${hasError ? t.borderError : open ? t.borderFocus : t.border}`,
    borderRadius: '8px',
    padding: sc.padding,
    height: sc.height,
    boxSizing: 'border-box',
    transition: 'border-color 0.15s ease',
    opacity: isDisabled ? 0.6 : 1,
    cursor: isDisabled ? 'not-allowed' : 'pointer',
    userSelect: 'none',
    outline: 'none',
  };

  const labelStyle: React.CSSProperties = {
    fontFamily: "var(--sm-ui-font-display, 'Zalando Sans Expanded', sans-serif)",
    fontStyle: 'normal',
    fontWeight: 400,
    fontSize: '10px',
    lineHeight: 1.2,
    textTransform: 'uppercase',
    color: t.label,
    userSelect: 'none',
  };

  const bottomTextStyle: React.CSSProperties = {
    fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
    fontSize: '12px',
    lineHeight: 1.3,
  };

  return (
    <div
      {...rest}
      style={{
        display: fullWidth ? 'flex' : 'inline-flex',
        flexDirection: 'column',
        gap: `${fieldLabelGap}px`,
        width: fullWidth ? '100%' : undefined,
        ...style,
      }}
      className={className}
    >
      {label && (
        <label id={labelId} htmlFor={autoId} style={labelStyle}>
          {label}
          {required && <span style={{ color: t.borderError, marginLeft: '3px' }}>*</span>}
        </label>
      )}

      <div
        ref={triggerRef}
        id={autoId}
        role="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-disabled={isDisabled || undefined}
        aria-labelledby={label ? labelId : undefined}
        tabIndex={isDisabled ? -1 : 0}
        style={triggerStyle}
        onClick={() => { if (!isDisabled) { open ? doClose() : doOpen(); } }}
        onKeyDown={handleKeyDown}
      >
        {/* Hodnota */}
        <div style={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
          <span style={{
            fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
            fontSize: sc.fontSize,
            color: displayValue ? t.text : t.placeholder,
            lineHeight: 1.2,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            minWidth: 0,
          }}>
            {displayValue || placeholderText}
          </span>
        </div>

        {/* Akce */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flexShrink: 0 }}>
          {showClear && (
            <button
              type="button"
              aria-label="Vymazat výběr"
              style={{
                cursor: 'pointer', display: 'flex', alignItems: 'center', padding: '2px', margin: 0,
                background: 'transparent', border: 'none', borderRadius: '4px', outline: 'none',
              }}
              onClick={handleClear}
              onKeyDown={(e) => e.stopPropagation()}
              onFocus={(e) => { e.currentTarget.style.boxShadow = `0 0 0 2px ${t.borderFocus}`; }}
              onBlur={(e) => { e.currentTarget.style.boxShadow = 'none'; }}
            >
              <XIcon size={sc.iconSize - 2} color={t.placeholder} />
            </button>
          )}
          {loading
            ? <Spinner size={sc.iconSize} color={t.placeholder} />
            : <CalendarBlankIcon size={sc.iconSize} color={t.placeholder} />
          }
        </div>
      </div>

      {errorMessage && (
        <span style={{ ...bottomTextStyle, color: t.borderError }}>
          {errorMessage}
        </span>
      )}
      {!errorMessage && helperText && (
        <span style={{ ...bottomTextStyle, color: t.helperText }}>
          {helperText}
        </span>
      )}

      {dropdown}
    </div>
  );
};

DatePicker.displayName = 'DatePicker';

// ─── DatePickerGroup ────────────────────────────────────────────────────────

/**
 * Obalí `<DatePicker>` skupinou s popiskem, vizuálně odpovídá `InputGroup`.
 *
 * @example
 * ```tsx
 * <DatePickerGroup label="Datum akce">
 *   <DatePicker value={datum} onChange={setDatum} />
 * </DatePickerGroup>
 * ```
 */
export const DatePickerGroup: React.FC<DatePickerGroupProps> = ({
  label,
  htmlFor,
  children,
  style,
  className,
}) => {
  const theme = useTheme();
  const autoId = useId();
  const labelFor = htmlFor ?? autoId;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: `${fieldLabelGap}px`, ...style }} className={className}>
      <label
        htmlFor={labelFor}
        style={{
          fontFamily: "var(--sm-ui-font-display, 'Zalando Sans Expanded', sans-serif)",
          fontStyle: 'normal',
          fontWeight: 400,
          fontSize: '10px',
          lineHeight: 1.2,
          textTransform: 'uppercase',
          color: tokens[theme].label,
          userSelect: 'none',
        }}
      >
        {label}
      </label>
      {children ?? <DatePicker />}
    </div>
  );
};

DatePickerGroup.displayName = 'DatePickerGroup';
