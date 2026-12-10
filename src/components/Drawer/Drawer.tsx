import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { XIcon } from '@phosphor-icons/react';
import { useTheme } from '../../hooks/useTheme';
import { useOverlay, OverlayContext } from '../../hooks/useOverlayStack';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useFocusTrap, FocusTrapInitialFocus } from '../../hooks/useFocusTrap';

// ─── Design tokens ──────────────────────────────────────────────────────────

const tokens = {
  dark: {
    overlay: 'rgba(0,0,0,0.4)',
    panelBg: 'rgba(24,24,24,0.65)',
    panelBorder: 'rgba(255,255,255,0.1)',
    titleText: '#ffffff',
    bodyText: '#eaeaea',
    closeHover: 'rgba(255,255,255,0.08)',
    closeColor: '#ACACAC',
    divider: 'rgba(255,255,255,0.08)',
    shadow: '0 0 60px rgba(0,0,0,0.5)',
  },
  light: {
    overlay: 'rgba(0,0,0,0.18)',
    panelBg: 'rgba(255,255,255,0.65)',
    panelBorder: 'rgba(0,0,0,0.08)',
    titleText: '#1a1a1a',
    bodyText: '#333333',
    closeHover: 'rgba(0,0,0,0.05)',
    closeColor: '#888888',
    divider: 'rgba(0,0,0,0.06)',
    shadow: '0 0 60px rgba(0,0,0,0.12)',
  },
} as const;

// ─── Animation duration ─────────────────────────────────────────────────────

const ANIM_DURATION = 220; // ms — lehce delší pro slide

// ─── Types ──────────────────────────────────────────────────────────────────

export interface DrawerProps {
  /** Řídí zobrazení šuplíku. */
  open: boolean;
  /** Voláno při zavření šuplíku. */
  onClose: () => void;
  /** Strana, ze které se šuplík vysune. @default 'right' */
  position?: 'left' | 'right';
  /**
   * Vzhled panelu.
   * - `'edge'` — přilepený k okraji viewportu (výchozí)
   * - `'floating'` — plovoucí karta s odsazením od okrajů a zaoblením
   * @default 'edge'
   */
  variant?: 'edge' | 'floating';
  /** Odsazení plovoucího panelu od okrajů viewportu v px (`variant="floating"`). @default 16 */
  floatingOffset?: number;
  /** Odsazení plovoucího panelu od horního okraje v px. Přepíše `floatingOffset` (`variant="floating"`). */
  offsetTop?: number;
  /** Odsazení plovoucího panelu od dolního okraje v px (např. nad tab barem). Přepíše `floatingOffset` (`variant="floating"`). */
  offsetBottom?: number;
  /** Zavře šuplík stisknutím klávesy Escape. @default true */
  closeOnEscape?: boolean;
  /**
   * Kam přesunout fokus po otevření: na panel (`'container'`), první
   * fokusovatelný prvek (`'first'`) nebo konkrétní ref.
   * @default 'container'
   */
  initialFocus?: FocusTrapInitialFocus;
  /** Titulek zobrazený v záhlaví šuplíku. */
  title?: string;
  /** Obsah těla šuplíku. */
  children: React.ReactNode;
  /** Obsah patičky šuplíku. */
  footer?: React.ReactNode;
  /** Šířka panelu (px nebo CSS řetězec). @default 400 */
  width?: string | number;
  /** Zobrazí zavírací tlačítko (×). @default true */
  showClose?: boolean;
  /** Zavře šuplík kliknutím na překryvnou vrstvu. @default true */
  closeOnOverlay?: boolean;
  /** Dodatečná CSS třída pro panel šuplíku. */
  className?: string;
  /** Další inline styly pro panel šuplíku. */
  style?: React.CSSProperties;
  /** Vlastní inline styly pro tělo (scrollovací oblast). */
  bodyStyle?: React.CSSProperties;
  /** Dodatečná CSS třída pro tělo (scrollovací oblast). */
  bodyClassName?: string;
  /**
   * Vypne výchozí vnitřní padding těla (`20px 24px`).
   * Vhodné pro panely s vlastním layoutem (např. navigace edge-to-edge).
   * @default false
   */
  disableBodyPadding?: boolean;
  /**
   * z-index kořenového overlay kontejneru.
   * Výchozí hodnota čerpá z CSS proměnné `--sm-ui-z-overlay` (fallback 99998)
   * a u vnořených overlayů se automaticky zvedá nad rodiče. Tento prop ji přepíše pro jednu instanci.
   */
  zIndex?: number;
}

// ─── Drawer ─────────────────────────────────────────────────────────────────

/**
 * Vysuvný panel (Drawer) dle SM-UI design systému.
 *
 * Vykresluje se přes React portál, vysune se z levé nebo pravé strany
 * s překryvnou vrstvou a plynulou animací. Focus trap, Escape zavírá jen
 * nejvyšší overlay, `variant="floating"` vykreslí plovoucí kartu.
 *
 * @example
 * ```tsx
 * <Drawer open={isOpen} onClose={() => setOpen(false)} title="Nastavení">
 *   <p>Obsah šuplíku</p>
 * </Drawer>
 * ```
 */
export const Drawer: React.FC<DrawerProps> = ({
  open,
  onClose,
  position = 'right',
  variant = 'edge',
  floatingOffset = 16,
  offsetTop,
  offsetBottom,
  title,
  children,
  footer,
  width = 400,
  showClose = true,
  closeOnOverlay = true,
  closeOnEscape = true,
  initialFocus = 'container',
  className,
  style,
  bodyStyle,
  bodyClassName,
  disableBodyPadding = false,
  zIndex: zIndexProp,
}) => {
  const theme = useTheme();
  const t = tokens[theme];
  const reducedMotion = useReducedMotion();
  const duration = reducedMotion ? 0 : ANIM_DURATION;

  const [visible, setVisible] = useState(false);
  const [animState, setAnimState] = useState<'idle' | 'opening' | 'open' | 'closing'>('idle');
  const panelRef = useRef<HTMLDivElement>(null);

  const resolvedWidth = typeof width === 'number' ? `${width}px` : width;
  const isFloating = variant === 'floating';
  const topOffset = isFloating ? (offsetTop ?? floatingOffset) : 0;
  const bottomOffset = isFloating ? (offsetBottom ?? floatingOffset) : 0;

  const { id: overlayId, zIndex, contextValue } = useOverlay({
    open: visible,
    kind: 'modal',
    onEscape: closeOnEscape ? onClose : () => {},
    getNodes: () => [panelRef.current],
    zIndex: zIndexProp,
  });

  useFocusTrap(panelRef, { active: visible, initialFocus, overlayId });

  // ── Open / close animation ──────────────────────────────────────────────

  useEffect(() => {
    if (open) {
      setVisible(true);
      setAnimState('opening');
      // Force reflow then trigger transition — more reliable than double rAF
      const timer = setTimeout(() => {
        setAnimState('open');
      }, 10);
      document.body.style.overflow = 'hidden';
      return () => clearTimeout(timer);
    } else if (visible) {
      setAnimState('closing');
      const timer = setTimeout(() => {
        setVisible(false);
        setAnimState('idle');
        document.body.style.overflow = '';
      }, duration);
      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  // ── Animation styles ────────────────────────────────────────────────────

  const getTranslateX = (state: typeof animState) => {
    const offscreen = position === 'right'
      ? `calc(100% + ${isFloating ? floatingOffset : 0}px)`
      : `calc(-100% - ${isFloating ? floatingOffset : 0}px)`;
    if (state === 'opening' || state === 'idle') return offscreen;
    if (state === 'open') return '0%';
    return offscreen;
  };

  const getOverlayOpacity = () => {
    if (animState === 'open') return 1;
    return 0;
  };

  if (!visible) return null;

  return createPortal(
    <OverlayContext.Provider value={contextValue}>
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex,
        display: 'flex',
      }}
    >
      {/* Překryvná vrstva */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: t.overlay,
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          opacity: getOverlayOpacity(),
          transition: duration ? `opacity ${duration}ms ease` : 'none',
          ...(animState === 'closing' ? { pointerEvents: 'none' as const } : {}),
        }}
        onClick={closeOnOverlay ? onClose : undefined}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        className={className}
        style={{
          position: 'absolute',
          top: topOffset,
          bottom: bottomOffset,
          [position]: isFloating ? floatingOffset : 0,
          width: resolvedWidth,
          maxWidth: isFloating ? `calc(100vw - ${floatingOffset * 2}px)` : '100vw',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: t.panelBg,
          ...(isFloating
            ? { border: `1px solid ${t.panelBorder}`, borderRadius: '16px' }
            : {
                borderLeft: position === 'right' ? `1px solid ${t.panelBorder}` : 'none',
                borderRight: position === 'left' ? `1px solid ${t.panelBorder}` : 'none',
              }),
          boxShadow: t.shadow,
          backdropFilter: 'blur(32px) saturate(1.4)',
          WebkitBackdropFilter: 'blur(32px) saturate(1.4)',
          transform: `translateX(${getTranslateX(animState)})`,
          transition: duration ? `transform ${duration}ms cubic-bezier(0.16, 1, 0.3, 1)` : 'none',
          boxSizing: 'border-box',
          outline: 'none',
          overflow: isFloating ? 'hidden' : undefined,
          ...style,
        }}
      >
        {/* Záhlaví */}
        {(title || showClose) && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '20px 24px 16px',
              flexShrink: 0,
              borderBottom: `1px solid ${t.divider}`,
            }}
          >
            {title && (
              <h2
                style={{
                  margin: 0,
                  fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
                  fontSize: '18px',
                  fontWeight: 600,
                  lineHeight: 'normal',
                  color: t.titleText,
                }}
              >
                {title}
              </h2>
            )}
            {showClose && (
              <button
                type="button"
                aria-label="Zavřít"
                onClick={onClose}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '32px',
                  height: '32px',
                  border: 'none',
                  background: 'transparent',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  color: t.closeColor,
                  marginLeft: 'auto',
                  flexShrink: 0,
                  transition: 'background-color 0.12s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = t.closeHover;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                <XIcon size={16} color={t.closeColor} />
              </button>
            )}
          </div>
        )}

        {/* Tělo */}
        <div
          className={bodyClassName}
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: disableBodyPadding ? 0 : '20px 24px',
            fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
            fontSize: '14px',
            lineHeight: '1.6',
            color: t.bodyText,
            ...bodyStyle,
          }}
        >
          {children}
        </div>

        {/* Patička */}
        {footer && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
              gap: '12px',
              padding: '16px 24px 20px',
              flexShrink: 0,
              borderTop: `1px solid ${t.divider}`,
            }}
          >
            {footer}
          </div>
        )}
      </div>
    </div>
    </OverlayContext.Provider>,
    document.body
  );
};

Drawer.displayName = 'Drawer';
