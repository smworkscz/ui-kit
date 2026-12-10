import React, { useState } from 'react';

// ─── Types ───────────────────────────────────────────────────────────────────

export type AvatarSize = '2xs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number;

export interface AvatarProps {
  /**
   * Iniciály zobrazené uvnitř avataru (např. `"DC"`, `"JN"`).
   * Automaticky převedeny na velká písmena.
   * Použijí se i jako fallback, když `src` chybí nebo se obrázek nenačte.
   */
  initials: string;
  /**
   * URL obrázku. Pokud je zadán a načte se, vykreslí se místo iniciál.
   * Při chybě načtení (`onError`) avatar automaticky spadne zpět na iniciály.
   */
  src?: string;
  /**
   * Velikost avataru.
   * - `'2xs'` — 16 px
   * - `'xs'` — 20 px
   * - `'sm'` — 32 px
   * - `'md'` — 40 px  *(výchozí)*
   * - `'lg'` — 64 px
   * - `'xl'` — 96 px
   * - `number` — přesná hodnota v pixelech
   * @default 'md'
   */
  size?: AvatarSize;
  /**
   * Zaoblení rohů kontejneru avataru.
   * @default '8px'
   */
  borderRadius?: React.CSSProperties['borderRadius'];
  /**
   * Přístupný popisek čtený čtečkami obrazovky.
   * Pokud není zadán, použije se `"Avatar {initials}"`.
   */
  'aria-label'?: string;
  /** Další inline styly pro kořenový element. */
  style?: React.CSSProperties;
  /** Dodatečná CSS třída pro kořenový element. */
  className?: string;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

const resolveSize = (size: AvatarSize): number => {
  if (typeof size === 'number') return size;
  return { '2xs': 16, xs: 20, sm: 32, md: 40, lg: 64, xl: 96 }[size];
};

// ─── Component ───────────────────────────────────────────────────────────────

/**
 * Kruhový / čtvercový avatar. Zobrazuje obrázek (`src`), nebo iniciály uživatele
 * na oranžovém gradientním pozadí. Při selhání načtení obrázku automaticky
 * spadne zpět na iniciály.
 *
 * Předává `ref` na kořenový element, takže ho lze přímo použít jako trigger
 * pro `Tooltip` / `Popover` bez obalování do `<span>`.
 *
 * @example
 * ```tsx
 * <Avatar initials="DC" />
 * <Avatar initials="JN" size="lg" src="/uploads/jana.jpg" />
 * <Avatar initials="AB" size={56} borderRadius="50%" />
 * ```
 */
export const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  (
    {
      initials,
      src,
      size = 'md',
      borderRadius = '8px',
      style,
      className,
      'aria-label': ariaLabel,
    },
    ref
  ) => {
    const px = resolveSize(size);
    // Track the specific URL that failed, so a new `src` is retried immediately
    // (no effect, no stale flag) and never shows initials for a frame.
    const [failedSrc, setFailedSrc] = useState<string | undefined>(undefined);

    const showImage = Boolean(src) && src !== failedSrc;

    const containerStyle: React.CSSProperties = {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: px,
      height: px,
      borderRadius,
      backgroundImage: 'linear-gradient(128deg, #EC6608 0%, #F6540E 100%)',
      flexShrink: 0,
      overflow: 'hidden',
      userSelect: 'none',
      WebkitUserSelect: 'none',
      ...style,
    };

    const textStyle: React.CSSProperties = {
      fontFamily: "var(--sm-ui-font-display, 'Zalando Sans Expanded', sans-serif)",
      fontWeight: 700,
      fontStyle: 'normal',
      // Scale font roughly to 34 % of the container size
      fontSize: Math.round(px * 0.34),
      color: '#ffffff',
      textTransform: 'uppercase',
      textAlign: 'center',
      lineHeight: 'normal',
      whiteSpace: 'nowrap',
    };

    return (
      <div
        ref={ref}
        style={containerStyle}
        className={className}
        role="img"
        aria-label={ariaLabel ?? `Avatar ${initials.toUpperCase()}`}
      >
        {showImage ? (
          <img
            key={src}
            src={src}
            alt=""
            onError={() => setFailedSrc(src)}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        ) : (
          <span style={textStyle}>{initials.toUpperCase()}</span>
        )}
      </div>
    );
  }
);

Avatar.displayName = 'Avatar';
