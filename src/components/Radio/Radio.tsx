import React, { useId, useRef } from 'react';
import { useTheme } from '../../hooks/useTheme';

// ─── Design tokens ───────────────────────────────────────────────────────────

const tokens = {
  dark: {
    border: 'rgba(255,255,255,0.3)',
    borderError: '#EF3838',
    background: 'rgba(3,3,3,0.75)',
    backgroundDisabled: 'rgba(3,3,3,0.4)',
    text: '#ffffff',
    label: '#ffffff',
    helperText: '#ACACAC',
    dot: '#FC4F00',
    dotRing: '#FC4F00',
  },
  light: {
    border: 'rgba(0,0,0,0.2)',
    borderError: '#EF3838',
    background: 'rgba(255,255,255,0.85)',
    backgroundDisabled: 'rgba(240,240,240,0.6)',
    text: '#1a1a1a',
    label: '#1a1a1a',
    helperText: '#888888',
    dot: '#FC4F00',
    dotRing: '#FC4F00',
  },
} as const;

// ─── Size config ─────────────────────────────────────────────────────────────

const sizeConfig = {
  sm: { box: 16, dot: 6, fontSize: '14px', gap: '6px' },
  md: { box: 20, dot: 8, fontSize: '16px', gap: '8px' },
  lg: { box: 24, dot: 10, fontSize: '18px', gap: '10px' },
} as const;

// ─── Types ───────────────────────────────────────────────────────────────────

export type RadioSize = 'sm' | 'md' | 'lg';

export interface RadioProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'size' | 'checked' | 'type' | 'value' | 'style' | 'className'> {
  /** Hodnota tohoto přepínače. */
  value: string;
  /** Zda je tento přepínač vybrán. */
  checked?: boolean;
  /** Callback volaný při výběru. */
  onChange?: (value: string) => void;
  /** Textový popisek. */
  label?: string;
  /** Vysvětlivka zobrazená tlumeně pod popiskem. */
  helperText?: string;
  /** Deaktivuje přepínač. */
  disabled?: boolean;
  /** Atribut `name` — spojuje přepínače do skupiny (šipky, `FormData`). `RadioGroup` ho doplní sám. */
  name?: string;
  /**
   * Velikostní preset.
   * @default 'md'
   */
  size?: RadioSize;
  /** Dodatečná CSS třída. */
  className?: string;
  /** Další inline styly. */
  style?: React.CSSProperties;
}

export interface RadioGroupOption<V extends string = string> {
  /** Hodnota volby. */
  value: V;
  /** Zobrazený popisek. */
  label: string;
  /** Vysvětlivka zobrazená tlumeně pod popiskem volby. */
  helperText?: string;
  /** Deaktivuje tuto volbu. */
  disabled?: boolean;
}

export interface RadioGroupProps<V extends string = string> {
  /** Aktuálně vybraná hodnota. */
  value?: V;
  /** Callback volaný při změně výběru. */
  onChange?: (value: V) => void;
  /** Atribut `name` pro všechny přepínače ve skupině. Automaticky generováno, pokud chybí. */
  name?: string;
  /** Popisek skupiny. */
  label?: string;
  /** Seznam voleb. */
  options: RadioGroupOption<V>[];
  /**
   * Směr rozložení voleb.
   * @default 'vertical'
   */
  direction?: 'vertical' | 'horizontal';
  /**
   * Chybový stav. Při řetězci se zobrazí chybová zpráva.
   */
  error?: boolean | string;
  /** Nápovědný text pod skupinou. */
  helperText?: string;
  /**
   * Velikostní preset pro všechny přepínače ve skupině.
   * @default 'md'
   */
  size?: RadioSize;
  /** Dodatečná CSS třída. */
  className?: string;
  /** Další inline styly. */
  style?: React.CSSProperties;
}

// ─── Radio ───────────────────────────────────────────────────────────────────

/**
 * Přepínací tlačítko (radio) dle SM-UI design systému.
 *
 * Používá vlastní SVG kruh s oranžovou tečkou při výběru.
 * Podporuje velikostní presety a tmavý / světlý režim.
 *
 * @example
 * ```tsx
 * <Radio value="a" label="Volba A" checked={selected === 'a'} onChange={setSelected} />
 * ```
 */
export const Radio: React.FC<RadioProps> = ({
  value,
  checked = false,
  onChange,
  label,
  helperText,
  disabled = false,
  name,
  size = 'md',
  className,
  style,
  id: idProp,
  ...rest
}) => {
  const theme = useTheme();
  const t = tokens[theme];
  const sc = sizeConfig[size];
  const autoId = useId();
  const id = idProp ?? autoId;
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    if (disabled) return;
    onChange?.(value);
  };

  // Šipky přepínají v rámci skupiny (podle `name`), jako u nativních radio inputů
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!name || disabled) return;
    const dir = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const group = Array.from(document.querySelectorAll<HTMLInputElement>(`input[type="radio"][name="${CSS.escape(name)}"]`))
      .filter((el) => !el.disabled);
    const idx = group.indexOf(e.currentTarget);
    if (idx === -1) return;
    const next = group[(idx + dir + group.length) % group.length];
    next.focus();
    next.click();
  };

  const borderColor = checked ? t.dotRing : t.border;
  const bg = disabled ? t.backgroundDisabled : t.background;

  const circleStyle: React.CSSProperties = {
    width: sc.box,
    height: sc.box,
    borderRadius: '50%',
    border: `1.5px solid ${borderColor}`,
    backgroundColor: bg,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'border-color 0.15s ease',
    opacity: disabled ? 0.5 : 1,
  };

  const labelStyle: React.CSSProperties = {
    fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
    fontSize: sc.fontSize,
    color: t.text,
    cursor: disabled ? 'not-allowed' : 'pointer',
    userSelect: 'none',
    lineHeight: 'normal',
  };

  return (
    <div style={{ display: 'inline-flex', ...style }} className={className}>
      <label
        htmlFor={id}
        style={{
          display: 'inline-flex',
          alignItems: helperText ? 'flex-start' : 'center',
          gap: sc.gap,
          cursor: disabled ? 'not-allowed' : 'pointer',
        }}
        onClick={(e) => {
          if (e.target === inputRef.current) return;
          e.preventDefault();
          handleClick();
          inputRef.current?.focus();
        }}
      >
        <input
          ref={inputRef}
          id={id}
          type="radio"
          name={name}
          value={value}
          checked={checked}
          disabled={disabled}
          onChange={() => onChange?.(value)}
          onKeyDown={handleKeyDown}
          style={{ position: 'absolute', opacity: 0, width: 0, height: 0, pointerEvents: 'none' }}
          {...rest}
        />
        <span style={{ ...circleStyle, marginTop: helperText ? '1px' : 0 }}>
          {checked && (
            <span
              style={{
                width: sc.dot,
                height: sc.dot,
                borderRadius: '50%',
                backgroundColor: t.dot,
                transition: 'transform 0.15s ease',
              }}
            />
          )}
        </span>
        {(label || helperText) && (
          <span style={{ display: 'flex', flexDirection: 'column', gap: '2px', minWidth: 0 }}>
            {label && <span style={labelStyle}>{label}</span>}
            {helperText && (
              <span style={{ fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)", fontSize: '12px', lineHeight: 'normal', color: t.helperText }}>
                {helperText}
              </span>
            )}
          </span>
        )}
      </label>
    </div>
  );
};

Radio.displayName = 'Radio';

// ─── RadioGroup ──────────────────────────────────────────────────────────────

/**
 * Skupina přepínačů s popiskem, chybovým stavem a nápovědným textem.
 *
 * @example
 * ```tsx
 * <RadioGroup
 *   label="Pohlaví"
 *   value={gender}
 *   onChange={setGender}
 *   options={[
 *     { value: 'male', label: 'Muž' },
 *     { value: 'female', label: 'Žena', helperText: 'Vysvětlivka pod volbou' },
 *   ]}
 * />
 * ```
 */
const RadioGroupInner = ({
  value,
  onChange,
  name: nameProp,
  label,
  options,
  direction = 'vertical',
  error,
  helperText,
  size = 'md',
  className,
  style,
}: RadioGroupProps<string>) => {
  const theme = useTheme();
  const t = tokens[theme];
  const autoName = useId();
  const name = nameProp ?? autoName;

  const hasError = Boolean(error);
  const errorMessage = typeof error === 'string' ? error : undefined;

  const groupLabelStyle: React.CSSProperties = {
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
      role="radiogroup"
      aria-label={label}
      aria-invalid={hasError || undefined}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        ...style,
      }}
      className={className}
    >
      {label && <span style={groupLabelStyle}>{label}</span>}
      <div
        style={{
          display: 'flex',
          flexDirection: direction === 'horizontal' ? 'row' : 'column',
          gap: direction === 'horizontal' ? '16px' : '6px',
        }}
      >
        {options.map((opt) => (
          <Radio
            key={opt.value}
            name={name}
            value={opt.value}
            label={opt.label}
            helperText={opt.helperText}
            checked={value === opt.value}
            onChange={onChange}
            disabled={opt.disabled}
            size={size}
          />
        ))}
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
    </div>
  );
};

export const RadioGroup = RadioGroupInner as unknown as (<V extends string = string>(
  props: RadioGroupProps<V>,
) => React.ReactElement | null) & { displayName?: string };

RadioGroup.displayName = 'RadioGroup';
