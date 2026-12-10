import React, { useId, useState, useRef, useEffect, useCallback } from 'react';
import { useTheme } from '../../hooks/useTheme';
import { colors, controlHeight, controlFontSize, controlPaddingX, fieldLabelGap, focusRing } from '../../tokens';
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
    counter: '#ACACAC',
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
    counter: '#888888',
    inlineHoverBorder: 'rgba(0,0,0,0.12)',
  },
} as const;

// ─── Size config ─────────────────────────────────────────────────────────────

const sizeConfig = {
  xs: { padding: `4px ${controlPaddingX.xs}px`, fontSize: `${controlFontSize.xs}px`, minHeight: controlHeight.xs },
  sm: { padding: `5px ${controlPaddingX.sm}px`, fontSize: `${controlFontSize.sm}px`, minHeight: controlHeight.sm },
  md: { padding: `6px ${controlPaddingX.md}px`, fontSize: `${controlFontSize.md}px`, minHeight: controlHeight.md },
  lg: { padding: `7px ${controlPaddingX.lg}px`, fontSize: `${controlFontSize.lg}px`, minHeight: controlHeight.lg },
} as const;

// ─── Types ───────────────────────────────────────────────────────────────────

export type TextareaSize = 'xs' | 'sm' | 'md' | 'lg';
export type TextareaResize = 'none' | 'vertical' | 'both';
export type TextareaVariant = 'default' | 'inline';

export interface TextareaProps
  extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'> {
  /**
   * Vizuální varianta.
   * - `'default'` — pole s pozadím a rámečkem
   * - `'inline'` — bez pozadí a rámečku v klidu (vypadá jako text), rámeček až na hover / focus.
   *   Pro editaci přímo v buňce tabulky nebo kartě. Doporučeno s `autoHeight`.
   * @default 'default'
   */
  variant?: TextareaVariant;
  /**
   * Voláno při potvrzení hodnoty — na blur a na Ctrl/Cmd+Enter — jen pokud se hodnota
   * od získání fokusu změnila.
   */
  onCommit?: (value: string) => void;
  /**
   * Popisek zobrazený nad textovým polem.
   * Stylizován velkými písmeny dle SM-UI design systému.
   */
  label?: string;
  /**
   * Při `true` se pole zobrazí jako nevalidní (červený okraj).
   * Při zadání řetězce se pod polem zobrazí chybová zpráva.
   */
  error?: boolean | string;
  /** Nápovědný text zobrazený pod polem. */
  helperText?: string;
  /** Při `true` se pole zobrazí jako neaktivní. */
  disabled?: boolean;
  /**
   * Při `true` se pole zobrazí pouze pro čtení se sníženou opacitou.
   */
  loading?: boolean;
  /**
   * Velikostní preset (písmo 12 / 13 / 14 / 16 px). Minimální výška pole odpovídá
   * výškám ovládacích prvků: xs 28, sm 32, md 36, lg 40 px (platí pro `rows={1}`,
   * víceřádkové pole roste podle `rows`).
   * @default 'md'
   */
  size?: TextareaSize;
  /**
   * Roztáhne pole na celou šířku kontejneru.
   * @default false
   */
  fullWidth?: boolean;
  /** Povinné pole — zobrazí hvězdičku u popisku. */
  required?: boolean;
  /**
   * Počet řádků.
   * @default 4
   */
  rows?: number;
  /**
   * Maximální počet znaků. Při zadání se zobrazí počítadlo.
   */
  maxLength?: number;
  /**
   * Režim změny velikosti textového pole.
   * Ignorováno, pokud je `autoHeight` zapnuto.
   * @default 'vertical'
   */
  resize?: TextareaResize;
  /**
   * Automatická výška — pole se přizpůsobí obsahu.
   * Při zapnutí je `resize` automaticky nastaven na `'none'`.
   * @default false
   */
  autoHeight?: boolean;
  /**
   * Minimální počet řádků (použito společně s `autoHeight`).
   * Pokud `autoHeight` není zapnuto, funguje jako `rows`.
   * @default 1
   */
  minRows?: number;
  /**
   * Maximální počet řádků (použito společně s `autoHeight`).
   * Po dosažení se zobrazí scrollbar.
   */
  maxRows?: number;
  /** Dodatečná CSS třída pro obalový element. */
  className?: string;
  /**
   * Další inline styly pro **obalový** element.
   */
  style?: React.CSSProperties;
  /**
   * Další inline styly aplikované přímo na nativní `<textarea>` element.
   */
  inputStyle?: React.CSSProperties;
}

// ─── Textarea ────────────────────────────────────────────────────────────────

/**
 * Víceřádkové textové pole dle SM-UI design systému.
 *
 * Sdílí API s komponentou `Input` — podporuje popisek, chybový stav,
 * nápovědný text, počítadlo znaků a velikostní presety.
 *
 * @example
 * ```tsx
 * <Textarea label="Poznámka" placeholder="Napište poznámku…" rows={5} />
 * <Textarea label="Bio" maxLength={200} helperText="Krátký popis" />
 * <Textarea variant="inline" autoHeight value={note} onChange={...} onCommit={save} />
 * ```
 */
export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      error,
      helperText,
      disabled,
      loading = false,
      size = 'md',
      fullWidth = false,
      required,
      rows = 4,
      maxLength,
      resize = 'vertical',
      autoHeight = false,
      minRows,
      maxRows,
      variant = 'default',
      onCommit,
      className,
      style,
      inputStyle,
      value,
      onChange,
      onFocus,
      onBlur,
      onKeyDown,
      ...rest
    },
    ref
  ) => {
    const theme = useTheme();
    const t = tokens[theme];
    const sc = sizeConfig[size];
    const autoId = useId();
    const textareaId = rest.id ?? autoId;
    const [focused, setFocused] = useState(false);
    const [hovered, setHovered] = useState(false);
    const internalRef = useRef<HTMLTextAreaElement | null>(null);
    const focusValueRef = useRef<string | undefined>(undefined);
    const isInline = variant === 'inline';

    ensurePlaceholderStyle();

    const commit = (el: HTMLTextAreaElement) => {
      if (!onCommit) return;
      if (focusValueRef.current !== el.value) {
        focusValueRef.current = el.value;
        onCommit(el.value);
      }
    };

    // ── Auto-height logic ───────────────────────────────────────────────

    const adjustHeight = useCallback(() => {
      const el = internalRef.current;
      if (!el || !autoHeight) return;

      // Reset height to measure scrollHeight correctly
      el.style.height = 'auto';

      // Calculate line height from computed styles
      const computed = getComputedStyle(el);
      const lineHeight = parseFloat(computed.lineHeight) || parseFloat(computed.fontSize) * 1.5;
      const paddingTop = parseFloat(computed.paddingTop) || 0;
      const paddingBottom = parseFloat(computed.paddingBottom) || 0;
      const padding = paddingTop + paddingBottom;

      // Calculate min/max heights based on rows
      const effectiveMinRows = minRows ?? 1;
      const minHeight = lineHeight * effectiveMinRows + padding;
      const maxHeight = maxRows ? lineHeight * maxRows + padding : Infinity;

      // Apply
      const newHeight = Math.min(Math.max(el.scrollHeight, minHeight), maxHeight);
      el.style.height = `${newHeight}px`;
      el.style.overflowY = el.scrollHeight > maxHeight ? 'auto' : 'hidden';
    }, [autoHeight, minRows, maxRows]);

    useEffect(() => {
      adjustHeight();
    }, [value, adjustHeight]);

    // Combine refs
    const setRefs = useCallback(
      (el: HTMLTextAreaElement | null) => {
        internalRef.current = el;
        if (typeof ref === 'function') ref(el);
        else if (ref) (ref as React.MutableRefObject<HTMLTextAreaElement | null>).current = el;
      },
      [ref],
    );

    // Effective resize — disable when autoHeight
    const effectiveResize = autoHeight ? 'none' : resize;
    // Effective rows — use minRows for initial when autoHeight
    const effectiveRows = autoHeight ? (minRows ?? 1) : rows;

    const isDisabled = disabled || loading;
    const hasError = Boolean(error);
    const errorMessage = typeof error === 'string' ? error : undefined;

    const currentLength = typeof value === 'string' ? value.length : 0;

    const inlineBorder = hasError
      ? t.borderError
      : focused
        ? colors.primary
        : hovered && !isDisabled
          ? t.inlineHoverBorder
          : 'transparent';

    const wrapperStyle: React.CSSProperties = {
      backgroundColor: isInline
        ? (focused ? t.background : 'transparent')
        : (isDisabled ? t.backgroundDisabled : t.background),
      border: `1px solid ${isInline ? inlineBorder : (hasError ? t.borderError : focused ? t.borderFocus : t.border)}`,
      borderRadius: isInline ? '6px' : '8px',
      padding: isInline ? '2px 6px' : sc.padding,
      minHeight: isInline ? undefined : sc.minHeight,
      display: 'flex',
      alignItems: 'center',
      boxSizing: 'border-box',
      boxShadow: isInline && focused && !hasError ? focusRing : 'none',
      transition: 'border-color 0.15s ease, background-color 0.15s ease, box-shadow 0.15s ease',
      opacity: isDisabled ? 0.6 : 1,
      cursor: isDisabled ? 'not-allowed' : 'text',
    };

    const nativeStyle: React.CSSProperties = {
      width: '100%',
      minWidth: 0,
      background: 'transparent',
      border: 'none',
      outline: 'none',
      fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
      fontStyle: 'normal',
      fontWeight: 400,
      fontSize: sc.fontSize,
      lineHeight: '1.5',
      color: t.text,
      cursor: isDisabled ? 'not-allowed' : 'text',
      resize: effectiveResize,
      boxSizing: 'border-box',
      overflow: autoHeight ? 'hidden' : undefined,
      display: 'block',
      ...placeholderVar(t.placeholder),
      ...inputStyle,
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

    const bottomTextStyle: React.CSSProperties = {
      fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
      fontSize: '12px',
      lineHeight: 'normal',
    };

    return (
      <div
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
          <label htmlFor={textareaId} style={labelStyle}>
            {label}
            {required && <span style={{ color: t.borderError, marginLeft: '3px' }}>*</span>}
          </label>
        )}

        <div
          style={wrapperStyle}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <textarea
            ref={setRefs}
            id={textareaId}
            rows={effectiveRows}
            maxLength={maxLength}
            disabled={disabled}
            required={required}
            readOnly={loading || rest.readOnly}
            value={value}
            onChange={onChange}
            className={PLACEHOLDER_CLASS}
            style={nativeStyle}
            onFocus={(e) => { setFocused(true); focusValueRef.current = e.currentTarget.value; onFocus?.(e); }}
            onBlur={(e) => { setFocused(false); commit(e.currentTarget); onBlur?.(e); }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) commit(e.currentTarget);
              onKeyDown?.(e);
            }}
            {...rest}
          />
        </div>

        {/* Inline varianta bez nápovědy nespotřebuje spodní řádek (editace v buňce); výchozí varianta beze změny */}
        {(!isInline || errorMessage || helperText || maxLength !== undefined) && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div style={{ flex: 1 }}>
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
          </div>
          {maxLength !== undefined && (
            <span style={{ ...bottomTextStyle, color: currentLength > maxLength ? t.borderError : t.counter, flexShrink: 0 }}>
              {currentLength}/{maxLength}
            </span>
          )}
        </div>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
