import React, { useState, useRef, useEffect, useCallback, useId, useMemo } from 'react';
import { useIsomorphicLayoutEffect } from '../../utils/isomorphicLayoutEffect';
import { createPortal } from 'react-dom';
import { CaretDown as CaretDownIcon, X as XIcon, Check as CheckIcon } from '@phosphor-icons/react';
import { useTheme } from '../../hooks/useTheme';
import { useOverlay, OverlayContext } from '../../hooks/useOverlayStack';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { ensurePlaceholderStyle, PLACEHOLDER_CLASS, placeholderVar } from '../../utils/placeholderStyle';
import { assignRef } from '../../utils/refs';
import { controlHeight, controlFontSize, controlPaddingX, controlIconSize, fieldLabelGap, focusRing } from '../../tokens';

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

// ─── Design tokens (mirroring Input) ────────────────────────────────────────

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
    dropdownBg: 'rgba(24,24,24,0.95)',
    dropdownBorder: 'rgba(255,255,255,0.12)',
    optionHover: 'rgba(255,255,255,0.06)',
    optionSelected: 'rgba(252,79,0,0.12)',
    optionSelectedText: '#FC4F00',
    groupText: 'rgba(255,255,255,0.4)',
    tagBg: 'rgba(255,255,255,0.12)',
    tagText: '#eaeaea',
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
    dropdownBg: 'rgba(255,255,255,0.95)',
    dropdownBorder: 'rgba(0,0,0,0.1)',
    optionHover: 'rgba(0,0,0,0.04)',
    optionSelected: 'rgba(252,79,0,0.08)',
    optionSelectedText: '#FC4F00',
    groupText: 'rgba(0,0,0,0.4)',
    tagBg: 'rgba(0,0,0,0.08)',
    tagText: '#1a1a1a',
    divider: 'rgba(0,0,0,0.06)',
    scrollbarThumb: 'rgba(0,0,0,0.15)',
  },
} as const;

// ─── Animation duration ──────────────────────────────────────────────────────

const ANIM_DURATION = 180; // ms

// ─── Size config ─────────────────────────────────────────────────────────────

// tagHeight = výška pole - 2px rámeček - 8px rezerva, aby se tagy vešly do fixní výšky
const sizeConfig = {
  xs: { height: controlHeight.xs, padX: controlPaddingX.xs, fontSize: `${controlFontSize.xs}px`, iconSize: controlIconSize.xs, gap: '6px', tagFont: '11px', tagHeight: 18 },
  sm: { height: controlHeight.sm, padX: controlPaddingX.sm, fontSize: `${controlFontSize.sm}px`, iconSize: controlIconSize.sm, gap: '8px', tagFont: '12px', tagHeight: 22 },
  md: { height: controlHeight.md, padX: controlPaddingX.md, fontSize: `${controlFontSize.md}px`, iconSize: controlIconSize.md, gap: '10px', tagFont: '13px', tagHeight: 26 },
  lg: { height: controlHeight.lg, padX: controlPaddingX.lg, fontSize: `${controlFontSize.lg}px`, iconSize: controlIconSize.lg, gap: '12px', tagFont: '14px', tagHeight: 30 },
} as const;

// ─── Types ───────────────────────────────────────────────────────────────────

export type SelectSize = 'xs' | 'sm' | 'md' | 'lg';
export type SelectValue = string | number;

export interface SelectOption<V = string> {
  /** Unikátní hodnota položky. */
  value: V;
  /** Zobrazovaný popisek. Pokud chybí, použije se `value`. */
  label?: string;
  /** Při `true` nelze položku vybrat. */
  disabled?: boolean;
}

/** Skupina položek (optgroup) — nadpis + vlastní položky. */
export interface SelectOptionGroup<V = string> {
  /** Nadpis skupiny. */
  label: string;
  /** Položky skupiny. */
  options: SelectOption<V>[];
}

export type SelectOptions<V = string> = (SelectOption<V> | SelectOptionGroup<V>)[];

interface SelectBaseProps<V>
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue' | 'children' | 'placeholder' | 'id' | 'style' | 'className' | 'onSelect'> {
  /** Dostupné položky k výběru. Položky lze seskupit: `{ label: 'Skupina', options: [...] }`. */
  options: SelectOptions<V>;

  // ── Chování ────────────────────────────────────────────────────────────

  /** Zobrazí textové pole pro filtrování položek. @default false */
  searchable?: boolean;
  /** Zakáže celý select. @default false */
  disabled?: boolean;
  /**
   * Při `true` je select neinteraktivní a místo šipky se zobrazí spinner.
   * Vhodné při asynchronním načítání položek.
   * @default false
   */
  loading?: boolean;
  /** Označí select jako nevalidní — přijímá `true` nebo textovou chybovou zprávu. */
  error?: boolean | string;

  /**
   * Async vyhledávání — když zadáno, filtrace nejede client-side.
   * Voláno s textem hledání, vrací Promise s novými options.
   */
  onSearch?: (query: string) => Promise<SelectOption<V>[]>;
  /** Povolí uživateli vytvořit novou hodnotu. @default false */
  creatable?: boolean;
  /** Callback při vytvoření nové hodnoty. */
  onCreateOption?: (label: string) => void;
  /**
   * Způsob zobrazení vybraných hodnot v multiple režimu.
   * - `'inline'` — tagy (výchozí)
   * - `'count'` — "N vybraných"
   * @default 'inline'
   */
  chipDisplay?: 'inline' | 'count';
  /** Vlastní renderování položky v seznamu (nahrazuje celý obsah řádku včetně fajfky). */
  renderOption?: (option: SelectOption<V>, selected: boolean) => React.ReactNode;
  /** Vlastní renderování vybrané hodnoty v triggeru. */
  renderValue?: (option: SelectOption<V>) => React.ReactNode;
  /** Voláno při otevření / zavření dropdownu. */
  onOpenChange?: (open: boolean) => void;

  // ── Zobrazení ──────────────────────────────────────────────────────────

  /**
   * Popisek zobrazený nad selectem.
   * Stylizován velkými písmeny dle SM-UI design systému.
   */
  label?: string;
  /** Označí select jako povinný (hvězdička u popisku, stejně jako `Input`). */
  required?: boolean;
  /** Zástupný text zobrazený při prázdném výběru. */
  placeholder?: string;
  /**
   * Velikostní preset (shodný s Input / DatePicker / Combobox). Výška pole:
   * xs 28 / sm 32 / md 36 / lg 40 px.
   * @default 'md'
   */
  size?: SelectSize;
  /** Maximální výška (px) rozbalovacího seznamu před scrollováním. @default 240 */
  maxDropdownHeight?: number;
  /** `id` triggeru (pro `<label htmlFor>`). Automaticky generováno, pokud chybí. */
  id?: string;
  /** Další inline styly pro kořenový obal. */
  style?: React.CSSProperties;
  /** Dodatečná CSS třída pro kořenový obal. */
  className?: string;
  // Ostatní HTML atributy (`aria-*`, `data-*`, `title`, `role`…) se propouštějí na kořenový obal.
}

// `null` přichází jen z tlačítka vymazání, proto je v typu jen s `clearable`.
// `onChange={setValue}` s `useState<string>` se tak kompiluje beze změny.
export interface SelectSingleProps<V = string> extends SelectBaseProps<V> {
  /** Jednoduchý výběr (výchozí). */
  multiple?: false;
  /** Bez tlačítka pro vymazání (výchozí). */
  clearable?: false;
  /** Aktuální hodnota. */
  value?: NoInfer<V> | null;
  /** Voláno při změně výběru. */
  onChange?(value: NoInfer<V>): void;
}

export interface SelectSingleClearableProps<V = string> extends SelectBaseProps<V> {
  /** Jednoduchý výběr (výchozí). */
  multiple?: false;
  /** Zobrazí tlačítko pro vymazání výběru — `onChange` pak může dostat `null`. */
  clearable: true;
  /** Aktuální hodnota. */
  value?: NoInfer<V> | null;
  /** Voláno při změně výběru (`null` po vymazání). */
  onChange?(value: NoInfer<V> | null): void;
}

export interface SelectMultipleProps<V = string> extends SelectBaseProps<V> {
  /** Umožní vybrat více položek najednou. */
  multiple: true;
  /** Zobrazí tlačítko pro vymazání výběru. @default false */
  clearable?: boolean;
  /** Aktuální hodnoty. */
  value?: NoInfer<V>[] | null;
  /** Voláno při změně výběru. */
  onChange?(value: NoInfer<V>[]): void;
}

export type SelectProps<V = string> =
  | SelectSingleProps<V>
  | SelectSingleClearableProps<V>
  | SelectMultipleProps<V>;

/** Interní, netypované sjednocení (implementace pracuje s oběma režimy). */
interface SelectInternalProps extends SelectBaseProps<SelectValue> {
  multiple?: boolean;
  clearable?: boolean;
  value?: SelectValue | SelectValue[] | null;
  onChange?: (value: any) => void;
}

export interface SelectGroupProps {
  /** Text popisku nad selectem, velkými písmeny dle SM-UI design systému. */
  label: string;
  /** Označí skupinu jako povinnou (hvězdička u popisku). */
  required?: boolean;
  /** `htmlFor` propojující `<label>` se selectem. Automaticky generováno, pokud chybí. */
  htmlFor?: string;
  /** Select element(y) vykreslené uvnitř skupiny. */
  children?: React.ReactNode;
  /** Další inline styly pro obal. */
  style?: React.CSSProperties;
  /** Dodatečná CSS třída pro obal. */
  className?: string;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

const isGroup = (o: SelectOption<SelectValue> | SelectOptionGroup<SelectValue>): o is SelectOptionGroup<SelectValue> =>
  (o as SelectOptionGroup<SelectValue>).options !== undefined;

const flattenOptions = (options: SelectOptions<SelectValue>): SelectOption<SelectValue>[] =>
  options.flatMap((o) => (isGroup(o) ? o.options : [o]));

type Row =
  | { kind: 'group'; label: string }
  | { kind: 'option'; option: SelectOption<SelectValue>; index: number };

// ─── Select ──────────────────────────────────────────────────────────────────

const SelectInner = React.forwardRef<HTMLDivElement, SelectInternalProps>(({
  options,
  value,
  onChange,
  multiple = false,
  searchable = false,
  clearable = false,
  disabled = false,
  loading = false,
  error,
  onSearch,
  creatable = false,
  onCreateOption,
  chipDisplay = 'inline',
  renderOption,
  renderValue,
  onOpenChange,
  label,
  required,
  placeholder = 'Vyberte…',
  size = 'md',
  maxDropdownHeight = 240,
  id,
  style,
  className,
  ...rest
}, ref) => {
  const theme = useTheme();
  const t = tokens[theme];
  const autoId = useId();
  const selectId = id ?? autoId;
  const sc = sizeConfig[size];
  const reducedMotion = useReducedMotion();
  const duration = reducedMotion ? 0 : ANIM_DURATION;

  ensurePlaceholderStyle();

  const triggerRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const openRef = useRef(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const labelId = `${selectId}-label`;

  useEffect(() => () => { if (closeTimerRef.current) clearTimeout(closeTimerRef.current); }, []);

  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false); // controls portal mount
  const [animState, setAnimState] = useState<'idle' | 'opening' | 'open' | 'closing'>('idle');
  const [search, setSearch] = useState('');
  const [highlightIndex, setHighlightIndex] = useState(-1);
  const [dropdownPos, setDropdownPos] = useState<{ top: number; left: number; width: number; maxWidth: number; openAbove: boolean }>({ top: 0, left: 0, width: 0, maxWidth: 0, openAbove: false });

  const isDisabled = disabled || loading;
  const hasError = Boolean(error);
  const errorMessage = typeof error === 'string' ? error : undefined;

  const flatOptions = useMemo(() => flattenOptions(options), [options]);

  // ── Open / close with animation ────────────────────────────────────────

  const doOpen = useCallback(() => {
    if (openRef.current) return;
    openRef.current = true;
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setOpen(true);
    setVisible(true);
    setAnimState('opening');
    onOpenChange?.(true);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setAnimState('open'));
    });
  }, [onOpenChange]);

  const doClose = useCallback(() => {
    if (!openRef.current) return;
    openRef.current = false;
    setOpen(false);
    setAnimState('closing');
    setSearch('');
    onOpenChange?.(false);
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setVisible(false);
      setAnimState('idle');
    }, duration);
  }, [onOpenChange, duration]);

  const { zIndex, contextValue, contains } = useOverlay({
    open,
    kind: 'popover',
    onEscape: doClose,
    getNodes: () => [triggerRef.current, dropdownRef.current],
  });

  // ── Normalise value ────────────────────────────────────────────────────

  const selectedValues: SelectValue[] = multiple
    ? Array.isArray(value) ? value : []
    : value != null && value !== '' ? [value as SelectValue] : [];

  const isSelected = (v: SelectValue) => selectedValues.includes(v);

  // ── Async search ────────────────────────────────────────────────────────

  const [asyncOptions, setAsyncOptions] = useState<SelectOption<SelectValue>[] | null>(null);
  const [asyncLoading, setAsyncLoading] = useState(false);
  const searchTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    if (!onSearch || !search) {
      setAsyncOptions(null);
      return;
    }
    setAsyncLoading(true);
    if (searchTimerRef.current) clearTimeout(searchTimerRef.current);
    searchTimerRef.current = setTimeout(() => {
      onSearch(search).then((results) => {
        setAsyncOptions(results);
        setAsyncLoading(false);
      }).catch(() => {
        setAsyncOptions([]);
        setAsyncLoading(false);
      });
    }, 300);
    return () => { if (searchTimerRef.current) clearTimeout(searchTimerRef.current); };
  }, [search, onSearch]);

  // ── Filtered rows (skupiny + položky) ──────────────────────────────────

  const matches = (o: SelectOption<SelectValue>) =>
    !search || (o.label ?? String(o.value)).toLowerCase().includes(search.toLowerCase());

  const rows: Row[] = useMemo(() => {
    const out: Row[] = [];
    let index = 0;
    if (onSearch && asyncOptions) {
      asyncOptions.forEach((o) => out.push({ kind: 'option', option: o, index: index++ }));
      return out;
    }
    for (const entry of options) {
      if (isGroup(entry)) {
        const visibleOpts = entry.options.filter(matches);
        if (visibleOpts.length === 0) continue;
        out.push({ kind: 'group', label: entry.label });
        visibleOpts.forEach((o) => out.push({ kind: 'option', option: o, index: index++ }));
      } else if (matches(entry)) {
        out.push({ kind: 'option', option: entry, index: index++ });
      }
    }
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [options, search, onSearch, asyncOptions]);

  const filteredOptions = useMemo(
    () => rows.filter((r): r is Extract<Row, { kind: 'option' }> => r.kind === 'option').map((r) => r.option),
    [rows],
  );

  // ── Position the portal dropdown ───────────────────────────────────────

  const updatePosition = useCallback(() => {
    if (!triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const dropdownHeight = dropdownRef.current?.offsetHeight ?? maxDropdownHeight + 60;
    const dropdownWidth = Math.max(dropdownRef.current?.offsetWidth ?? 0, rect.width);
    const spaceBelow = window.innerHeight - rect.bottom - 6;
    const spaceAbove = rect.top - 6;
    const openAbove = spaceBelow < dropdownHeight && spaceAbove > spaceBelow;
    // Seznam roste do obsahu: min = šířka pole, max = viewport; posun doleva při přetečení
    const maxWidth = Math.min(window.innerWidth - 16, Math.max(rect.width, 560));
    const left = Math.max(8, Math.min(rect.left, window.innerWidth - dropdownWidth - 8));
    setDropdownPos({
      top: openAbove ? rect.top - 6 : rect.bottom + 6,
      left,
      width: rect.width,
      maxWidth,
      openAbove,
    });
  }, [maxDropdownHeight]);

  useIsomorphicLayoutEffect(() => {
    if (!visible) return;
    updatePosition();
    window.addEventListener('scroll', updatePosition, true);
    window.addEventListener('resize', updatePosition);
    return () => {
      window.removeEventListener('scroll', updatePosition, true);
      window.removeEventListener('resize', updatePosition);
    };
  }, [visible, updatePosition, rows.length]);

  // ── Handlers ───────────────────────────────────────────────────────────

  const toggleOption = useCallback(
    (optValue: SelectValue) => {
      if (!onChange) return;
      if (multiple) {
        const next = isSelected(optValue)
          ? selectedValues.filter((v) => v !== optValue)
          : [...selectedValues, optValue];
        onChange(next);
      } else {
        onChange(optValue);
        doClose();
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [multiple, onChange, selectedValues, doClose]
  );

  const handleClear = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      if (!onChange) return;
      onChange(multiple ? [] : null);
      setSearch('');
    },
    [multiple, onChange]
  );

  const handleTriggerClick = () => {
    if (isDisabled) return;
    if (open) {
      doClose();
    } else {
      doOpen();
    }
    setHighlightIndex(-1);
  };

  // ── Keyboard navigation ────────────────────────────────────────────────

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (isDisabled) return;
    if (e.key === 'Tab') {
      doClose();
      return;
    }
    // Enter / mezerník na vnitřním tlačítku (vymazat, odebrat tag) nesmí otevřít seznam
    if ((e.target as HTMLElement).tagName === 'BUTTON') return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        if (!open) {
          doOpen();
          setHighlightIndex(0);
        } else {
          setHighlightIndex((i) => Math.min(i + 1, filteredOptions.length - 1));
        }
        break;
      case 'ArrowUp':
        e.preventDefault();
        setHighlightIndex((i) => Math.max(i - 1, 0));
        break;
      case 'Enter':
      case ' ':
        if (e.key === ' ' && searchable && open) return; // mezera patří do hledání
        e.preventDefault();
        if (open && highlightIndex >= 0 && filteredOptions[highlightIndex] && !filteredOptions[highlightIndex].disabled) {
          toggleOption(filteredOptions[highlightIndex].value);
        } else if (!open) {
          doOpen();
          setHighlightIndex(0);
        }
        break;
      case 'Escape':
        if (open) {
          e.preventDefault();
          doClose();
        }
        break;
    }
  };

  // ── Scroll highlighted option into view ────────────────────────────────

  useEffect(() => {
    if (highlightIndex >= 0 && listRef.current) {
      const child = listRef.current.querySelector<HTMLElement>(`[data-option-index="${highlightIndex}"]`);
      child?.scrollIntoView({ block: 'nearest' });
    }
  }, [highlightIndex]);

  // ── Close on outside click (kliky do vnořených portálů se ignorují) ────

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (!contains(e.target)) doClose();
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open, doClose, contains]);

  // ── Focus search on open ───────────────────────────────────────────────

  useEffect(() => {
    if (open && searchable && searchRef.current) {
      searchRef.current.focus();
    }
  }, [open, searchable]);

  // ── Display value ──────────────────────────────────────────────────────

  const findOption = (v: SelectValue) => flatOptions.find((o) => o.value === v);
  const getLabel = (v: SelectValue) => findOption(v)?.label ?? String(v);

  const showClear = clearable && selectedValues.length > 0 && !isDisabled;

  // ── Animation styles ───────────────────────────────────────────────────

  const getDropdownAnimStyle = (): React.CSSProperties => {
    const above = dropdownPos.openAbove;
    const slideIn = above ? 'translateY(8px)' : 'translateY(-8px)';
    const slideOut = above ? 'translateY(6px)' : 'translateY(-6px)';
    const base: React.CSSProperties = {
      transition: duration
        ? `opacity ${duration}ms cubic-bezier(0.16, 1, 0.3, 1), transform ${duration}ms cubic-bezier(0.16, 1, 0.3, 1)`
        : 'none',
    };
    if (animState === 'opening' || animState === 'idle') {
      return { ...base, opacity: 0, transform: `${slideIn} scale(0.97)` };
    }
    if (animState === 'open') {
      return { ...base, opacity: 1, transform: 'translateY(0) scale(1)' };
    }
    // closing
    return { ...base, opacity: 0, transform: `${slideOut} scale(0.98)`, pointerEvents: 'none' };
  };

  // ── Styles ─────────────────────────────────────────────────────────────

  const triggerStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: sc.gap,
    height: sc.height,
    backgroundColor: isDisabled ? t.backgroundDisabled : t.background,
    border: `1px solid ${hasError ? t.borderError : open ? t.borderFocus : t.border}`,
    borderRadius: '8px',
    padding: `0 ${sc.padX}px`,
    boxSizing: 'border-box',
    transition: 'border-color 0.15s ease',
    opacity: isDisabled ? 0.6 : 1,
    cursor: isDisabled ? 'not-allowed' : 'pointer',
    userSelect: 'none',
    outline: 'none',
  };

  const optionRowStyle = (selected: boolean, highlighted: boolean, optDisabled?: boolean): React.CSSProperties => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '10px',
    padding: '9px 10px',
    borderRadius: '6px',
    fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
    fontSize: '14px',
    fontWeight: selected ? 500 : 400,
    lineHeight: 1.35,
    color: selected ? t.optionSelectedText : optDisabled ? t.placeholder : t.text,
    backgroundColor: highlighted
      ? t.optionHover
      : selected
        ? t.optionSelected
        : 'transparent',
    cursor: optDisabled ? 'not-allowed' : 'pointer',
    opacity: optDisabled ? 0.45 : 1,
    transition: 'background-color 0.12s ease, color 0.12s ease',
    userSelect: 'none',
    marginBottom: '2px',
  });

  const innerButtonStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    cursor: 'pointer',
    padding: '2px',
    margin: 0,
    background: 'transparent',
    border: 'none',
    borderRadius: '4px',
    outline: 'none',
  };
  const ringOn = (e: React.FocusEvent<HTMLButtonElement>) => { e.currentTarget.style.boxShadow = focusRing; };
  const ringOff = (e: React.FocusEvent<HTMLButtonElement>) => { e.currentTarget.style.boxShadow = 'none'; };

  // ── Dropdown (rendered via portal) ─────────────────────────────────────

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
            width: 'max-content',
            minWidth: dropdownPos.width,
            maxWidth: dropdownPos.maxWidth || undefined,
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
          {/* Search */}
          {searchable && (
            <div style={{
              padding: '10px 12px',
              borderBottom: `1px solid ${t.divider}`,
            }}>
              <input
                ref={searchRef}
                type="text"
                className={PLACEHOLDER_CLASS}
                value={search}
                onChange={(e) => { setSearch(e.target.value); setHighlightIndex(0); }}
                onKeyDown={handleKeyDown}
                placeholder="Hledat…"
                style={{
                  width: '100%',
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
                  fontSize: '14px',
                  color: t.text,
                  boxSizing: 'border-box',
                  padding: 0,
                  ...placeholderVar(t.placeholder),
                }}
              />
            </div>
          )}

          {/* Options list */}
          <div
            ref={listRef}
            role="listbox"
            aria-multiselectable={multiple}
            className={`sm-select-list-${selectId.replace(/[^a-zA-Z0-9_-]/g, '')}`}
            style={{
              maxHeight: maxDropdownHeight,
              overflowY: 'auto',
              padding: '6px',
            }}
          >
            {/* Custom scrollbar styles */}
            <style>{`
              .sm-select-list-${selectId.replace(/[^a-zA-Z0-9_-]/g, '')}::-webkit-scrollbar {
                width: 6px;
              }
              .sm-select-list-${selectId.replace(/[^a-zA-Z0-9_-]/g, '')}::-webkit-scrollbar-track {
                background: transparent;
              }
              .sm-select-list-${selectId.replace(/[^a-zA-Z0-9_-]/g, '')}::-webkit-scrollbar-thumb {
                background: ${t.scrollbarThumb};
                border-radius: 3px;
              }
            `}</style>

            {(asyncLoading) && (
              <div style={{ padding: '16px', textAlign: 'center' }}>
                <Spinner size={16} color={t.placeholder} />
              </div>
            )}

            {!asyncLoading && filteredOptions.length === 0 && !creatable && (
              <div style={{
                padding: '16px',
                fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
                fontSize: '13px',
                color: t.placeholder,
                textAlign: 'center',
              }}>
                Nic nenalezeno
              </div>
            )}

            {!asyncLoading && filteredOptions.length === 0 && creatable && search && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '9px 10px',
                  borderRadius: '6px',
                  fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
                  fontSize: '14px',
                  color: t.optionSelectedText,
                  cursor: 'pointer',
                  transition: 'background-color 0.12s ease',
                  userSelect: 'none',
                }}
                onClick={() => {
                  onCreateOption?.(search);
                  if (!multiple) {
                    onChange?.(search);
                    doClose();
                  }
                  setSearch('');
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = t.optionHover; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent'; }}
              >
                Vytvořit &quot;{search}&quot;
              </div>
            )}

            {!asyncLoading && rows.map((row, rowIdx) => {
              if (row.kind === 'group') {
                return (
                  <div
                    key={`g-${rowIdx}`}
                    role="presentation"
                    style={{
                      padding: `${rowIdx > 0 ? '10px' : '4px'} 10px 4px`,
                      fontFamily: "var(--sm-ui-font-display, 'Zalando Sans Expanded', sans-serif)",
                      fontSize: '10px',
                      fontWeight: 500,
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      color: t.groupText,
                      userSelect: 'none',
                    }}
                  >
                    {row.label}
                  </div>
                );
              }

              const opt = row.option;
              const idx = row.index;
              const selected = isSelected(opt.value);
              const highlighted = idx === highlightIndex;
              const optLabel = opt.label ?? String(opt.value);

              return (
                <div
                  key={String(opt.value)}
                  role="option"
                  aria-selected={selected}
                  aria-disabled={opt.disabled}
                  data-option-index={idx}
                  title={renderOption ? undefined : optLabel}
                  style={optionRowStyle(selected, highlighted, opt.disabled)}
                  onClick={() => {
                    if (!opt.disabled) toggleOption(opt.value);
                  }}
                  onMouseEnter={() => setHighlightIndex(idx)}
                  onMouseLeave={() => setHighlightIndex(-1)}
                >
                  {renderOption ? renderOption(opt, selected) : (
                    <>
                      <span style={{ minWidth: 0, overflowWrap: 'anywhere' }}>
                        {optLabel}
                      </span>
                      {selected && <CheckIcon size={16} color={t.optionSelectedText} style={{ flexShrink: 0 }} />}
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        </OverlayContext.Provider>,
        document.body
      )
    : null;

  return (
    <div
      {...rest}
      style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: `${fieldLabelGap}px`, ...style }}
      className={className}
    >
      {/* Label */}
      {label && (
        <label
          id={labelId}
          htmlFor={selectId}
          onClick={() => triggerRef.current?.focus()}
          style={{
            fontFamily: "var(--sm-ui-font-display, 'Zalando Sans Expanded', sans-serif)",
            fontStyle: 'normal',
            fontWeight: 400,
            fontSize: '10px',
            lineHeight: 'normal',
            textTransform: 'uppercase',
            color: t.text,
            userSelect: 'none',
          }}
        >
          {label}
          {required && <span style={{ color: t.borderError, marginLeft: '3px' }}>*</span>}
        </label>
      )}

      {/* Trigger */}
      <div
        ref={(node) => {
          (triggerRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
          assignRef(ref, node);
        }}
        id={selectId}
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-labelledby={label ? labelId : undefined}
        aria-label={label ? undefined : rest['aria-label']}
        aria-disabled={isDisabled || undefined}
        tabIndex={isDisabled ? -1 : 0}
        style={triggerStyle}
        onClick={handleTriggerClick}
        onKeyDown={handleKeyDown}
      >
        {/* Value area */}
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexWrap: 'nowrap', gap: '4px', alignItems: 'center', overflowX: 'auto', overflowY: 'hidden', scrollbarWidth: 'none' }}>
          {selectedValues.length === 0 && (
            <span style={{
              fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
              fontSize: sc.fontSize,
              color: t.placeholder,
              lineHeight: 1.25,
              whiteSpace: 'nowrap',
            }}>
              {placeholder}
            </span>
          )}

          {multiple
            ? chipDisplay === 'count' && selectedValues.length > 0
              ? (
                <span style={{
                  fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
                  fontSize: sc.fontSize,
                  color: t.text,
                  lineHeight: 1.25,
                  whiteSpace: 'nowrap',
                }}>
                  {selectedValues.length} vybráno
                </span>
              )
              : selectedValues.map((v) => {
                  const opt = findOption(v);
                  return (
                    <span
                      key={String(v)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        backgroundColor: t.tagBg,
                        color: t.tagText,
                        borderRadius: '4px',
                        height: sc.tagHeight,
                        boxSizing: 'border-box',
                        padding: '0 4px 0 8px',
                        fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
                        fontSize: sc.tagFont,
                        lineHeight: 1.2,
                        flexShrink: 0,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {renderValue && opt ? renderValue(opt) : getLabel(v)}
                      </span>
                      {!isDisabled && (
                        <button
                          type="button"
                          aria-label={`Odebrat ${getLabel(v)}`}
                          onFocus={ringOn}
                          onBlur={ringOff}
                          style={{ ...innerButtonStyle, padding: '1px', opacity: 0.7 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleOption(v);
                          }}
                        >
                          <XIcon size={12} color={t.tagText} />
                        </button>
                      )}
                    </span>
                  );
                })
            : selectedValues.length > 0 && (() => {
                const opt = findOption(selectedValues[0]);
                return (
                  <span style={{
                    fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
                    fontSize: sc.fontSize,
                    color: t.text,
                    lineHeight: 1.25,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}>
                    {renderValue && opt ? renderValue(opt) : getLabel(selectedValues[0])}
                  </span>
                );
              })()}
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flexShrink: 0 }}>
          {showClear && (
            <button
              type="button"
              aria-label="Vymazat výběr"
              onFocus={ringOn}
              onBlur={ringOff}
              style={innerButtonStyle}
              onClick={handleClear}
            >
              <XIcon size={sc.iconSize - 2} color={t.placeholder} />
            </button>
          )}
          {loading
            ? <Spinner size={sc.iconSize} color={t.placeholder} />
            : <CaretDownIcon size={sc.iconSize} color={t.placeholder} style={{ transition: 'transform 0.2s ease', transform: open ? 'rotate(180deg)' : 'rotate(0deg)', flexShrink: 0 }} />
          }
        </div>
      </div>

      {/* Error message */}
      {errorMessage && (
        <span style={{
          fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
          fontSize: '12px',
          color: t.borderError,
          lineHeight: 'normal',
        }}>
          {errorMessage}
        </span>
      )}

      {/* Portal dropdown */}
      {dropdown}
    </div>
  );
});

SelectInner.displayName = 'Select';

/**
 * Vlastní rozbalovací výběr dle SM-UI design systému.
 *
 * Podporuje jednoduchý / vícenásobný výběr, fulltextové vyhledávání,
 * skupiny položek (optgroup), vymazání hodnoty, chybový stav a tmavý / světlý
 * režim přes `useTheme`. Hodnoty mohou být `string` i `number`; typ `onChange`
 * je odvozený z `multiple`.
 *
 * Dropdown se vykresluje přes React portál, takže ho neořízne
 * rodičovský kontejner s `overflow: hidden`. Funguje i uvnitř Popoveru / Sheetu.
 * Forwarduje `ref` na trigger (`ref.current.focus()`).
 *
 * @example
 * ```tsx
 * // Jednoduchý výběr
 * <Select
 *   options={[{ value: 'cz', label: 'Česko' }, { value: 'sk', label: 'Slovensko' }]}
 *   value={zeme}
 *   onChange={setZeme}
 *   placeholder="Vyberte zemi"
 *   clearable
 * />
 *
 * // Skupiny + číselné hodnoty
 * <Select
 *   options={[
 *     { label: 'Jaro', options: [{ value: 3, label: 'Březen' }, { value: 4, label: 'Duben' }] },
 *     { label: 'Léto', options: [{ value: 6, label: 'Červen' }] },
 *   ]}
 *   value={mesic}
 *   onChange={(v) => setMesic(v)}
 * />
 *
 * // Vícenásobný výběr s vyhledáváním
 * <Select options={tagy} value={vybrane} onChange={setVybrane} multiple searchable />
 * ```
 */
export const Select = SelectInner as unknown as (<V = string>(
  props: SelectProps<V> & React.RefAttributes<HTMLDivElement>,
) => React.ReactElement | null) & { displayName?: string };

Select.displayName = 'Select';

// ─── SelectGroup ─────────────────────────────────────────────────────────────

/**
 * Obalí `<Select>` skupinou s popiskem, vizuálně odpovídá `InputGroup`.
 *
 * @example
 * ```tsx
 * <SelectGroup label="Země">
 *   <Select options={zeme} value={zeme} onChange={setZeme} />
 * </SelectGroup>
 * ```
 */
export const SelectGroup: React.FC<SelectGroupProps> = ({
  label,
  required,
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
          lineHeight: 'normal',
          textTransform: 'uppercase',
          color: tokens[theme].label,
          userSelect: 'none',
        }}
      >
        {label}
        {required && <span style={{ color: tokens[theme].borderError, marginLeft: '3px' }}>*</span>}
      </label>
      {children ?? <Select options={[]} id={labelFor} />}
    </div>
  );
};

SelectGroup.displayName = 'SelectGroup';
