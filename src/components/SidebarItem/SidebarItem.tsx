import React, { useState, useRef, useEffect, useCallback } from 'react';
import { CaretDownIcon } from '@phosphor-icons/react';
import { useTheme } from '../../hooks/useTheme';
import { Tooltip } from '../Tooltip/Tooltip';
import { Popover } from '../Popover/Popover';

// ─── Design tokens ──────────────────────────────────────────────────────────

const tokens = {
  dark: {
    text: 'rgba(255,255,255,0.7)',
    textHover: '#ffffff',
    textActive: '#ffffff',
    textDisabled: 'rgba(255,255,255,0.3)',
    icon: 'rgba(255,255,255,0.4)',
    iconHover: 'rgba(255,255,255,0.8)',
    iconActive: '#FC4F00',
    iconDisabled: 'rgba(255,255,255,0.18)',
    hoverBg: 'rgba(255,255,255,0.06)',
    activeBg: 'rgba(252,79,0,0.1)',
    chevron: 'rgba(255,255,255,0.3)',
    chevronHover: 'rgba(255,255,255,0.7)',
    flyoutTitle: 'rgba(255,255,255,0.45)',
  },
  light: {
    text: 'rgba(0,0,0,0.6)',
    textHover: '#1a1a1a',
    textActive: '#1a1a1a',
    textDisabled: 'rgba(0,0,0,0.28)',
    icon: 'rgba(0,0,0,0.35)',
    iconHover: 'rgba(0,0,0,0.7)',
    iconActive: '#FC4F00',
    iconDisabled: 'rgba(0,0,0,0.16)',
    hoverBg: 'rgba(0,0,0,0.04)',
    activeBg: 'rgba(252,79,0,0.07)',
    chevron: 'rgba(0,0,0,0.25)',
    chevronHover: 'rgba(0,0,0,0.6)',
    flyoutTitle: 'rgba(0,0,0,0.4)',
  },
} as const;

const sizeConfig = {
  sm: { fontSize: 13, padding: '8px 10px', iconGap: 10, collapsedHeight: 40 },
  md: { fontSize: 14, padding: '10px 12px', iconGap: 12, collapsedHeight: 44 },
} as const;

// ─── Types ──────────────────────────────────────────────────────────────────

export interface SidebarItemProps
  extends Omit<React.HTMLAttributes<HTMLElement>, 'onClick' | 'style' | 'className' | 'children'> {
  /** Textový popisek položky. */
  label: string;
  /** Volitelná ikona zobrazená před textem. */
  icon?: React.ReactNode;
  /** Zda je položka aktivní (vybraná). @default false */
  active?: boolean;
  /** Zda je skupina výchozně rozbalená. @default false */
  defaultExpanded?: boolean;
  /** Řízené rozbalení. Pokud zadáno, přepíše defaultExpanded. */
  expanded?: boolean;
  /** Callback při změně rozbalení. */
  onExpandedChange?: (expanded: boolean) => void;
  /** Callback při kliknutí na položku (ne na chevron). */
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  /**
   * URL — položka se vykreslí jako `<a href>` (middle-click, kopírování adresy).
   * S klientským routerem předejte i `as` (např. Inertia `Link`).
   */
  href?: string;
  /** Cíl odkazu (např. `'_blank'`). Předá se jen u položky s `href`. */
  target?: React.HTMLAttributeAnchorTarget;
  /** Atribut `rel` odkazu. Předá se jen u položky s `href`; pro `target="_blank"` se bez zadání doplní `noopener noreferrer`. */
  rel?: string;
  /** Slot vpravo za popiskem (počet, štítek, stav). Ve sbaleném sidebaru se nezobrazuje. */
  suffix?: React.ReactNode;
  /** Komponenta pro vykreslení položky s `href` (Inertia / react-router `Link`). @default 'a' */
  as?: React.ElementType;
  /** Potomci — vnořené SidebarItem komponenty. Přítomnost aktivuje rozbalovací režim. */
  children?: React.ReactNode;
  /** Zda je sidebar sbalený (jen ikona). @default false */
  collapsed?: boolean;
  /**
   * Ve sbaleném režimu zobrazit tooltip s popiskem vpravo od ikony.
   * @default true
   */
  collapsedTooltip?: boolean;
  /** Zakáže interakci. @default false */
  disabled?: boolean;
  /**
   * Velikost položky.
   * - `'sm'` — 13px písmo, výchozí
   * - `'md'` — 14px písmo, větší odsazení
   * @default 'sm'
   */
  size?: 'sm' | 'md';
  /** Další inline styly. */
  style?: React.CSSProperties;
  /** Dodatečná CSS třída. */
  className?: string;
}

// ─── SidebarItem ────────────────────────────────────────────────────────────

/**
 * Položka navigace pro AppSidebar.
 *
 * Podporuje ikonu, aktivní stav, hover efekt a vnořené položky
 * s animovaným rozbalováním/sbalováním. Ve sbaleném sidebaru má položka
 * přístupný název, tooltip a skupina se otevírá jako flyout vpravo.
 *
 * @example
 * ```tsx
 * <SidebarItem label="Dashboard" icon={<HouseIcon size={18} />} active onClick={...} />
 * <SidebarItem label="Projekty" icon={<FolderIcon size={18} />} href="/projekty" as={Link} />
 *
 * <SidebarItem label="Settings" icon={<GearIcon size={18} />} defaultExpanded>
 *   <SidebarItem label="General" onClick={...} />
 *   <SidebarItem label="Security" onClick={...} />
 *   <SidebarItem label="Billing" onClick={...} />
 * </SidebarItem>
 * ```
 */
export const SidebarItem = React.forwardRef<HTMLElement, SidebarItemProps>(({
  label,
  icon,
  active = false,
  defaultExpanded = false,
  expanded: controlledExpanded,
  onExpandedChange,
  onClick,
  href,
  target,
  rel,
  suffix,
  as,
  children,
  collapsed = false,
  collapsedTooltip = true,
  disabled = false,
  size = 'sm',
  style,
  className,
  ...rest
}, ref) => {
  const theme = useTheme();
  const t = tokens[theme];
  const sc = sizeConfig[size];

  const hasChildren = React.Children.count(children) > 0;
  const isControlled = controlledExpanded !== undefined;

  const [internalExpanded, setInternalExpanded] = useState(defaultExpanded);
  const isExpanded = isControlled ? controlledExpanded : internalExpanded;

  const [hovered, setHovered] = useState(false);
  const [flyoutOpen, setFlyoutOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const [contentHeight, setContentHeight] = useState(0);

  // ── Measure children height ──────────────────────────────────────────

  useEffect(() => {
    if (contentRef.current) {
      setContentHeight(contentRef.current.scrollHeight);
    }
  }, [children, isExpanded]);

  // ── Toggle expand ────────────────────────────────────────────────────

  const toggleExpand = useCallback(() => {
    if (isControlled) {
      onExpandedChange?.(!controlledExpanded);
    } else {
      setInternalExpanded((prev) => {
        const next = !prev;
        onExpandedChange?.(next);
        return next;
      });
    }
  }, [isControlled, controlledExpanded, onExpandedChange]);

  // ── Handle click ─────────────────────────────────────────────────────

  const handleClick = useCallback((e: React.MouseEvent<HTMLElement>) => {
    if (disabled) {
      e.preventDefault();
      return;
    }

    if (hasChildren && !collapsed) {
      toggleExpand();
    }

    onClick?.(e);
  }, [disabled, hasChildren, collapsed, toggleExpand, onClick]);

  // ── Colors ───────────────────────────────────────────────────────────

  const textColor = disabled
    ? t.textDisabled
    : active
      ? t.textActive
      : hovered
        ? t.textHover
        : t.text;

  const iconColor = disabled
    ? t.iconDisabled
    : active
      ? t.iconActive
      : hovered
        ? t.iconHover
        : t.icon;

  const bgColor = active
    ? t.activeBg
    : hovered && !disabled
      ? t.hoverBg
      : 'transparent';

  // Element: <a> / vlastní Link pro href, jinak <button>
  const isLink = Boolean(href) && !disabled;
  const Tag: React.ElementType = isLink ? (as ?? 'a') : 'button';
  const tagProps = isLink
    ? { href, target, rel: rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined) }
    : { type: 'button' as const, disabled };

  // ── Collapsed mode — icon only ───────────────────────────────────────

  if (collapsed) {
    const iconButton = (
      <Tag
        {...tagProps}
        ref={ref as any}
        onClick={handleClick}
        aria-label={label}
        aria-current={active ? 'page' : undefined}
        aria-haspopup={hasChildren ? 'dialog' : undefined}
        aria-expanded={hasChildren ? flyoutOpen : undefined}
        className={className}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
          height: sc.collapsedHeight,
          border: '0 none',
          borderStyle: 'none',
          outline: 'none',
          borderRadius: 8,
          backgroundColor: bgColor,
          color: iconColor,
          cursor: disabled ? 'not-allowed' : 'pointer',
          transition: 'background-color 0.12s ease, color 0.12s ease',
          flexShrink: 0,
          textDecoration: 'none',
          boxSizing: 'border-box',
          padding: 0,
          ...style,
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        {...rest}
      >
        {icon || <span style={{ fontSize: 13, fontWeight: 600, color: textColor }}>{label[0]}</span>}
      </Tag>
    );

    // Tooltip obaluje trigger vždy (jinak by se při otevření flyoutu trigger přemountoval a fokus spadl na body)
    const withTooltip = (
      <Tooltip content={collapsedTooltip && !flyoutOpen ? label : undefined} position="right">{iconButton}</Tooltip>
    );

    if (!hasChildren || disabled) return withTooltip;

    // Skupina: klik otevře flyout s podpoložkami vpravo
    return (
      <Popover
        open={flyoutOpen}
        onOpenChange={setFlyoutOpen}
        position="right"
        align="start"
        offset={12}
        disablePadding
        content={(close) => (
          <div role="dialog" aria-label={label} style={{ minWidth: 200, padding: 6 }}>
            <div
              style={{
                padding: '8px 10px 6px',
                fontFamily: "var(--sm-ui-font-display, 'Zalando Sans Expanded', sans-serif)",
                fontSize: 10,
                fontWeight: 500,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                color: t.flyoutTitle,
                userSelect: 'none',
              }}
            >
              {label}
            </div>
            <div
              style={{ display: 'flex', flexDirection: 'column', gap: 2 }}
              onClick={(e) => {
                // Zavřít po výběru položky (ne po rozbalení vnořené skupiny)
                const target = e.target as HTMLElement;
                const item = target.closest('[aria-expanded]');
                if (!item) close();
              }}
            >
              {React.Children.map(children, (child) =>
                React.isValidElement(child)
                  ? React.cloneElement(child as React.ReactElement<SidebarItemProps>, { collapsed: false, size })
                  : child,
              )}
            </div>
          </div>
        )}
      >
        {withTooltip}
      </Popover>
    );
  }

  // ── Full mode ────────────────────────────────────────────────────────

  return (
    <div className={className} style={style} ref={ref as React.Ref<HTMLDivElement>}>
      <Tag
        {...tagProps}
        onClick={handleClick}
        aria-current={active ? 'page' : undefined}
        aria-expanded={hasChildren ? isExpanded : undefined}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: sc.iconGap,
          width: '100%',
          padding: sc.padding,
          border: '0 none',
          borderStyle: 'none',
          outline: 'none',
          borderRadius: 8,
          backgroundColor: bgColor,
          color: textColor,
          cursor: disabled ? 'not-allowed' : 'pointer',
          fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
          fontSize: sc.fontSize,
          fontWeight: active ? 500 : 400,
          textAlign: 'left',
          textDecoration: 'none',
          transition: 'background-color 0.12s ease, color 0.12s ease',
          lineHeight: 'normal',
          userSelect: 'none',
          boxSizing: 'border-box',
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        {...rest}
      >
        {/* Icon */}
        {icon && (
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              flexShrink: 0,
              color: iconColor,
              transition: 'color 0.12s ease',
            }}
          >
            {icon}
          </span>
        )}

        {/* Label */}
        <span
          style={{
            flex: 1,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {label}
        </span>

        {suffix != null && suffix !== false && (
          <span style={{ display: 'inline-flex', alignItems: 'center', flexShrink: 0, gap: 6 }}>{suffix}</span>
        )}

        {/* Chevron for expandable */}
        {hasChildren && (
          <CaretDownIcon
            size={14}
            color={hovered ? t.chevronHover : t.chevron}
            style={{
              flexShrink: 0,
              transition: 'transform 0.2s ease, color 0.12s ease',
              transform: isExpanded ? 'rotate(0deg)' : 'rotate(-90deg)',
            }}
          />
        )}
      </Tag>

      {/* Children — collapsible */}
      {hasChildren && (
        <div
          ref={contentRef}
          style={{
            overflow: 'hidden',
            maxHeight: isExpanded ? `${contentHeight}px` : '0px',
            transition: 'max-height 200ms cubic-bezier(0.16, 1, 0.3, 1)',
            paddingLeft: 12,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2, paddingTop: 4, paddingBottom: 4 }}>
            {children}
          </div>
        </div>
      )}
    </div>
  );
});

SidebarItem.displayName = 'SidebarItem';
