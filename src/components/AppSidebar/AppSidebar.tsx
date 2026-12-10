import React, { useState } from 'react';
import { CaretLeft as CaretLeftIcon, CaretRight as CaretRightIcon } from '@phosphor-icons/react';
import { useTheme } from '../../hooks/useTheme';

// ─── Design tokens ──────────────────────────────────────────────────────────

const tokens = {
  dark: {
    background: 'rgba(24,24,24,0.8)',
    border: 'rgba(255,255,255,0.1)',
    divider: 'rgba(255,255,255,0.08)',
    toggle: 'rgba(255,255,255,0.5)',
    toggleHover: '#ffffff',
    toggleHoverBg: 'rgba(255,255,255,0.06)',
    shadow: '0 12px 40px rgba(0,0,0,0.4)',
  },
  light: {
    background: 'rgba(255,255,255,0.8)',
    border: 'rgba(0,0,0,0.08)',
    divider: 'rgba(0,0,0,0.06)',
    toggle: 'rgba(0,0,0,0.45)',
    toggleHover: '#1a1a1a',
    toggleHoverBg: 'rgba(0,0,0,0.04)',
    shadow: '0 12px 40px rgba(0,0,0,0.1)',
  },
} as const;

const ANIMATION_DURATION = 250;

// ─── Types ──────────────────────────────────────────────────────────────────

export interface AppSidebarProps {
  /** Obsah postranního panelu (navigace, menu apod.). */
  children: React.ReactNode;
  /** Zda je panel sbalený. @default false */
  collapsed?: boolean;
  /** Voláno při změně stavu sbalení. */
  onCollapse?: (collapsed: boolean) => void;
  /** Šířka rozbalené postranní lišty v px. @default 260 */
  width?: number;
  /** Šířka sbalené postranní lišty v px. @default 64 */
  collapsedWidth?: number;
  /**
   * Vzhled panelu.
   * - `'edge'` — přilepený k okraji layoutu, jen pravý rámeček (výchozí)
   * - `'floating'` — plovoucí karta s odsazením, zaoblením a stínem
   * @default 'edge'
   */
  variant?: 'edge' | 'floating';
  /** Odsazení plovoucího panelu od okrajů v px (`variant="floating"`). @default 16 */
  floatingOffset?: number;
  /**
   * Vykreslí vestavěné tlačítko pro sbalení / rozbalení v patičce panelu.
   * Volá `onCollapse(!collapsed)`.
   * @default false
   */
  collapsible?: boolean;
  /** Přístupný popisek tlačítka sbalení. @default 'Sbalit panel' / 'Rozbalit panel' */
  collapseLabel?: { collapse: string; expand: string };
  /** Obsah hlavičky nad navigací (logo). Nescrolluje. */
  header?: React.ReactNode;
  /** Obsah patičky pod navigací (profil). Nescrolluje. */
  footer?: React.ReactNode;
  /** Další inline styly. */
  style?: React.CSSProperties;
  /** Dodatečná CSS třída. */
  className?: string;
}

// ─── AppSidebar ─────────────────────────────────────────────────────────────

/**
 * Sbaletelný postranní panel pro navigaci aplikace.
 *
 * Používá glass efekt a plynulou animaci šířky. Komponenta je řízená přes
 * `collapsed` a `onCollapse`; s `collapsible` vykreslí vlastní tlačítko sbalení.
 *
 * @example
 * ```tsx
 * const [collapsed, setCollapsed] = useState(false);
 * <AppSidebar collapsed={collapsed} onCollapse={setCollapsed} collapsible variant="floating">
 *   <SidebarItem label="Dashboard" icon={<HouseIcon />} collapsed={collapsed} />
 * </AppSidebar>
 * ```
 */
export const AppSidebar: React.FC<AppSidebarProps> = ({
  children,
  collapsed = false,
  onCollapse,
  width = 260,
  collapsedWidth = 64,
  variant = 'edge',
  floatingOffset = 16,
  collapsible = false,
  collapseLabel = { collapse: 'Sbalit panel', expand: 'Rozbalit panel' },
  header,
  footer,
  style,
  className,
}) => {
  const theme = useTheme();
  const t = tokens[theme];
  const [toggleHovered, setToggleHovered] = useState(false);

  const currentWidth = collapsed ? collapsedWidth : width;
  const isFloating = variant === 'floating';
  const easing = 'cubic-bezier(0.16, 1, 0.3, 1)';

  return (
    <aside
      className={className}
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        width: `${currentWidth}px`,
        minWidth: `${currentWidth}px`,
        height: isFloating ? `calc(100% - ${floatingOffset * 2}px)` : '100%',
        margin: isFloating ? `${floatingOffset}px` : undefined,
        backgroundColor: t.background,
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        // Jen longhand vlastnosti: přepínání edge/floating za běhu nemíchá border a borderRight
        borderTop: isFloating ? `1px solid ${t.border}` : 'none',
        borderBottom: isFloating ? `1px solid ${t.border}` : 'none',
        borderLeft: isFloating ? `1px solid ${t.border}` : 'none',
        borderRight: `1px solid ${t.border}`,
        borderRadius: isFloating ? 16 : 0,
        boxShadow: isFloating ? t.shadow : undefined,
        boxSizing: 'border-box',
        overflow: 'hidden',
        transition: `width ${ANIMATION_DURATION}ms ${easing}, min-width ${ANIMATION_DURATION}ms ${easing}`,
        ...style,
      }}
    >
      {header && (
        <div style={{ flexShrink: 0, padding: collapsed ? '12px 8px' : '12px 16px', transition: `padding ${ANIMATION_DURATION}ms ${easing}` }}>
          {header}
        </div>
      )}

      {/* Obsah */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          overflowX: 'hidden',
          padding: collapsed ? '8px 8px' : '8px 12px',
          display: 'flex',
          flexDirection: 'column' as const,
          alignItems: collapsed ? 'center' : 'stretch',
          transition: `padding ${ANIMATION_DURATION}ms ${easing}`,
        }}
      >
        {children}
      </div>

      {footer && (
        <div style={{ flexShrink: 0, padding: collapsed ? '8px' : '8px 12px', borderTop: `1px solid ${t.divider}` }}>
          {footer}
        </div>
      )}

      {collapsible && (
        <div style={{ flexShrink: 0, padding: collapsed ? '8px' : '8px 12px', borderTop: `1px solid ${t.divider}` }}>
          <button
            type="button"
            aria-label={collapsed ? collapseLabel.expand : collapseLabel.collapse}
            aria-expanded={!collapsed}
            onClick={() => onCollapse?.(!collapsed)}
            onMouseEnter={() => setToggleHovered(true)}
            onMouseLeave={() => setToggleHovered(false)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: collapsed ? 'center' : 'flex-start',
              gap: 10,
              width: '100%',
              height: 36,
              padding: collapsed ? 0 : '0 10px',
              border: 'none',
              borderRadius: 8,
              background: toggleHovered ? t.toggleHoverBg : 'transparent',
              color: toggleHovered ? t.toggleHover : t.toggle,
              cursor: 'pointer',
              fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
              fontSize: 13,
              transition: 'background-color 0.12s ease, color 0.12s ease',
              outline: 'none',
            }}
          >
            {collapsed ? <CaretRightIcon size={16} /> : <CaretLeftIcon size={16} />}
            {!collapsed && <span>{collapseLabel.collapse}</span>}
          </button>
        </div>
      )}
    </aside>
  );
};

AppSidebar.displayName = 'AppSidebar';
