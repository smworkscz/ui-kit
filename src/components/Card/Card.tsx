import React from 'react';
import { useTheme } from '../../hooks/useTheme';

// ─── Design tokens ───────────────────────────────────────────────────────────

const tokens = {
  dark: {
    background: 'rgba(3,3,3,0.75)',
    border: 'rgba(255,255,255,0.12)',
    borderHover: 'rgba(255,255,255,0.25)',
    text: '#ffffff',
    textSecondary: '#ACACAC',
    divider: 'rgba(255,255,255,0.08)',
  },
  light: {
    background: 'rgba(255,255,255,0.85)',
    border: 'rgba(0,0,0,0.1)',
    borderHover: 'rgba(0,0,0,0.2)',
    text: '#1a1a1a',
    textSecondary: '#888888',
    divider: 'rgba(0,0,0,0.06)',
  },
} as const;

// ─── Padding config ──────────────────────────────────────────────────────────

const paddingMap = {
  none: '0',
  sm: '12px',
  md: '20px',
  lg: '28px',
} as const;

// ─── Types ───────────────────────────────────────────────────────────────────

export interface CardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title' | 'style' | 'className'> {
  /** Titulek karty. */
  title?: React.ReactNode;
  /** Podtitulek karty. */
  subtitle?: React.ReactNode;
  /**
   * Akce vpravo v záhlaví vedle titulku (odkaz, tlačítko, badge).
   * Zachová typografii titulku a odsazení záhlaví.
   */
  headerActions?: React.ReactNode;
  /**
   * Vlastní obsah celého záhlaví — nahrazuje `title`, `subtitle` i `headerActions`
   * a vykreslí se bez odsazení (odsazení dodává konzument).
   * Pro titulek + akci použijte raději `headerActions`.
   */
  header?: React.ReactNode;
  /** Obsah patičky karty. */
  footer?: React.ReactNode;
  /** Obsah karty. */
  children?: React.ReactNode;
  /** Při `true` se karta jemně zvedne při najetí myší. @default false */
  hoverable?: boolean;
  /** Zobrazí rámeček kolem karty. @default true */
  bordered?: boolean;
  /**
   * Velikost vnitřního odsazení **těla a patičky**. Záhlaví (`title`) má vlastní
   * odsazení: při `'none'` zůstává `md` (20px), aby se titulek nepřilepil k okraji.
   * @default 'md'
   */
  padding?: 'none' | 'sm' | 'md' | 'lg';
  /** Dodatečná CSS třída. */
  className?: string;
  /** Další inline styly. */
  style?: React.CSSProperties;
}

// ─── Card ────────────────────────────────────────────────────────────────────

/**
 * Karta dle SM-UI design systému.
 *
 * Podporuje titulek, záhlaví, patičku, hoverable efekt
 * a tmavý / světlý režim přes `useTheme`.
 *
 * @example
 * ```tsx
 * <Card title="Statistiky" subtitle="Přehled za poslední měsíc">
 *   <p>Obsah karty…</p>
 * </Card>
 *
 * // Titulek + akce vpravo, tabulka bez odsazení
 * <Card title="Poslední změny" headerActions={<Link href="/log">Vše</Link>} padding="none">
 *   <Table bordered={false} … />
 * </Card>
 * ```
 */
export const Card: React.FC<CardProps> = ({
  title,
  subtitle,
  headerActions,
  header,
  footer,
  children,
  hoverable = false,
  bordered = true,
  padding = 'md',
  className,
  style,
  onMouseEnter,
  onMouseLeave,
  ...rest
}) => {
  const theme = useTheme();
  const t = tokens[theme];
  const pad = paddingMap[padding];
  // Záhlaví má vlastní odsazení nezávislé na těle (padding="none" = tabulka bez odsazení, titulek s ním)
  const headerPad = padding === 'none' ? paddingMap.md : pad;
  const flushBody = padding === 'none' && Boolean(children);

  const cardStyle: React.CSSProperties = {
    backgroundColor: t.background,
    border: bordered ? `1px solid ${t.border}` : 'none',
    borderRadius: '12px',
    overflow: 'hidden',
    transition: 'border-color 0.15s ease, box-shadow 0.2s ease, transform 0.2s ease',
    cursor: hoverable ? 'pointer' : undefined,
    ...style,
  };

  const headerContent = header ?? (
    (title || subtitle || headerActions) ? (
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px',
          padding: headerPad,
          paddingBottom: flushBody ? headerPad : (children || footer) ? '0' : headerPad,
          borderBottom: flushBody ? `1px solid ${t.divider}` : undefined,
        }}
      >
        <div style={{ minWidth: 0, flex: '1 1 auto' }}>
          {title && (
            <div
              style={{
                fontFamily: "var(--sm-ui-font-display, 'Zalando Sans Expanded', sans-serif)",
                fontWeight: 500,
                fontSize: '16px',
                lineHeight: 'normal',
                color: t.text,
              }}
            >
              {title}
            </div>
          )}
          {subtitle && (
            <div
              style={{
                fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
                fontSize: '13px',
                lineHeight: 'normal',
                color: t.textSecondary,
                marginTop: '4px',
              }}
            >
              {subtitle}
            </div>
          )}
        </div>
        {headerActions && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', maxWidth: '100%' }}>
            {headerActions}
          </div>
        )}
      </div>
    ) : null
  );

  return (
    <div
      className={className}
      style={cardStyle}
      {...rest}
      onMouseEnter={(e) => {
        if (hoverable) {
          e.currentTarget.style.borderColor = t.borderHover;
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow =
            theme === 'dark'
              ? '0 8px 24px rgba(0,0,0,0.4)'
              : '0 8px 24px rgba(0,0,0,0.08)';
        }
        onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        if (hoverable) {
          e.currentTarget.style.borderColor = bordered ? t.border : 'transparent';
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = 'none';
        }
        onMouseLeave?.(e);
      }}
    >
      {headerContent}

      {children && (
        <div style={{ padding: pad }}>
          {children}
        </div>
      )}

      {footer && (
        <>
          <div style={{ borderTop: `1px solid ${t.divider}` }} />
          <div style={{ padding: pad }}>
            {footer}
          </div>
        </>
      )}
    </div>
  );
};

Card.displayName = 'Card';
