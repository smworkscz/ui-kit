import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from '../../hooks/useTheme';
import { Tooltip } from '../Tooltip/Tooltip';
import { colors, controlHeight, controlFontSize, controlPaddingX, controlIconSize, focusRing, fonts, radius } from '../../tokens';

// ─── Design tokens ───────────────────────────────────────────────────────────

const tokens = {
  dark: {
    text: '#ffffff',
    secondaryBg: 'rgba(255,255,255,0.08)',
    secondaryHover: 'rgba(255,255,255,0.14)',
    ghostHover: 'rgba(255,255,255,0.08)',
    outlineHover: 'rgba(0,0,0,0.7)',
    border: 'rgba(255,255,255,0.3)',
    borderHover: 'rgba(255,255,255,0.5)',
    dangerGhostHover: 'rgba(239,56,56,0.12)',
    dangerOutlineHover: 'rgba(239,56,56,0.08)',
    activeBg: 'rgba(252,79,0,0.14)',
    activeColor: '#FF6D2A',
    link: '#FF6D2A',
  },
  light: {
    text: '#1a1a1a',
    secondaryBg: 'rgba(0,0,0,0.05)',
    secondaryHover: 'rgba(0,0,0,0.09)',
    ghostHover: 'rgba(0,0,0,0.06)',
    outlineHover: 'rgba(0,0,0,0.05)',
    border: 'rgba(0,0,0,0.2)',
    borderHover: 'rgba(0,0,0,0.5)',
    dangerGhostHover: 'rgba(239,56,56,0.08)',
    dangerOutlineHover: 'rgba(239,56,56,0.08)',
    activeBg: 'rgba(252,79,0,0.1)',
    activeColor: '#FC4F00',
    link: '#FC4F00',
  },
} as const;

const danger = '#EF3838';
const dangerHover = '#FF5252';

// ─── Size config ─────────────────────────────────────────────────────────────

const gapConfig = { xs: 6, sm: 6, md: 8, lg: 8 } as const;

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

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'danger'
  | 'danger-outline'
  | 'danger-ghost'
  | 'link';
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg';
export type ButtonIconPosition = 'left' | 'right';

/** Sdílené props pro režim `<button>` i `<a>`. */
interface ButtonBaseProps {
  /**
   * Vizuální varianta tlačítka.
   * - `primary`   - plná značková barva (#FC4F00)
   * - `secondary` - jemné tónované pozadí bez okraje (viditelné i na kartě)
   * - `outline`   - průhledné s okrajem
   * - `ghost`     - průhledné, pozadí až při hoveru (řádky tabulek, toolbary, ikonová tlačítka)
   * - `danger`    - plná červená (#EF3838)
   * - `danger-outline` - průhledné s červeným okrajem a červeným textem
   * - `danger-ghost`   - průhledné s červenou ikonou/textem, červený hover
   * - `link`      - bez pozadí a bočního paddingu, podtržení na hover
   * @default 'primary'
   */
  variant?: ButtonVariant;
  /**
   * Velikostní preset. Výška 28 / 32 / 36 / 40 px (xs / sm / md / lg).
   * @default 'md'
   */
  size?: ButtonSize;
  /**
   * Volitelná ikona - libovolný React uzel (SVG, komponenta...).
   * Při použití bez `children` se tlačítko vykreslí jako čtverec
   * (šířka = výška) a vyžaduje `aria-label`.
   */
  icon?: React.ReactNode;
  /**
   * Na které straně se ikona zobrazí vzhledem k textu.
   * @default 'left'
   */
  iconPosition?: ButtonIconPosition;
  /**
   * Při `true` je tlačítko neaktivní a zobrazí se spinner. Šířka tlačítka se
   * nemění. Ukazatel myši je blokován; `onClick` se nevyvolá.
   */
  loading?: boolean;
  /**
   * Pozice spinneru při loading.
   * - `'replace'` - spinner nahradí ikonu (bez ikony překryje obsah)
   * - `'after-text'` - spinner se zobrazí za textem; jeho místo je rezervované
   *   i mimo loading, aby se šířka nezměnila
   * @default 'replace'
   */
  loadingPosition?: 'replace' | 'after-text';
  /**
   * Roztáhne tlačítko na dostupnou šířku. Ve flex řádku vedle jiných prvků
   * vyplní zbytek (`flex: 1 1 auto`, `min-width: 0`), nepřeteče rodiče.
   */
  fullWidth?: boolean;
  /**
   * Sepnutý stav (toggle v toolbaru). Zvýrazní pozadí a nastaví `aria-pressed`.
   * Bez zadání se `aria-pressed` nevykresluje.
   */
  active?: boolean;
  /**
   * Obsah tooltipu. Tlačítko se automaticky obalí `Tooltip`em
   * (funguje i u zakázaného tlačítka).
   */
  tooltip?: React.ReactNode;
  /**
   * Další inline styly aplikované na kořenový element (`<button>` nebo `<a>`).
   * Sloučeny za všechny variantní / velikostní styly - pro jednorázové přepsání.
   */
  style?: React.CSSProperties;
  /**
   * Dodatečná CSS třída pro kořenový element.
   */
  className?: string;
}

/** Vykreslení jako nativní `<button>` (výchozí). Dědí všechny standardní atributy - včetně `onClick`, `type`, `form`, `name`, `value`, `aria-*` apod. */
export interface ButtonAsButtonProps
  extends ButtonBaseProps,
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps | 'children'> {
  /** Při vynechání se komponenta vykreslí jako `<button>`. */
  href?: undefined;
}

/** Vykreslení jako `<a>` odkaz, pokud je zadáno `href`. Vhodné pro navigační tlačítka. */
export interface ButtonAsAnchorProps
  extends ButtonBaseProps,
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonBaseProps | 'children'> {
  href: string;
}

/**
 * Obsah: buď `children` (text), nebo `aria-label` (tlačítko jen s ikonou).
 */
export type ButtonContentProps =
  | {
    /** Textový obsah tlačítka. */
    children: React.ReactNode;
  }
  | {
    children?: undefined;
    /** Povinný popis tlačítka bez textu (jen ikona). */
    'aria-label': string;
  };

export type ButtonProps = (ButtonAsButtonProps | ButtonAsAnchorProps) & ButtonContentProps;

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
      active,
      tooltip,
      children,
      style,
      className,
      ...rest
    },
    ref
  ) => {
    const [hovered, setHovered] = useState(false);
    const [focusVisible, setFocusVisible] = useState(false);
    const theme = useTheme();
    const t = tokens[theme];

    const { onMouseEnter, onMouseLeave, onFocus, onBlur, ...elementRest } =
      rest as React.HTMLAttributes<HTMLElement>;

    const isAnchor = typeof (rest as ButtonAsAnchorProps).href === 'string';
    const isDisabled =
      loading || (isAnchor ? false : !!(rest as ButtonAsButtonProps).disabled);

    const hasText = children !== undefined && children !== null && children !== '';
    const hasIcon = icon !== undefined && icon !== null;
    const isLink = variant === 'link';
    const isSquare = (hasIcon || loading) && !hasText && !isLink;
    const isAfterText = loadingPosition === 'after-text';

    const height = controlHeight[size];
    const fontSize = controlFontSize[size];
    const gap = gapConfig[size];
    const spinnerSize = controlIconSize[size];

    // ── Base styles ──────────────────────────────────────────────────────────
    const base: React.CSSProperties = {
      position: 'relative',
      display: fullWidth ? 'flex' : 'inline-flex',
      width: fullWidth ? '100%' : isSquare ? height : undefined,
      // fullWidth = "vyplň dostupný prostor", ne "100 % rodiče a nikdy se nezmenši"
      flex: fullWidth ? '1 1 auto' : undefined,
      minWidth: fullWidth ? 0 : undefined,
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: fullWidth ? undefined : 0,
      gap: hasText && (hasIcon || (loading && isAfterText)) ? gap : undefined,
      padding: isSquare || isLink ? 0 : `0 ${controlPaddingX[size]}px`,
      height,
      borderRadius: radius.button,
      cursor: isDisabled ? 'not-allowed' : 'pointer',
      opacity: isDisabled ? 0.5 : 1,
      outline: 'none',
      textDecoration: 'none',
      fontFamily: fonts.heading,
      fontStyle: 'normal',
      fontWeight: 400,
      fontSize,
      lineHeight: 1.2,
      whiteSpace: 'nowrap',
      transition: 'background-color 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease',
      userSelect: 'none',
      WebkitUserSelect: 'none',
      boxSizing: 'border-box',
      pointerEvents: isDisabled ? 'none' : undefined,
      boxShadow: focusVisible ? focusRing : undefined,
    };

    // ── Variant styles ────────────────────────────────────────────────────────
    const variantStyle = ((): React.CSSProperties => {
      const pressed = active === true;
      const lit = hovered || pressed;
      switch (variant) {
        case 'primary':
          return {
            backgroundColor: lit ? colors.primaryHover : colors.primary,
            color: '#ffffff',
            border: '1px solid transparent',
          };
        case 'secondary':
          return {
            backgroundColor: pressed ? t.activeBg : hovered ? t.secondaryHover : t.secondaryBg,
            color: pressed ? t.activeColor : t.text,
            border: '1px solid transparent',
          };
        case 'outline':
          return {
            backgroundColor: pressed ? t.activeBg : hovered ? t.outlineHover : 'transparent',
            color: pressed ? t.activeColor : t.text,
            border: `1px solid ${hovered ? t.borderHover : t.border}`,
          };
        case 'ghost':
          return {
            backgroundColor: pressed ? t.activeBg : hovered ? t.ghostHover : 'transparent',
            color: pressed ? t.activeColor : t.text,
            border: '1px solid transparent',
          };
        case 'danger':
          return {
            backgroundColor: lit ? dangerHover : danger,
            color: '#ffffff',
            border: '1px solid transparent',
          };
        case 'danger-outline':
          return {
            backgroundColor: lit ? t.dangerOutlineHover : 'transparent',
            color: danger,
            border: `1px solid ${lit ? danger : 'rgba(239,56,56,0.5)'}`,
          };
        case 'danger-ghost':
          return {
            backgroundColor: lit ? t.dangerGhostHover : 'transparent',
            color: danger,
            border: '1px solid transparent',
          };
        case 'link':
          return {
            backgroundColor: 'transparent',
            color: pressed ? t.activeColor : t.link,
            border: '1px solid transparent',
            textDecoration: hovered ? 'underline' : 'none',
          };
      }
    })();

    // ── Icon / spinner slot ───────────────────────────────────────────────────
    // Spinner je vždy překryv (position: absolute), takže se šířka nemění.
    const overlay: React.CSSProperties = {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    };
    const spinnerEl = <Spinner size={spinnerSize} />;
    const replaceSpinner = loading && !isAfterText;
    const iconSlot = (
      <span style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <span style={{ display: 'flex', visibility: replaceSpinner ? 'hidden' : undefined }}>{icon}</span>
        {replaceSpinner && <span style={overlay}>{spinnerEl}</span>}
      </span>
    );
    const afterTextSlot = isAfterText ? (
      <span
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          width: spinnerSize,
          height: spinnerSize,
          visibility: loading ? undefined : 'hidden',
        }}
      >
        {spinnerEl}
      </span>
    ) : null;

    // ── Content layout ────────────────────────────────────────────────────────
    // Text span je inline-flex: ikona vložená jako potomek (<Button><Icon/> Text</Button>)
    // zůstane v řádku i s CSS resetem `svg { display: block }`.
    const textEl = hasText && (
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap,
          minWidth: 0,
          visibility: replaceSpinner && !hasIcon ? 'hidden' : undefined,
        }}
      >
        {children}
      </span>
    );
    const showIconSlot = hasIcon;
    const content =
      iconPosition === 'right' ? (
        <>
          {textEl}
          {afterTextSlot}
          {showIconSlot && iconSlot}
        </>
      ) : (
        <>
          {showIconSlot && iconSlot}
          {textEl}
          {afterTextSlot}
        </>
      );

    const sharedProps = {
      style: { ...base, ...variantStyle, ...style },
      className,
      'aria-pressed': active === undefined ? undefined : active,
      onMouseEnter: (e: React.MouseEvent<HTMLElement>) => {
        setHovered(true);
        onMouseEnter?.(e);
      },
      onMouseLeave: (e: React.MouseEvent<HTMLElement>) => {
        setHovered(false);
        onMouseLeave?.(e);
      },
      onFocus: (e: React.FocusEvent<HTMLElement>) => {
        setFocusVisible(e.currentTarget.matches(':focus-visible'));
        onFocus?.(e);
      },
      onBlur: (e: React.FocusEvent<HTMLElement>) => {
        setFocusVisible(false);
        onBlur?.(e);
      },
    };

    // Bez-text + bez-ikona + loading: spinner překryje celé tlačítko.
    const rootSpinner = replaceSpinner && !hasIcon ? <span style={overlay}>{spinnerEl}</span> : null;

    let el: React.ReactElement;
    if (isAnchor) {
      const { href, target, rel, ...anchorRest } = elementRest as ButtonAsAnchorProps;
      el = (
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
          {rootSpinner}
        </a>
      );
    } else {
      const { disabled, type = 'button', ...buttonRest } = elementRest as ButtonAsButtonProps;
      el = (
        <button
          ref={ref as React.Ref<HTMLButtonElement>}
          type={type}
          disabled={isDisabled}
          aria-busy={loading || undefined}
          {...(buttonRest as React.ButtonHTMLAttributes<HTMLButtonElement>)}
          {...sharedProps}
        >
          {content}
          {rootSpinner}
        </button>
      );
    }

    return tooltip ? <Tooltip content={tooltip}>{el}</Tooltip> : el;
  }
);

Button.displayName = 'Button';
