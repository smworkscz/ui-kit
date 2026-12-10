import React from 'react';
import { Funnel as FunnelIcon, PencilSimple as PencilSimpleIcon, Trash as TrashIcon } from '@phosphor-icons/react';
import { useTheme } from '../../hooks/useTheme';

// ─── Design tokens ───────────────────────────────────────────────────────────

const tokens = {
  dark: {
    tagBg: '#1e1e1e',
    tagBorder: 'rgba(255,255,255,0.3)',
    tagText: '#ffffff',
    itemBg: 'rgba(3,3,3,0.6)',
    itemBorder: 'rgba(255,255,255,0.3)',
    itemText: '#ffffff',
    actionColor: 'rgba(255,255,255,0.5)',
  },
  light: {
    tagBg: '#f0f0f0',
    tagBorder: 'rgba(0,0,0,0.15)',
    tagText: '#1a1a1a',
    itemBg: 'rgba(255,255,255,0.85)',
    itemBorder: 'rgba(0,0,0,0.15)',
    itemText: '#1a1a1a',
    actionColor: 'rgba(0,0,0,0.4)',
  },
} as const;

// ─── Types ───────────────────────────────────────────────────────────────────

export interface TagProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'style' | 'className'> {
  /**
   * Textový popisek zobrazený uvnitř tagu.
   */
  label: string;
  /**
   * Callback volaný při kliknutí na tlačítko odebrání (✕).
   * Pokud není zadán, tlačítko se nezobrazí.
   */
  onRemove?: () => void;
  /** Další inline styly pro kořenový element. */
  style?: React.CSSProperties;
  /** Dodatečná CSS třída pro kořenový element. */
  className?: string;
}

export type BadgeVariant =
  /** @deprecated Alias pro `'brand'` (oranžová), ne neutrální. Pro šedou použijte `'neutral'`. */
  | 'default'
  | 'brand' | 'neutral' | 'success' | 'info' | 'warning' | 'danger';
export type BadgeSize = 'sm' | 'md';

/** Barva s protějškem pro tmavý režim. */
export interface ThemedColor {
  light: string;
  dark: string;
}

export interface BadgeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'color' | 'style' | 'className'> {
  /**
   * Text zobrazený uvnitř badge.
   * Ve výchozím stavu převeden na velká písmena dle SM-UI design systému (viz `uppercase`).
   */
  label: string;
  /**
   * Sémantická barevná varianta.
   * - `'brand'` — oranžová (brand); pro zvýraznění, ne pro stav
   * - `'default'` — **zastaralé** (`@deprecated`): alias pro `'brand'`, nikoli neutrální; pro šedou použijte `'neutral'`. Zůstává výchozí kvůli kompatibilitě.
   * - `'neutral'` — tlumená šedá pro tiché stavy („interní", „archiv", „brzy")
   * - `'success'` — zelená (#00A205)
   * - `'info'` — modrá
   * - `'warning'` — žlutá / amber
   * - `'danger'` — červená (#EF3838)
   * @default 'default'
   */
  variant?: BadgeVariant;
  /**
   * Vlastní barva pozadí — přepíše `variant`. Řetězec (i CSS proměnná)
   * nebo dvojice `{ light, dark }` pro oba motivy.
   */
  color?: string | ThemedColor;
  /** Vlastní barva textu (řetězec nebo `{ light, dark }`). Výchozí podle varianty. */
  textColor?: string | ThemedColor;
  /** Ikona vlevo před textem (Phosphor, 10–12px). */
  icon?: React.ReactNode;
  /** Barevná tečka před textem (barva textu badge). @default false */
  dot?: boolean;
  /**
   * Velikost.
   * - `'md'` — výchozí (10px písmo, padding 2px 16px)
   * - `'sm'` — kompaktní do hustých tabulek (9px písmo, padding 1px 8px)
   * @default 'md'
   */
  size?: BadgeSize;
  /** Převádět text na verzálky. @default true */
  uppercase?: boolean;
  /** Další inline styly pro kořenový element. */
  style?: React.CSSProperties;
  /** Dodatečná CSS třída pro kořenový element. */
  className?: string;
}

export interface TagItemProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'style' | 'className'> {
  /**
   * Hlavní popisek / název zobrazený v řádku seznamu.
   */
  label: string;
  /**
   * Callback volaný při kliknutí na tlačítko **filtrování**.
   * Pokud není zadán, tlačítko se nezobrazí.
   */
  onFilter?: () => void;
  /**
   * Callback volaný při kliknutí na tlačítko **úpravy** (tužka).
   * Pokud není zadán, tlačítko se nezobrazí.
   */
  onEdit?: () => void;
  /**
   * Callback volaný při kliknutí na tlačítko **smazání** (koš).
   * Pokud není zadán, tlačítko se nezobrazí.
   */
  onDelete?: () => void;
  /**
   * Zda zobrazit sloupec s akcemi.
   * Nastavte na `false` pro řádek pouze ke čtení.
   * @default true
   */
  showActions?: boolean;
  /** Další inline styly pro kořenový element. */
  style?: React.CSSProperties;
  /** Dodatečná CSS třída pro kořenový element. */
  className?: string;
}

// ─── Internal icon button ─────────────────────────────────────────────────────

interface ActionBtnProps {
  onClick?: () => void;
  title: string;
  color: string;
  children: React.ReactNode;
}

const ActionBtn: React.FC<ActionBtnProps> = ({ onClick, title, color, children }) => (
  <button
    type="button"
    onClick={onClick}
    title={title}
    aria-label={title}
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      padding: 0,
      color,
      width: 16,
      height: 16,
      flexShrink: 0,
      transition: 'opacity 0.15s ease',
    }}
  >
    {children}
  </button>
);

// ─── Tag ─────────────────────────────────────────────────────────────────────

/**
 * Malý odebíratelný štítek pro kategorizaci nebo označení položek.
 * Tlačítko odebrání (✕) se zobrazí pouze pokud je zadáno `onRemove`.
 *
 * @example
 * ```tsx
 * <Tag label="React" />
 * <Tag label="TypeScript" onRemove={() => removeTag('ts')} />
 * ```
 */
export const Tag: React.FC<TagProps> = ({ label, onRemove, style, className, ...rest }) => {
  const t = tokens[useTheme()];

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        padding: '4px 8px',
        backgroundColor: t.tagBg,
        border: `1px solid ${t.tagBorder}`,
        borderRadius: '4px',
        ...style,
      }}
      className={className}
      {...rest}
    >
      <span style={{
        fontFamily: "var(--sm-ui-font-display, 'Zalando Sans Expanded', sans-serif)",
        fontWeight: 400,
        fontSize: '10px',
        color: t.tagText,
        whiteSpace: 'nowrap',
        lineHeight: 'normal',
      }}>
        {label}
      </span>
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Odebrat ${label}`}
          style={{
            display: 'flex',
            alignItems: 'center',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: 0,
            color: t.tagText,
            opacity: 0.6,
            fontSize: '8px',
            lineHeight: 1,
          }}
        >
          ✕
        </button>
      )}
    </div>
  );
};

// ─── Badge ────────────────────────────────────────────────────────────────────

// Solid semantic pills, aligned with the kit palette (StatusBadge / design tokens).
// `default` is unchanged from previous versions for backward compatibility.
const BADGE_VARIANTS: Record<Exclude<BadgeVariant, 'neutral'>, { bg: string; color: string }> = {
  default: { bg: 'rgba(246,84,14,0.8)', color: '#ffffff' },
  brand: { bg: 'rgba(246,84,14,0.8)', color: '#ffffff' },
  success: { bg: '#00A205', color: '#ffffff' },
  info: { bg: '#2D7FF9', color: '#ffffff' },
  warning: { bg: '#F5A623', color: '#1a1a1a' },
  danger: { bg: '#EF3838', color: '#ffffff' },
};

const NEUTRAL_VARIANT = {
  dark: { bg: 'rgba(255,255,255,0.12)', color: '#eaeaea' },
  light: { bg: 'rgba(0,0,0,0.08)', color: '#333333' },
} as const;

const BADGE_SIZES: Record<BadgeSize, { padding: string; fontSize: string; gap: string; dot: number }> = {
  md: { padding: '2px 16px', fontSize: '10px', gap: '6px', dot: 6 },
  sm: { padding: '1px 8px', fontSize: '9px', gap: '4px', dot: 5 },
};

const resolveThemed = (c: string | ThemedColor | undefined, theme: 'dark' | 'light'): string | undefined =>
  typeof c === 'object' && c !== null ? c[theme] : c;

/**
 * Malý stavový badge vykreslený jako barevná pilulka.
 * Text je ve výchozím stavu převeden na velká písmena.
 *
 * Bez `variant` je oranžový (brand, alias `default`). Pro tiché stavy použijte
 * `variant="neutral"`; sémantické varianty nesou stavovou barvu. Stav nikdy
 * nekódujte jen barvou — přidejte `icon` nebo `dot`.
 *
 * @example
 * ```tsx
 * <Badge label="Novinka" />
 * <Badge label="Interní" variant="neutral" />
 * <Badge label="Schváleno" variant="success" icon={<CheckIcon size={10} />} />
 * <Badge label="Zamítnuto" variant="danger" size="sm" />
 * <Badge label="Vlastní" color={{ light: '#DDF3E1', dark: '#1E7A2A66' }} textColor={{ light: '#1a1a1a', dark: '#ffffff' }} uppercase={false} />
 * ```
 */
export const Badge: React.FC<BadgeProps> = ({
  label,
  variant = 'default',
  color,
  textColor,
  icon,
  dot = false,
  size = 'md',
  uppercase = true,
  style,
  className,
  ...rest
}) => {
  const theme = useTheme();
  const v = variant === 'neutral' ? NEUTRAL_VARIANT[theme] : BADGE_VARIANTS[variant];
  const sz = BADGE_SIZES[size];
  const resolvedText = resolveThemed(textColor, theme) ?? v.color;
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: sz.gap,
        padding: sz.padding,
        backgroundColor: resolveThemed(color, theme) ?? v.bg,
        borderRadius: '12px',
        fontFamily: "var(--sm-ui-font-display, 'Zalando Sans Expanded', sans-serif)",
        fontWeight: 400,
        fontSize: sz.fontSize,
        color: resolvedText,
        textTransform: uppercase ? 'uppercase' : 'none',
        whiteSpace: 'nowrap',
        lineHeight: 'normal',
        ...style,
      }}
      className={className}
      {...rest}
    >
      {dot && (
        <span
          aria-hidden="true"
          style={{ width: sz.dot, height: sz.dot, borderRadius: '50%', backgroundColor: 'currentColor', flexShrink: 0 }}
        />
      )}
      {icon && <span style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>{icon}</span>}
      {label}
    </div>
  );
};

Badge.displayName = 'Badge';

// ─── TagItem ──────────────────────────────────────────────────────────────────

/**
 * Řádek seznamu zobrazující pojmenovaný tag s volitelnými akčními tlačítky
 * (filtrování, úprava, smazání).
 *
 * Tlačítka se jednotlivě skryjí, pokud nejsou zadány příslušné callbacky.
 * Nastavte `showActions={false}` pro skrytí celého sloupce akcí.
 *
 * @example
 * ```tsx
 * <TagItem label="Domovská stránka" onEdit={editTag} onDelete={deleteTag} />
 * <TagItem label="Blog" showActions={false} />
 * ```
 */
export const TagItem: React.FC<TagItemProps> = ({
  label,
  onFilter,
  onEdit,
  onDelete,
  showActions = true,
  style,
  className,
  ...rest
}) => {
  const t = tokens[useTheme()];
  const hasAnyAction = onFilter || onEdit || onDelete;

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px',
        backgroundColor: t.itemBg,
        border: `1px solid ${t.itemBorder}`,
        borderRadius: '8px',
        ...style,
      }}
      className={className}
      {...rest}
    >
      <span style={{
        fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
        fontWeight: 400,
        fontSize: '16px',
        color: t.itemText,
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
        flex: 1,
        minWidth: 0,
        lineHeight: 'normal',
      }}>
        {label}
      </span>

      {showActions && hasAnyAction && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginLeft: '12px', flexShrink: 0 }}>
          {onFilter && (
            <ActionBtn onClick={onFilter} title="Filtrovat" color={t.actionColor}>
              <FunnelIcon size={14} color="currentColor" />
            </ActionBtn>
          )}
          {onEdit && (
            <ActionBtn onClick={onEdit} title="Upravit" color={t.actionColor}>
              <PencilSimpleIcon size={14} color="currentColor" />
            </ActionBtn>
          )}
          {onDelete && (
            <ActionBtn onClick={onDelete} title="Smazat" color={t.actionColor}>
              <TrashIcon size={14} color="currentColor" />
            </ActionBtn>
          )}
        </div>
      )}
    </div>
  );
};
