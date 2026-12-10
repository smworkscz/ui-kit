import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { Minus as MinusIcon, Plus as PlusIcon, CaretUp as CaretUpIcon, CaretDown as CaretDownIcon } from '@phosphor-icons/react';
import { useTheme } from '../../hooks/useTheme';
import { controlHeight, controlFontSize, controlPaddingX, controlIconSize, fieldLabelGap } from '../../tokens';
import { ensurePlaceholderStyle, PLACEHOLDER_CLASS, placeholderVar } from '../../utils/placeholderStyle';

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
    helperText: '#ACACAC',
    buttonBg: 'rgba(255,255,255,0.06)',
    buttonHoverBg: 'rgba(255,255,255,0.12)',
    buttonText: '#ffffff',
    inlineHoverBorder: 'rgba(255,255,255,0.15)',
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
    buttonBg: 'rgba(0,0,0,0.04)',
    buttonHoverBg: 'rgba(0,0,0,0.08)',
    buttonText: '#1a1a1a',
    inlineHoverBorder: 'rgba(0,0,0,0.12)',
  },
} as const;

// ─── Size config ─────────────────────────────────────────────────────────────

const sizeConfig = {
  xs: { padX: controlPaddingX.xs, fontSize: `${controlFontSize.xs}px`, iconSize: controlIconSize.xs, height: controlHeight.xs },
  sm: { padX: controlPaddingX.sm, fontSize: `${controlFontSize.sm}px`, iconSize: controlIconSize.sm, height: controlHeight.sm },
  md: { padX: controlPaddingX.md, fontSize: `${controlFontSize.md}px`, iconSize: controlIconSize.md, height: controlHeight.md },
  lg: { padX: controlPaddingX.lg, fontSize: `${controlFontSize.lg}px`, iconSize: controlIconSize.lg, height: controlHeight.lg },
} as const;

// ─── Types ───────────────────────────────────────────────────────────────────

export type NumberInputSize = 'xs' | 'sm' | 'md' | 'lg';
export type NumberInputVariant = 'default' | 'compact' | 'inline';

interface NumberInputBaseProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'defaultValue' | 'onChange' | 'size' | 'type'> {
  /** Minimální povolená hodnota. */
  min?: number;
  /** Maximální povolená hodnota. */
  max?: number;
  /** Krok inkrementace / dekrementace. @default 1 */
  step?: number;
  /** Popisek zobrazený nad polem. Stylizován velkými písmeny dle SM-UI design systému. */
  label?: string;
  /** Označí pole jako povinné (hvězdička u popisku). */
  required?: boolean;
  /** Zástupný text zobrazený při prázdném poli. */
  placeholder?: string;
  /** Při `true` se pole zobrazí jako nevalidní. Při zadání řetězce se zobrazí chybová zpráva. */
  error?: boolean | string;
  /** Nápovědný text zobrazený pod polem. Nezobrazí se pokud je aktivní chybová zpráva. */
  helperText?: string;
  /** Zakáže celé pole včetně tlačítek. */
  disabled?: boolean;
  /**
   * Velikostní preset.
   * Pevná výška (border-box) a velikost písma:
   * - `'xs'` -- 28px, font 12px
   * - `'sm'` -- 32px, font 13px
   * - `'md'` -- výchozí, 36px, font 14px
   * - `'lg'` -- 40px, font 16px
   * @default 'md'
   */
  size?: NumberInputSize;
  /**
   * Varianta rozložení.
   * - `'default'` -- tlačítka −/+ po stranách
   * - `'compact'` -- šipky nahoru/dolů vpravo uvnitř pole
   * - `'inline'` -- bez tlačítek, bez rámečku v klidu (editace v buňce); šipky na klávesnici fungují
   * @default 'default'
   */
  variant?: NumberInputVariant;
  /**
   * Roztáhne pole na celou šířku kontejneru.
   * @default false
   */
  fullWidth?: boolean;
  /** Text zobrazený před hodnotou (např. měna). */
  prefix?: string;
  /** Text zobrazený za hodnotou (např. jednotka). */
  suffix?: string;
  /**
   * Voláno při potvrzení hodnoty — na blur a na Enter — jen pokud se hodnota
   * od získání fokusu změnila.
   */
  onCommit?: (value: number | null) => void;
  /**
   * `id` nativního inputu. Automaticky generováno, pokud chybí.
   * Ostatní nativní atributy (`aria-*`, `data-*`, `autoFocus`, …) se předají nativnímu `<input>`.
   */
  id?: string;
  /** Atribut `name` nativního inputu. */
  name?: string;
  /** Další inline styly pro obalový `<div>`. */
  style?: React.CSSProperties;
  /** Dodatečná CSS třída pro obalový `<div>`. */
  className?: string;
}

export interface NumberInputStrictProps extends NumberInputBaseProps {
  /** Pole nemůže být prázdné (výchozí) — blur doplní poslední platnou hodnotu. */
  allowEmpty?: false;
  /** Aktuální numerická hodnota. */
  value: number;
  /** Callback volaný při změně hodnoty. */
  onChange(value: number): void;
}

export interface NumberInputEmptyProps extends NumberInputBaseProps {
  /**
   * Povolí prázdné pole ("není nastaveno"). Vymazání pole zavolá `onChange(null)`
   * a blur prázdné pole nenahradí hodnotou `min`.
   */
  allowEmpty: true;
  /** Aktuální numerická hodnota; `null` = prázdné pole. */
  value: number | null;
  /** Callback volaný při změně hodnoty; `null`, když uživatel pole vymaže. */
  onChange(value: number | null): void;
}

export type NumberInputProps = NumberInputStrictProps | NumberInputEmptyProps;

interface NumberInputInternalProps extends NumberInputBaseProps {
  allowEmpty?: boolean;
  value: number | null;
  onChange: (value: any) => void;
}

// ─── NumberInput ─────────────────────────────────────────────────────────────

/**
 * Numerické vstupní pole s tlačítky +/− dle SM-UI design systému.
 *
 * Podržením tlačítka se hodnota plynule inkrementuje / dekrementuje.
 * Hodnota mimo rozsah `min`–`max` se ořízne při opuštění pole; během psaní se
 * propaguje jen hodnota v rozsahu. S `allowEmpty` může být pole prázdné (`null`).
 *
 * @example
 * ```tsx
 * <NumberInput value={count} onChange={setCount} min={0} max={100} step={5} />
 * <NumberInput value={price} onChange={setPrice} prefix="$" suffix="USD" />
 * <NumberInput value={port} onChange={setPort} allowEmpty min={1} max={65535} helperText="Port kontejneru" />
 * ```
 */
const NumberInputInner = React.forwardRef<HTMLInputElement, NumberInputInternalProps>(
  (
    {
      value,
      onChange,
      allowEmpty = false,
      min,
      max,
      step = 1,
      label,
      required,
      placeholder,
      error,
      helperText,
      disabled = false,
      size = 'md',
      variant = 'default',
      fullWidth = false,
      prefix,
      suffix,
      onCommit,
      id,
      name,
      style,
      className,
      onFocus,
      onBlur,
      onKeyDown,
      ...rest
    },
    ref
  ) => {
    const theme = useTheme();
    const t = tokens[theme];
    const autoId = useId();
    const inputId = id ?? autoId;
    const sc = sizeConfig[size];
    const [focused, setFocused] = useState(false);
    const [hovered, setHovered] = useState(false);
    const [hoveredBtn, setHoveredBtn] = useState<'minus' | 'plus' | 'up' | 'down' | null>(null);
    const [text, setText] = useState<string>(value == null ? '' : String(value));
    const focusValueRef = useRef<number | null>(null);
    const isInline = variant === 'inline';

    ensurePlaceholderStyle();

    const hasError = Boolean(error);
    const errorMessage = typeof error === 'string' ? error : undefined;

    // Text v poli sleduje hodnotu, pokud uživatel zrovna nepíše
    useEffect(() => {
      if (!focused) setText(value == null ? '' : String(value));
    }, [value, focused]);

    // ── Clamp helper ────────────────────────────────────────────────────

    const clamp = useCallback(
      (v: number): number => {
        let result = v;
        if (min !== undefined && result < min) result = min;
        if (max !== undefined && result > max) result = max;
        return result;
      },
      [min, max]
    );

    const inRange = (v: number) => (min === undefined || v >= min) && (max === undefined || v <= max);

    // ── Increment / Decrement ───────────────────────────────────────────

    const base = value ?? (min !== undefined ? min : 0);
    const increment = useCallback(() => {
      const next = clamp((value ?? (min !== undefined ? min - step : -step)) + step);
      onChange(next);
      setText(String(next));
    }, [value, step, min, onChange, clamp]);

    const decrement = useCallback(() => {
      const next = clamp((value ?? (max !== undefined ? max + step : step)) - step);
      onChange(next);
      setText(String(next));
    }, [value, step, max, onChange, clamp]);

    // ── Hold to repeat ──────────────────────────────────────────────────

    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const startHold = useCallback(
      (action: () => void) => {
        if (disabled) return;
        action();
        timeoutRef.current = setTimeout(() => {
          intervalRef.current = setInterval(action, 80);
        }, 400);
      },
      [disabled]
    );

    const stopHold = useCallback(() => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }, []);

    useEffect(() => {
      return () => stopHold();
    }, [stopHold]);

    // ── Direct input handling ───────────────────────────────────────────

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const raw = e.target.value;
      setText(raw);
      if (raw === '' || raw === '-') {
        if (allowEmpty && raw === '') onChange(null);
        return;
      }
      const parsed = parseFloat(raw);
      // Během psaní se propaguje jen hodnota v rozsahu; ořez až na blur
      if (!isNaN(parsed) && inRange(parsed)) {
        onChange(parsed);
      }
    };

    const commitValue = (): number | null => {
      const raw = text.trim();
      if (raw === '' || raw === '-') {
        if (allowEmpty) {
          setText('');
          if (value !== null) onChange(null);
          return null;
        }
        const fallback = clamp(value ?? base);
        setText(String(fallback));
        if (fallback !== value) onChange(fallback);
        return fallback;
      }
      const parsed = parseFloat(raw);
      const next = isNaN(parsed) ? clamp(value ?? base) : clamp(parsed);
      setText(String(next));
      if (next !== value) onChange(next);
      return next;
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      setFocused(false);
      onBlur?.(e);
      const committed = commitValue();
      if (onCommit && committed !== focusValueRef.current) onCommit(committed);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      onKeyDown?.(e);
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        increment();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        decrement();
      } else if (e.key === 'Enter') {
        const committed = commitValue();
        if (onCommit && committed !== focusValueRef.current) {
          focusValueRef.current = committed;
          onCommit(committed);
        }
      }
    };

    // ── Can increment / decrement ───────────────────────────────────────

    const canDecrement = min === undefined || value === null || value > min;
    const canIncrement = max === undefined || value === null || value < max;

    // ── Styles ───────────────────────────────────────────────────────────

    const inlineBorder = hasError
      ? t.borderError
      : focused
        ? t.borderFocus
        : hovered && !disabled
          ? t.inlineHoverBorder
          : 'transparent';

    const wrapperStyle: React.CSSProperties = {
      display: 'flex',
      alignItems: 'center',
      backgroundColor: isInline
        ? (focused ? t.background : 'transparent')
        : (disabled ? t.backgroundDisabled : t.background),
      border: `1px solid ${isInline ? inlineBorder : (hasError ? t.borderError : focused ? t.borderFocus : t.border)}`,
      borderRadius: isInline ? '6px' : '8px',
      boxSizing: 'border-box',
      transition: 'border-color 0.15s ease, background-color 0.15s ease',
      opacity: disabled ? 0.6 : 1,
      overflow: 'hidden',
      height: isInline ? undefined : sc.height,
    };

    const buttonStyle = (side: 'minus' | 'plus', canClick: boolean): React.CSSProperties => ({
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 0,
      border: 'none',
      background: hoveredBtn === side && canClick && !disabled ? t.buttonHoverBg : t.buttonBg,
      color: canClick && !disabled ? t.buttonText : t.placeholder,
      cursor: disabled || !canClick ? 'not-allowed' : 'pointer',
      flexShrink: 0,
      transition: 'background-color 0.12s ease',
      height: '100%',
      minWidth: sc.height - 2,
      userSelect: 'none',
    });

    const nativeStyle: React.CSSProperties = {
      flex: 1,
      minWidth: 0,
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
      textAlign: 'center',
      cursor: disabled ? 'not-allowed' : 'text',
      MozAppearance: 'textfield',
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

    const affixStyle: React.CSSProperties = {
      fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
      fontSize: sc.fontSize,
      color: t.placeholder,
      flexShrink: 0,
      userSelect: 'none',
      lineHeight: 1.25,
    };

    const bottomTextStyle: React.CSSProperties = {
      fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
      fontSize: '12px',
      lineHeight: 'normal',
    };

    // ── Compact chevron button style ──────────────────────────────────

    const chevronBtnStyle = (side: 'up' | 'down', canClick: boolean): React.CSSProperties => ({
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: 'none',
      background: hoveredBtn === side && canClick && !disabled ? t.buttonHoverBg : 'transparent',
      color: canClick && !disabled ? t.buttonText : t.placeholder,
      cursor: disabled || !canClick ? 'not-allowed' : 'pointer',
      padding: '0 6px',
      flex: 1,
      minHeight: 0,
      flexShrink: 0,
      transition: 'background-color 0.12s ease',
      userSelect: 'none',
      borderRadius: '2px',
    });

    const inputEl = (align: 'left' | 'center') => (
      <input
        {...rest}
        ref={ref}
        id={inputId}
        name={name}
        type="text"
        inputMode="decimal"
        className={PLACEHOLDER_CLASS}
        value={text}
        placeholder={placeholder}
        required={required}
        onChange={handleInputChange}
        onFocus={(e) => { setFocused(true); focusValueRef.current = value; onFocus?.(e); }}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value ?? undefined}
        style={{ ...nativeStyle, textAlign: align }}
      />
    );

    const labelEl = label && (
      <label htmlFor={inputId} style={labelStyle}>
        {label}
        {required && <span style={{ color: t.borderError, marginLeft: '3px' }}>*</span>}
      </label>
    );

    const bottomEl = (
      <>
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
      </>
    );

    const rootStyle: React.CSSProperties = {
      display: fullWidth ? 'flex' : 'inline-flex',
      width: fullWidth ? '100%' : undefined,
      flexDirection: 'column',
      gap: `${fieldLabelGap}px`,
      ...style,
    };

    if (variant === 'inline') {
      return (
        <div style={rootStyle} className={className}>
          {labelEl}
          <div
            style={wrapperStyle}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
          >
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '4px', padding: '2px 6px', minWidth: 0 }}>
              {prefix && <span style={affixStyle}>{prefix}</span>}
              {inputEl('left')}
              {suffix && <span style={affixStyle}>{suffix}</span>}
            </div>
          </div>
          {bottomEl}
        </div>
      );
    }

    if (variant === 'compact') {
      return (
        <div style={rootStyle} className={className}>
          {labelEl}

          <div style={wrapperStyle}>
            {/* Input area */}
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '4px', padding: `0 ${sc.padX}px`, minWidth: 0 }}>
              {prefix && <span style={affixStyle}>{prefix}</span>}
              {inputEl('left')}
              {suffix && <span style={affixStyle}>{suffix}</span>}
            </div>

            {/* Compact chevron buttons */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              alignSelf: 'stretch',
              borderLeft: `1px solid ${hasError ? t.borderError : focused ? t.borderFocus : t.border}`,
              transition: 'border-color 0.15s ease',
            }}>
              <button
                type="button"
                tabIndex={-1}
                aria-label="Zvýšit hodnotu"
                disabled={disabled || !canIncrement}
                style={chevronBtnStyle('up', canIncrement)}
                onMouseDown={() => startHold(increment)}
                onMouseUp={stopHold}
                onMouseLeave={() => { stopHold(); setHoveredBtn(null); }}
                onMouseEnter={() => setHoveredBtn('up')}
              >
                <CaretUpIcon size={10} weight="bold" />
              </button>
              <button
                type="button"
                tabIndex={-1}
                aria-label="Snížit hodnotu"
                disabled={disabled || !canDecrement}
                style={chevronBtnStyle('down', canDecrement)}
                onMouseDown={() => startHold(decrement)}
                onMouseUp={stopHold}
                onMouseLeave={() => { stopHold(); setHoveredBtn(null); }}
                onMouseEnter={() => setHoveredBtn('down')}
              >
                <CaretDownIcon size={10} weight="bold" />
              </button>
            </div>
          </div>

          {bottomEl}
        </div>
      );
    }

    return (
      <div style={rootStyle} className={className}>
        {labelEl}

        <div style={wrapperStyle}>
          {/* Minus button */}
          <button
            type="button"
            tabIndex={-1}
            aria-label="Snížit hodnotu"
            disabled={disabled || !canDecrement}
            style={buttonStyle('minus', canDecrement)}
            onMouseDown={() => startHold(decrement)}
            onMouseUp={stopHold}
            onMouseLeave={() => {
              stopHold();
              setHoveredBtn(null);
            }}
            onMouseEnter={() => setHoveredBtn('minus')}
          >
            <MinusIcon size={sc.iconSize} />
          </button>

          {/* Input area */}
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', padding: '0 4px', minWidth: 0 }}>
            {prefix && <span style={affixStyle}>{prefix}</span>}
            {inputEl('center')}
            {suffix && <span style={affixStyle}>{suffix}</span>}
          </div>

          {/* Plus button */}
          <button
            type="button"
            tabIndex={-1}
            aria-label="Zvýšit hodnotu"
            disabled={disabled || !canIncrement}
            style={buttonStyle('plus', canIncrement)}
            onMouseDown={() => startHold(increment)}
            onMouseUp={stopHold}
            onMouseLeave={() => {
              stopHold();
              setHoveredBtn(null);
            }}
            onMouseEnter={() => setHoveredBtn('plus')}
          >
            <PlusIcon size={sc.iconSize} />
          </button>
        </div>

        {bottomEl}
      </div>
    );
  }
);

NumberInputInner.displayName = 'NumberInput';

export const NumberInput = NumberInputInner as unknown as ((
  props: NumberInputProps & React.RefAttributes<HTMLInputElement>,
) => React.ReactElement | null) & { displayName?: string };

NumberInput.displayName = 'NumberInput';
