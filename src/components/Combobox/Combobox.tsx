import React, { useState, useRef, useEffect, useCallback, useId } from 'react';
import { useIsomorphicLayoutEffect } from '../../utils/isomorphicLayoutEffect';
import { createPortal } from 'react-dom';
import {
  MagnifyingGlass as MagnifyingGlassIcon,
  CaretDown as CaretDownIcon,
  Check as CheckIcon,
  X as XIcon,
} from '@phosphor-icons/react';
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

// ─── Design tokens ───────────────────────────────────────────────────────────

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
    divider: 'rgba(255,255,255,0.08)',
    scrollbarThumb: 'rgba(255,255,255,0.15)',
    helperText: '#ACACAC',
    tagBg: 'rgba(255,255,255,0.12)',
    tagText: '#eaeaea',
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
    divider: 'rgba(0,0,0,0.06)',
    scrollbarThumb: 'rgba(0,0,0,0.15)',
    helperText: '#888888',
    tagBg: 'rgba(0,0,0,0.08)',
    tagText: '#1a1a1a',
  },
} as const;

// ─── Animation ───────────────────────────────────────────────────────────────

const ANIM_DURATION = 180;

// ─── Size config ─────────────────────────────────────────────────────────────

// tagHeight = výška pole - 2px rámeček - 8px rezerva, aby se tagy vešly do fixní výšky
const sizeConfig = {
  xs: { height: controlHeight.xs, padX: controlPaddingX.xs, fontSize: `${controlFontSize.xs}px`, iconSize: controlIconSize.xs, gap: '6px', tagFont: '11px', tagHeight: 18 },
  sm: { height: controlHeight.sm, padX: controlPaddingX.sm, fontSize: `${controlFontSize.sm}px`, iconSize: controlIconSize.sm, gap: '8px', tagFont: '12px', tagHeight: 22 },
  md: { height: controlHeight.md, padX: controlPaddingX.md, fontSize: `${controlFontSize.md}px`, iconSize: controlIconSize.md, gap: '10px', tagFont: '13px', tagHeight: 26 },
  lg: { height: controlHeight.lg, padX: controlPaddingX.lg, fontSize: `${controlFontSize.lg}px`, iconSize: controlIconSize.lg, gap: '12px', tagFont: '14px', tagHeight: 30 },
} as const;

// ─── Types ───────────────────────────────────────────────────────────────────

export type ComboboxSize = 'xs' | 'sm' | 'md' | 'lg';
/** Důvod změny textu v poli: psaní uživatele, výběr položky, reset kitem (blur, outside-click, změna `value`) nebo vymazání. */
export type ComboboxInputChangeReason = 'input' | 'select' | 'reset' | 'clear';
export type ComboboxValue = string | number;

export interface ComboboxOption<V = string> {
  /** Unikátní hodnota položky. */
  value: V;
  /** Zobrazovaný popisek. Pokud chybí, použije se `value`. */
  label?: string;
  /** Libovolná další pole pro `renderOption` / `filterOption`. */
  [key: string]: unknown;
}

export type ComboboxFilter<V = string> = (input: string, option: ComboboxOption<V>) => boolean;

interface ComboboxBaseProps<V>
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue' | 'children' | 'placeholder' | 'id' | 'style' | 'className' | 'onSelect' | 'onFocus' | 'onBlur'> {
  /** Dostupné položky k výběru. */
  options: ComboboxOption<V>[];
  /**
   * Callback volaný při každé změně textu v poli. Druhý argument říká proč:
   * `'input'` (psaní uživatele), `'select'` (dosazení popisku vybrané položky / vyprázdnění po výběru
   * v `multiple`), `'reset'` (blur, outside-click, změna `value` zvenku), `'clear'` (tlačítko vymazání).
   * Server-side hledání typicky reaguje jen na `'input'`.
   */
  onInputChange?: (input: string, reason: ComboboxInputChangeReason) => void;
  /**
   * Klientský filtr položek podle napsaného textu.
   * - `true` — filtruje podle `label` (case-insensitive `includes`), výchozí
   * - `false` — žádný klientský filtr (server-side search přes `onInputChange`)
   * - funkce `(input, option) => boolean` — vlastní filtr
   * Filtr se uplatní až po prvním reálném stisku klávesy od otevření;
   * text vybrané položky předvyplněný v poli se za filtr nepovažuje.
   * @default true
   */
  filterOption?: boolean | ComboboxFilter<V>;
  /** Zástupný text zobrazený při prázdném poli. */
  placeholder?: string;
  /** Popisek zobrazený nad polem. Stylizován velkými písmeny dle SM-UI design systému. */
  label?: string;
  /** Nápověda pod polem (jako u `Input`). Nezobrazí se, pokud je aktivní chybová zpráva. */
  helperText?: string;
  /** Při `true` se pole zobrazí jako nevalidní. Při zadání řetězce se zobrazí chybová zpráva. */
  error?: boolean | string;
  /** Zakáže celou komponentu. */
  disabled?: boolean;
  /** Zobrazí spinner místo ikony vyhledávání. Pole zůstává editovatelné. */
  loading?: boolean;
  /** Voláno při otevření/zavření dropdownu. */
  onOpenChange?: (open: boolean) => void;
  /** Voláno při výběru položky. */
  onSelect?: (value: V, option: ComboboxOption<V>) => void;
  /** Voláno při odebrání položky (multiple). */
  onDeselect?: (value: V, option: ComboboxOption<V>) => void;
  /** Voláno při vymazání výběru (clearable). */
  onClear?: () => void;
  /** Voláno při focus. */
  onFocus?: (event: React.FocusEvent) => void;
  /** Voláno při blur. */
  onBlur?: (event: React.FocusEvent) => void;
  /** Povolí uživateli zadat vlastní hodnotu, která není v seznamu. @default false */
  allowCustom?: boolean;
  /** Callback volaný při vytvoření vlastní hodnoty (Enter při `allowCustom`). */
  onCreate?: (value: string) => void;
  /** Vlastní renderování položky v seznamu. */
  renderOption?: (option: ComboboxOption<V>, highlighted: boolean) => React.ReactNode;
  /**
   * Obsah zobrazený když žádné výsledky neodpovídají.
   * Může být ReactNode nebo funkce `(close: () => void) => ReactNode`
   * pro přístup k zavření dropdownu.
   * @default "Žádné výsledky"
   */
  notFoundContent?: React.ReactNode | ((close: () => void) => React.ReactNode);
  /**
   * Obsah zobrazený pod seznamem položek uvnitř dropdownu.
   * Může být ReactNode nebo funkce `(close: () => void) => ReactNode`
   * pro přístup k zavření dropdownu.
   */
  footer?: React.ReactNode | ((close: () => void) => React.ReactNode);
  /**
   * Velikostní preset. Výška pole: xs 28 / sm 32 / md 36 / lg 40 px.
   * @default 'md'
   */
  size?: ComboboxSize;
  /**
   * Roztáhne pole na celou šířku rodiče (kořen `display: flex; width: 100%`),
   * stejně jako u `Input`. Rozbalený seznam má šířku pole.
   * @default false
   */
  fullWidth?: boolean;
  /** `id` nativního inputu. Automaticky generováno, pokud chybí. */
  id?: string;
  /** Další inline styly pro obalový `<div>`. */
  style?: React.CSSProperties;
  /** Dodatečná CSS třída pro obalový `<div>`. */
  className?: string;
  // Ostatní HTML atributy (`aria-*`, `data-*`, `title`, `role`…) se propouštějí na obalový `<div>`.
}

// `null` přichází jen z tlačítka vymazání, proto je v typu jen s `clearable`.
// `onChange={setValue}` s `useState<string>` se tak kompiluje beze změny.
export interface ComboboxSingleProps<V = string> extends ComboboxBaseProps<V> {
  /** Jednoduchý výběr (výchozí). */
  multiple?: false;
  /** Bez tlačítka pro vymazání (výchozí). */
  clearable?: false;
  /** Aktuální vybraná hodnota. */
  value: NoInfer<V> | null;
  /** Callback volaný při výběru položky. */
  onChange(value: NoInfer<V>): void;
}

export interface ComboboxSingleClearableProps<V = string> extends ComboboxBaseProps<V> {
  /** Jednoduchý výběr (výchozí). */
  multiple?: false;
  /** Zobrazí tlačítko pro vymazání výběru — `onChange` pak může dostat `null`. */
  clearable: true;
  /** Aktuální vybraná hodnota. */
  value: NoInfer<V> | null;
  /** Callback volaný při výběru položky (`null` po vymazání). */
  onChange(value: NoInfer<V> | null): void;
}

export interface ComboboxMultipleProps<V = string> extends ComboboxBaseProps<V> {
  /** Umožní vybrat více položek najednou. */
  multiple: true;
  /** Zobrazí tlačítko pro vymazání výběru. @default false */
  clearable?: boolean;
  /** Aktuální vybrané hodnoty. */
  value: NoInfer<V>[];
  /** Callback volaný při změně výběru. */
  onChange(value: NoInfer<V>[]): void;
}

export type ComboboxProps<V = string> =
  | ComboboxSingleProps<V>
  | ComboboxSingleClearableProps<V>
  | ComboboxMultipleProps<V>;

interface ComboboxInternalProps extends ComboboxBaseProps<ComboboxValue> {
  multiple?: boolean;
  clearable?: boolean;
  value: ComboboxValue | ComboboxValue[] | null;
  onChange: (value: any) => void;
}

// ─── Combobox ────────────────────────────────────────────────────────────────

const ComboboxInner = React.forwardRef<HTMLInputElement, ComboboxInternalProps>(
  (
    {
      options,
      value,
      onChange,
      onInputChange,
      filterOption = true,
      placeholder = 'Hledat…',
      label,
      helperText,
      error,
      disabled = false,
      loading = false,
      multiple = false,
      clearable = false,
      onOpenChange,
      onSelect,
      onDeselect,
      onClear,
      onFocus: onFocusProp,
      onBlur: onBlurProp,
      allowCustom = false,
      onCreate,
      renderOption,
      notFoundContent,
      footer,
      size = 'md',
      fullWidth = false,
      id,
      style,
      className,
      ...rest
    },
    ref
  ) => {
    const theme = useTheme();
    const t = tokens[theme];
    const autoId = useId();
    const inputId = id ?? autoId;
    const sc = sizeConfig[size];
    const reducedMotion = useReducedMotion();
    const duration = reducedMotion ? 0 : ANIM_DURATION;

    ensurePlaceholderStyle();

    const triggerRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const listRef = useRef<HTMLDivElement>(null);
    const openRef = useRef(false);
    const closeTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
    const helperId = `${inputId}-helper`;

    useEffect(() => () => { if (closeTimerRef.current) clearTimeout(closeTimerRef.current); }, []);

    const [open, setOpen] = useState(false);
    const [visible, setVisible] = useState(false);
    const [animState, setAnimState] = useState<'idle' | 'opening' | 'open' | 'closing'>('idle');
    const [inputValue, setInputValueState] = useState('');
    // Uživatel od otevření něco napsal — teprve pak se text bere jako filtr
    const [userTyped, setUserTyped] = useState(false);
    const [highlightIndex, setHighlightIndex] = useState(-1);
    const [focused, setFocused] = useState(false);
    const [dropdownPos, setDropdownPos] = useState<{ top: number; left: number; width: number; openAbove: boolean }>({ top: 0, left: 0, width: 0, openAbove: false });

    const isDisabled = disabled;
    const hasError = Boolean(error);
    const errorMessage = typeof error === 'string' ? error : undefined;
    const showClear = clearable && !isDisabled;

    // Každá změna textu inputu (i interní reset) notifikuje konzumenta
    const onInputChangeRef = useRef(onInputChange);
    onInputChangeRef.current = onInputChange;
    const inputValueRef = useRef('');
    // Callback se volá mimo updater setState (ten React ve StrictMode spouští dvakrát)
    const setInputValue = useCallback((next: string, reason: ComboboxInputChangeReason) => {
      if (inputValueRef.current === next) return;
      inputValueRef.current = next;
      setInputValueState(next);
      onInputChangeRef.current?.(next, reason);
    }, []);

    // ── Derived selected values ──────────────────────────────────────────

    const selectedValues: ComboboxValue[] = multiple
      ? (Array.isArray(value) ? value : value != null && value !== '' ? [value as ComboboxValue] : [])
      : (value != null && value !== '' ? [value as ComboboxValue] : []);

    const isSelected = (optValue: ComboboxValue) => selectedValues.includes(optValue);

    const findOption = (optValue: ComboboxValue) => options.find((o) => o.value === optValue);
    const getLabel = (optValue: ComboboxValue) => {
      const opt = findOption(optValue);
      return opt ? (opt.label ?? String(opt.value)) : String(optValue);
    };

    // ── Sync input value with selected value (single mode only) ─────────

    useEffect(() => {
      if (multiple) return;
      if (!focused) {
        const selectedOpt = findOption(value as ComboboxValue);
        setInputValue(selectedOpt ? (selectedOpt.label ?? String(selectedOpt.value)) : (value != null && value !== '' ? String(value) : ''), 'reset');
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [value, options, focused, multiple]);

    // ── Filtered options ─────────────────────────────────────────────────

    const applyFilter = userTyped && inputValue && filterOption !== false;
    const filteredOptions = applyFilter
      ? options.filter((o) =>
          typeof filterOption === 'function'
            ? filterOption(inputValue, o)
            : (o.label ?? String(o.value)).toLowerCase().includes(inputValue.toLowerCase())
        )
      : options;

    // ── Open / close ─────────────────────────────────────────────────────

    const doOpen = useCallback(() => {
      if (openRef.current) return;
      openRef.current = true;
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      setOpen(true);
      setVisible(true);
      setAnimState('opening');
      setUserTyped(false);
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

    // ── Position dropdown ────────────────────────────────────────────────

    const updatePosition = useCallback(() => {
      if (!triggerRef.current) return;
      const rect = triggerRef.current.getBoundingClientRect();
      const dropdownHeight = dropdownRef.current?.offsetHeight ?? 240;
      const spaceBelow = window.innerHeight - rect.bottom - 6;
      const spaceAbove = rect.top - 6;
      const openAbove = spaceBelow < dropdownHeight && spaceAbove > spaceBelow;
      setDropdownPos({
        top: openAbove ? rect.top - 6 : rect.bottom + 6,
        left: rect.left,
        width: rect.width,
        openAbove,
      });
    }, []);

    useIsomorphicLayoutEffect(() => {
      if (!visible) return;
      updatePosition();
      window.addEventListener('scroll', updatePosition, true);
      window.addEventListener('resize', updatePosition);
      return () => {
        window.removeEventListener('scroll', updatePosition, true);
        window.removeEventListener('resize', updatePosition);
      };
    }, [visible, updatePosition]);

    // ── Close on outside click ───────────────────────────────────────────

    useEffect(() => {
      if (!open) return;
      const handler = (e: MouseEvent) => {
        if (contains(e.target)) return;
        doClose();
        if (multiple) {
          setInputValue('', 'reset');
        } else if (!allowCustom) {
          const selectedOpt = findOption(value as ComboboxValue);
          setInputValue(selectedOpt ? (selectedOpt.label ?? String(selectedOpt.value)) : '', 'reset');
        }
      };
      document.addEventListener('mousedown', handler);
      return () => document.removeEventListener('mousedown', handler);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [open, doClose, value, options, allowCustom, multiple, contains]);

    // ── Scroll highlighted into view ─────────────────────────────────────

    useEffect(() => {
      if (highlightIndex >= 0 && listRef.current) {
        const child = listRef.current.children[highlightIndex] as HTMLElement | undefined;
        child?.scrollIntoView({ block: 'nearest' });
      }
    }, [highlightIndex]);

    // ── Handlers ─────────────────────────────────────────────────────────

    const handleInputChangeInternal = (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = e.target.value;
      setInputValue(val, 'input');
      setUserTyped(true);
      setHighlightIndex(0);
      if (!open) doOpen();
    };

    const selectOption = useCallback(
      (optValue: ComboboxValue) => {
        const opt = findOption(optValue) || { value: optValue };
        if (multiple) {
          if (isSelected(optValue)) {
            const next = selectedValues.filter((v) => v !== optValue);
            onChange(next);
            onDeselect?.(optValue, opt);
          } else {
            const next = [...selectedValues, optValue];
            onChange(next);
            onSelect?.(optValue, opt);
          }
          setInputValue('', 'select');
          setUserTyped(false);
          // Keep dropdown open in multi mode
        } else {
          onChange(optValue);
          onSelect?.(optValue, opt);
          setInputValue(opt.label ?? String(opt.value), 'select');
          doClose();
        }
      },
      // eslint-disable-next-line react-hooks/exhaustive-deps
      [onChange, options, doClose, multiple, selectedValues, onSelect, onDeselect]
    );

    const removeTag = useCallback(
      (optValue: ComboboxValue) => {
        if (!multiple) return;
        const opt = findOption(optValue) || { value: optValue };
        const next = selectedValues.filter((v) => v !== optValue);
        onChange(next);
        onDeselect?.(optValue, opt);
        inputRef.current?.focus();
      },
      // eslint-disable-next-line react-hooks/exhaustive-deps
      [multiple, selectedValues, onChange, options, onDeselect]
    );

    const handleClear = useCallback(
      (e: React.MouseEvent) => {
        e.stopPropagation();
        onChange(multiple ? [] : null);
        setInputValue('', 'clear');
        setUserTyped(false);
        onClear?.();
        inputRef.current?.focus();
      },
      [multiple, onChange, onClear, setInputValue]
    );

    const handleKeyDown = (e: React.KeyboardEvent) => {
      if (isDisabled) return;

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
          e.preventDefault();
          if (open && highlightIndex >= 0 && filteredOptions[highlightIndex]) {
            selectOption(filteredOptions[highlightIndex].value);
          } else if (allowCustom && inputValue) {
            if (multiple) {
              onChange([...selectedValues, inputValue]);
              onCreate?.(inputValue);
              setInputValue('', 'select');
            } else {
              onChange(inputValue);
              onCreate?.(inputValue);
              doClose();
            }
          }
          break;
        case 'Backspace':
          // In multi mode, remove last tag when input is empty
          if (multiple && inputValue === '' && selectedValues.length > 0) {
            const last = selectedValues[selectedValues.length - 1];
            onChange(selectedValues.slice(0, -1));
            onDeselect?.(last, findOption(last) || { value: last });
          }
          break;
        case 'Escape':
          if (open) {
            e.preventDefault();
            doClose();
          }
          break;
        case 'Tab':
          if (open) doClose();
          break;
      }
    };

    const handleFocus = (e: React.FocusEvent) => {
      setFocused(true);
      onFocusProp?.(e);
      if (!open && !isDisabled) {
        doOpen();
      }
    };

    const handleBlur = (e: React.FocusEvent) => {
      // If focus moves to an element inside the dropdown (e.g. a button in
      // notFoundContent or footer), don't treat it as a real blur.
      const related = e.relatedTarget as Node | null;
      if (related && (dropdownRef.current?.contains(related) || triggerRef.current?.contains(related))) {
        return;
      }
      setFocused(false);
      onBlurProp?.(e);
      if (!multiple && allowCustom && inputValue) {
        onChange(inputValue);
      }
      if (multiple) {
        setInputValue('', 'reset');
      }
    };

    // ── Animation styles ─────────────────────────────────────────────────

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
      return { ...base, opacity: 0, transform: `${slideOut} scale(0.98)`, pointerEvents: 'none' };
    };

    // ── Styles ───────────────────────────────────────────────────────────

    const triggerStyle: React.CSSProperties = {
      display: 'flex',
      alignItems: 'center',
      gap: sc.gap,
      height: sc.height,
      backgroundColor: isDisabled ? t.backgroundDisabled : t.background,
      border: `1px solid ${hasError ? t.borderError : focused ? t.borderFocus : t.border}`,
      borderRadius: '8px',
      padding: `0 ${sc.padX}px`,
      boxSizing: 'border-box',
      transition: 'border-color 0.15s ease',
      opacity: isDisabled ? 0.6 : 1,
      cursor: isDisabled ? 'not-allowed' : 'text',
      flexWrap: 'nowrap',
    };

    const nativeStyle: React.CSSProperties = {
      flex: 1,
      minWidth: multiple ? '60px' : 0,
      background: 'transparent',
      border: 'none',
      outline: 'none',
      fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
      fontStyle: 'normal',
      fontWeight: 400,
      fontSize: sc.fontSize,
      lineHeight: 1.25,
      padding: 0,
      margin: 0,
      color: t.text,
      cursor: isDisabled ? 'not-allowed' : 'text',
      ...placeholderVar(t.placeholder),
    };

    const labelStyle: React.CSSProperties = {
      fontFamily: "var(--sm-ui-font-display, 'Zalando Sans Expanded', sans-serif)",
      fontStyle: 'normal',
      fontWeight: 400,
      fontSize: '10px',
      lineHeight: 'normal',
      textTransform: 'uppercase',
      color: t.label,
      userSelect: 'none',
    };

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
    // mousedown na tlačítku nesmí sebrat fokus inputu (jinak by se pole zavřelo / ztratilo fokus)
    const keepFocus = (e: React.MouseEvent) => e.preventDefault();

    // ── Dropdown ─────────────────────────────────────────────────────────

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
            onMouseDown={(e) => {
              // Prevent input blur so buttons inside the dropdown
              // (notFoundContent, footer) receive their click events.
              e.preventDefault();
            }}
          >
            <div
              ref={listRef}
              role="listbox"
              aria-multiselectable={multiple}
              style={{
                maxHeight: 240,
                overflowY: 'auto',
                padding: '6px',
              }}
            >
              {filteredOptions.length === 0 && (
                <div style={{
                  padding: '16px',
                  fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
                  fontSize: '13px',
                  color: t.placeholder,
                  textAlign: 'center',
                }}>
                  {allowCustom && inputValue
                    ? 'Stiskněte Enter pro potvrzení'
                    : (typeof notFoundContent === 'function' ? notFoundContent(doClose) : (notFoundContent ?? 'Žádné výsledky'))}
                </div>
              )}

              {filteredOptions.map((opt, idx) => {
                const selected = isSelected(opt.value);
                const highlighted = idx === highlightIndex;

                return (
                  <div
                    key={String(opt.value)}
                    role="option"
                    aria-selected={selected}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '10px',
                      padding: '9px 10px',
                      borderRadius: '6px',
                      fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
                      fontSize: '14px',
                      fontWeight: selected ? 500 : 400,
                      lineHeight: 'normal',
                      color: selected ? t.optionSelectedText : t.text,
                      backgroundColor: highlighted
                        ? t.optionHover
                        : selected
                          ? t.optionSelected
                          : 'transparent',
                      cursor: 'pointer',
                      transition: 'background-color 0.12s ease, color 0.12s ease',
                      userSelect: 'none',
                      marginBottom: idx < filteredOptions.length - 1 ? '2px' : 0,
                    }}
                    onClick={() => selectOption(opt.value)}
                    onMouseEnter={() => setHighlightIndex(idx)}
                    onMouseLeave={() => setHighlightIndex(-1)}
                  >
                    {renderOption ? (
                      renderOption(opt, highlighted)
                    ) : (
                      <>
                        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {opt.label ?? String(opt.value)}
                        </span>
                        {selected && <CheckIcon size={16} color={t.optionSelectedText} />}
                      </>
                    )}
                  </div>
                );
              })}
            </div>
            {footer && (
              <div style={{
                borderTop: `1px solid ${t.divider}`,
                padding: '8px 6px',
              }}>
                {typeof footer === 'function' ? footer(doClose) : footer}
              </div>
            )}
          </div>
          </OverlayContext.Provider>,
          document.body
        )
      : null;

    return (
      <div
        {...rest}
        style={{ display: fullWidth ? 'flex' : 'inline-flex', flexDirection: 'column', gap: `${fieldLabelGap}px`, width: fullWidth ? '100%' : undefined, ...style }}
        className={className}
      >
        {label && (
          <label htmlFor={inputId} style={labelStyle}>
            {label}
          </label>
        )}

        <div
          ref={triggerRef}
          style={triggerStyle}
          onClick={() => {
            inputRef.current?.focus();
            // Pole už má fokus (focus událost nepřijde), ale seznam je zavřený
            if (!open && !isDisabled) doOpen();
          }}
        >
          <span style={{ display: 'flex', alignItems: 'center', flexShrink: 0, color: t.placeholder }}>
            {loading ? <Spinner size={sc.iconSize} color={t.placeholder} /> : <MagnifyingGlassIcon size={sc.iconSize} color={t.placeholder} />}
          </span>

          {/* Scrollable tags + input area */}
          <div style={{ flex: 1, minWidth: 0, display: 'flex', flexWrap: 'nowrap', gap: '4px', alignItems: 'center', overflowX: 'auto', overflowY: 'hidden', scrollbarWidth: 'none' }}>
            {/* Multi-select tags */}
            {multiple && selectedValues.map((v) => (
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
                  {getLabel(v)}
                </span>
                {!isDisabled && (
                  <button
                    type="button"
                    aria-label={`Odebrat ${getLabel(v)}`}
                    onMouseDown={keepFocus}
                    onFocus={ringOn}
                    onBlur={ringOff}
                    style={{ ...innerButtonStyle, padding: '1px', opacity: 0.7 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      removeTag(v);
                    }}
                  >
                    <XIcon size={12} color={t.tagText} />
                  </button>
                )}
              </span>
            ))}

            <input
              ref={(node) => {
                (inputRef as React.MutableRefObject<HTMLInputElement | null>).current = node;
                assignRef(ref, node);
              }}
              id={inputId}
              type="text"
              role="combobox"
              aria-expanded={open}
              aria-autocomplete="list"
              aria-label={label ? undefined : rest['aria-label']}
              aria-describedby={!errorMessage && helperText ? helperId : undefined}
              aria-invalid={hasError || undefined}
              className={PLACEHOLDER_CLASS}
              value={inputValue}
              onChange={handleInputChangeInternal}
              onFocus={handleFocus}
              onBlur={handleBlur}
              onKeyDown={handleKeyDown}
              placeholder={multiple && selectedValues.length > 0 ? '' : placeholder}
              disabled={disabled}
              style={nativeStyle}
            />
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flexShrink: 0 }}>
            {showClear && selectedValues.length > 0 && (
              <button
                type="button"
                aria-label="Vymazat výběr"
                onMouseDown={keepFocus}
                onFocus={ringOn}
                onBlur={ringOff}
                style={innerButtonStyle}
                onClick={handleClear}
              >
                <XIcon size={sc.iconSize - 2} color={t.placeholder} />
              </button>
            )}
            <CaretDownIcon
              size={sc.iconSize}
              color={t.placeholder}
              style={{
                transition: 'transform 0.2s ease',
                transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
              }}
            />
          </div>
        </div>

        {errorMessage && (
          <span style={{ fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)", fontSize: '12px', color: t.borderError, lineHeight: 'normal' }}>
            {errorMessage}
          </span>
        )}
        {!errorMessage && helperText && (
          <span id={helperId} style={{ fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)", fontSize: '12px', color: t.helperText, lineHeight: 'normal' }}>
            {helperText}
          </span>
        )}

        {dropdown}
      </div>
    );
  }
);

ComboboxInner.displayName = 'Combobox';

/**
 * Kombinované vyhledávací pole se seznamem dle SM-UI design systému.
 *
 * Uživatel zadává text pro filtrování položek. Dropdown se vykresluje
 * přes React portál. Podporuje navigaci klávesami, vlastní hodnoty,
 * vícenásobný výběr a asynchronní filtrování přes `onInputChange`
 * (s `filterOption={false}` kit klientský filtr vypne). Hodnoty mohou být
 * `string` i `number`; typ `onChange` je odvozený z `multiple`.
 *
 * @example
 * ```tsx
 * // Jednoduchý výběr
 * <Combobox
 *   options={[{ value: 'cz', label: 'Česko' }, { value: 'sk', label: 'Slovensko' }]}
 *   value={zeme}
 *   onChange={setZeme}
 *   placeholder="Hledat zemi…"
 * />
 *
 * // Server-side search bez klientského filtru
 * <Combobox options={results} value={op} onChange={setOp} onInputChange={search} filterOption={false} loading={loading} />
 *
 * // Vícenásobný výběr
 * <Combobox multiple options={options} value={selected} onChange={setSelected} />
 * ```
 */
export const Combobox = ComboboxInner as unknown as (<V = string>(
  props: ComboboxProps<V> & React.RefAttributes<HTMLInputElement>,
) => React.ReactElement | null) & { displayName?: string };

Combobox.displayName = 'Combobox';
