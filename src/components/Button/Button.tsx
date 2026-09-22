import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from '../../hooks/useTheme';

// ─── Design tokens ───────────────────────────────────────────────────────────

const colors = {
  primary: '#FC4F00',
  primaryHover: '#FF6D2A',
  secondaryBgDark: 'rgba(255,255,255,0.08)',
  secondaryBgLight: 'rgba(0,0,0,0.05)',
  secondaryHoverDark: 'rgba(255,255,255,0.14)',
  secondaryHoverLight: 'rgba(0,0,0,0.09)',
  outlineHoverDark: 'rgba(0,0,0,0.7)',
  outlineHoverLight: 'rgba(0,0,0,0.05)',
  borderDark: 'rgba(255,255,255,0.3)',
  borderLight: 'rgba(0,0,0,0.2)',
  white: '#ffffff',
  black: '#1a1a1a',
} as const;

// ─── Size config ─────────────────────────────────────────────────────────────

const sizeConfig = {
  sm: { paddingText: '6px 12px', paddingSquare: '6px', fontSize: '12px', gap: '6px', height: '30px' },
  md: { paddingText: '8px 16px', paddingSquare: '8px', fontSize: '14px', gap: '8px', height: '36px' },
  lg: { paddingText: '12px 20px', paddingSquare: '12px', fontSize: '16px', gap: '10px', height: '42px' },
} as const;

// ─── Spinner (no CSS required — rAF-driven rotation) ─────────────────────────

const Spinner: React.FC<{ size?: number }> = ({ size = 14 }) => {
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
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="2" strokeOpacity="0.25" />
      <path
        d="M8 2a6 6 0 0 1 6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
};

// ─── Types ───────────────────────────────────────────────────────────────────

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'danger' | 'danger-outline';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonIconPosition = 'left' | 'right';

/** Sdílené props pro režim `<button>` i `<a>`. */
interface ButtonBaseProps {
  /**
   * Vizuální varianta tlačítka.
   * - `primary`   — oranžové vyplnění (#FC4F00)
   * - `secondary` — jemné tónované pozadí bez okraje (viditelné i na kartě)
   * - `outline`   — průhledné s okrajem
   * - `danger`    — červené vyplnění (#EF3838)
   * - `danger-outline` — průhledné s červeným okrajem a červeným textem
   * @default 'primary'
   */
  variant?: ButtonVariant;
  /**
   * Velikostní preset.
   * @default 'md'
   */
  size?: ButtonSize;
  /**
   * Volitelná ikona — libovolný React uzel (SVG, komponenta…).
   * Při použití bez `children` se tlačítko vykreslí jako čtverec.
   */
  icon?: React.ReactNode;
  /**
   * Na které straně se ikona zobrazí vzhledem k textu.
   * @default 'left'
   */
  iconPosition?: ButtonIconPosition;
  /**
   * Při `true` je tlačítko neaktivní a místo ikony se zobrazí spinner
   * (nebo samotný spinner, pokud ikona chybí).
   * Ukazatel myši je blokován; `onClick` se nevyvolá.
   */
  loading?: boolean;
  /**
   * Pozice spinneru při loading.
   * - `'replace'` — spinner nahradí ikonu (výchozí)
   * - `'after-text'` — spinner se zobrazí za textem vedle ikony
   * @default 'replace'
   */
  loadingPosition?: 'replace' | 'after-text';
  /**
   * Roztáhne tlačítko na dostupnou šířku. Ve flex řádku vedle jiných prvků
   * vyplní zbytek (`flex: 1 1 auto`, `min-width: 0`), nepřeteče rodiče.
   */
  fullWidth?: boolean;
  /**
   * Další inline styly aplikované na kořenový element (`<button>` nebo `<a>`).
   * Sloučeny za všechny variantní / velikostní styly — pro jednorázové přepsání.
   */
  style?: React.CSSProperties;
  /**
   * Dodatečná CSS třída pro kořenový element.
   */
  className?: string;
  /**
   * Textový obsah tlačítka.
   * Při vynechání (pokud je zadána `icon`) se tlačítko vykreslí jako čtverec.
   */
  children?: React.ReactNode;
}

/** Vykreslení jako nativní `<button>` (výchozí). Dědí všechny standardní atributy — včetně `onClick`, `type`, `form`, `name`, `value`, `aria-*` apod. */
export interface ButtonAsButtonProps
  extends ButtonBaseProps,
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps> {
  /** Při vynechání se komponenta vykreslí jako `<button>`. */
  href?: undefined;
}

/** Vykreslení jako `<a>` odkaz, pokud je zadáno `href`. Vhodné pro navigační tlačítka. */
export interface ButtonAsAnchorProps
  extends ButtonBaseProps,
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonBaseProps> {
  href: string;
}

export type ButtonProps = ButtonAsButtonProps | ButtonAsAnchorProps;

// ─── Component ───────────────────────────────────────────────────────────────

export const Button = React.forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  ButtonProps
>(
  (
    {
      variant = 'primary',
      size = 'md',
      icon,
      iconPosition = 'left',
      loading = false,
      loadingPosition = 'replace',
      fullWidth = false,
      children,
      style,
      className,
      ...rest
    },
    ref
  ) => {
    const [hovered, setHovered] = useState(false);
    const theme = useTheme();
    const isDark = theme === 'dark';

    const isAnchor = typeof (rest as ButtonAsAnchorProps).href === 'string';
    const isDisabled =
      loading || (isAnchor ? false : !!(rest as ButtonAsButtonProps).disabled);

    const hasText = children !== undefined && children !== null && children !== '';
    const hasIcon = icon !== undefined && icon !== null;
    const isSquare = (hasIcon || loading) && !hasText;

    const { paddingText, paddingSquare, fontSize, gap, height } = sizeConfig[size];

    // ── Base styles ──────────────────────────────────────────────────────────
    const base: React.CSSProperties = {
      display: fullWidth ? 'flex' : 'inline-flex',
      width: fullWidth ? '100%' : undefined,
      // fullWidth = "vyplň dostupný prostor", ne "100 % rodiče a nikdy se nezmenši"
      flex: fullWidth ? '1 1 auto' : undefined,
      minWidth: fullWidth ? 0 : undefined,
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: fullWidth ? undefined : 0,
      gap: hasText && (hasIcon || loading) ? gap : undefined,
      padding: isSquare ? paddingSquare : paddingText,
      height: isSquare ? height : height,
      borderRadius: '8px',
      cursor: isDisabled ? 'not-allowed' : 'pointer',
      opacity: isDisabled ? 0.5 : 1,
      outline: 'none',
      textDecoration: 'none',
      fontFamily: "'Zalando Sans Expanded', sans-serif",
      fontStyle: 'normal',
      fontWeight: 400,
      fontSize,
      lineHeight: '1',
      whiteSpace: 'nowrap',
      transition: 'background-color 0.15s ease, border-color 0.15s ease',
      userSelect: 'none',
      WebkitUserSelect: 'none',
      boxSizing: 'border-box',
      pointerEvents: isDisabled ? 'none' : undefined,
    };

    // ── Variant styles ────────────────────────────────────────────────────────
    const variantStyle = ((): React.CSSProperties => {
      switch (variant) {
        case 'primary':
          return {
            backgroundColor: hovered ? colors.primaryHover : colors.primary,
            color: colors.white,
            border: '1px solid transparent',
          };
        case 'secondary':
          return {
            backgroundColor: hovered
              ? (isDark ? colors.secondaryHoverDark : colors.secondaryHoverLight)
              : (isDark ? colors.secondaryBgDark : colors.secondaryBgLight),
            color: isDark ? colors.white : colors.black,
            border: '1px solid transparent',
          };
        case 'outline':
          return {
            backgroundColor: hovered
              ? (isDark ? colors.outlineHoverDark : colors.outlineHoverLight)
              : 'transparent',
            color: isDark ? colors.white : colors.black,
            border: `1px solid ${hovered
                ? (isDark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.5)')
                : (isDark ? colors.borderDark : colors.borderLight)
              }`,
          };
        case 'danger':
          return {
            backgroundColor: hovered ? '#FF5252' : '#EF3838',
            color: colors.white,
            border: '1px solid transparent',
          };
        case 'danger-outline':
          return {
            backgroundColor: hovered ? 'rgba(239,56,56,0.08)' : 'transparent',
            color: '#EF3838',
            border: `1px solid ${hovered ? '#EF3838' : 'rgba(239,56,56,0.5)'}`,
          };
      }
    })();

    // ── Icon / spinner slot ───────────────────────────────────────────────────
    const isAfterText = loadingPosition === 'after-text';
    const spinnerEl = <Spinner size={parseInt(fontSize) - 1} />;
    const iconSlot = (
      <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        {loading && !isAfterText ? spinnerEl : icon}
      </span>
    );
    const afterTextSpinner = loading && isAfterText ? (
      <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        {spinnerEl}
      </span>
    ) : null;
    const showIconSlot = (loading && !isAfterText) || hasIcon;

    // ── Content layout ────────────────────────────────────────────────────────
    // Text span je inline-flex: ikona vložená jako potomek (<Button><Icon/> Text</Button>)
    // zůstane v řádku i s CSS resetem `svg { display: block }`.
    const textEl = hasText && (
      <span style={{ display: 'inline-flex', alignItems: 'center', gap, minWidth: 0 }}>{children}</span>
    );
    const content =
      iconPosition === 'right' ? (
        <>
          {textEl}
          {afterTextSpinner}
          {showIconSlot && iconSlot}
        </>
      ) : (
        <>
          {showIconSlot && iconSlot}
          {textEl}
          {afterTextSpinner}
        </>
      );

    const sharedProps = {
      style: { ...base, ...variantStyle, ...style },
      className,
      onMouseEnter: (e: React.MouseEvent) => {
        setHovered(true);
        (rest as React.HTMLAttributes<HTMLElement>).onMouseEnter?.(
          e as React.MouseEvent<HTMLElement>
        );
      },
      onMouseLeave: (e: React.MouseEvent) => {
        setHovered(false);
        (rest as React.HTMLAttributes<HTMLElement>).onMouseLeave?.(
          e as React.MouseEvent<HTMLElement>
        );
      },
    };

    if (isAnchor) {
      const { href, target, rel, ...anchorRest } = rest as ButtonAsAnchorProps;
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          target={target}
          rel={rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined)}
          aria-disabled={isDisabled || undefined}
          {...(anchorRest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
          {...sharedProps}
        >
          {content}
        </a>
      );
    }

    const { disabled, type = 'button', ...buttonRest } = rest as ButtonAsButtonProps;
    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        type={type}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        {...(buttonRest as React.ButtonHTMLAttributes<HTMLButtonElement>)}
        {...sharedProps}
      >
        {content}
      </button>
    );
  }
);

Button.displayName = 'Button';
