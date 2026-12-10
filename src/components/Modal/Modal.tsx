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
    cardBg: 'rgba(24,24,24,0.65)',
    cardBorder: 'rgba(255,255,255,0.1)',
    titleText: '#ffffff',
    bodyText: '#eaeaea',
    closeHover: 'rgba(255,255,255,0.08)',
    closeColor: '#ACACAC',
    divider: 'rgba(255,255,255,0.08)',
    shadow: '0 24px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.04) inset',
  },
  light: {
    overlay: 'rgba(0,0,0,0.18)',
    cardBg: 'rgba(255,255,255,0.65)',
    cardBorder: 'rgba(0,0,0,0.08)',
    titleText: '#1a1a1a',
    bodyText: '#333333',
    closeHover: 'rgba(0,0,0,0.05)',
    closeColor: '#888888',
    divider: 'rgba(0,0,0,0.06)',
    shadow: '0 24px 60px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.03) inset',
  },
} as const;

// ─── Animation duration ─────────────────────────────────────────────────────

const ANIM_DURATION = 180; // ms

// ─── Size config ────────────────────────────────────────────────────────────

const sizeConfig = {
  sm: { width: '400px', maxHeight: '70vh' },
  md: { width: '560px', maxHeight: '80vh' },
  lg: { width: '720px', maxHeight: '85vh' },
  xl: { width: '1080px', maxHeight: '90vh' },
  fullscreen: { width: '100vw', maxHeight: '100vh' },
} as const;

/** Breakpointy pro `fullscreenBelow` (max-width v px). */
const BREAKPOINTS = { sm: 640, md: 768, lg: 1024 } as const;

// ─── Types ──────────────────────────────────────────────────────────────────

export type ModalBreakpoint = keyof typeof BREAKPOINTS;

export interface ModalProps {
  /** Řídí zobrazení modálního okna. */
  open: boolean;
  /** Voláno při zavření modálu. */
  onClose: () => void;
  /** Titulek zobrazený v záhlaví modálu. String nebo ReactNode pro vlastní hlavičku. */
  title?: string | React.ReactNode;
  /** Alternativní slot pro celou hlavičku (nahrazuje title + close button). */
  titleSlot?: React.ReactNode;
  /** Obsah těla modálu. */
  children: React.ReactNode;
  /** Obsah patičky modálu (tlačítka apod.). */
  footer?: React.ReactNode;
  /** Velikostní preset modálu. `xl` je velký, ale ne fullscreen (1080px / 90vh). @default 'md' */
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'fullscreen';
  /**
   * Pod tímto breakpointem (šířka viewportu) se modál vykreslí jako fullscreen,
   * nad ním jako karta dle `size`. Breakpointy: sm 640px, md 768px, lg 1024px.
   */
  fullscreenBelow?: ModalBreakpoint;
  /**
   * Explicitní šířka modálu. Přepíše `size`.
   * Přijímá číslo (px) nebo CSS string (např. '90vw').
   */
  width?: number | string;
  /**
   * Maximální výška karty. Přepíše výšku danou `size`.
   * Obsah nad tuto výšku scrolluje v těle modálu. Číslo = px, nebo CSS string ('90vh').
   */
  maxHeight?: number | string;
  /**
   * z-index kořenového overlay kontejneru.
   * Výchozí hodnota čerpá z CSS proměnné `--sm-ui-z-overlay` (fallback 99998)
   * a u vnořených overlayů se automaticky zvedá nad rodiče. Tento prop ji přepíše pro jednu instanci.
   */
  zIndex?: number;
  /** Zavře modál kliknutím na překryvnou vrstvu. @default true */
  closeOnOverlay?: boolean;
  /** Zavře modál stisknutím klávesy Escape. @default true */
  closeOnEscape?: boolean;
  /**
   * Umožní zavření modálu (overlay click + ESC + close button).
   * Když false, modál lze zavřít jen programově.
   * @default true
   */
  dismissable?: boolean;
  /** Zobrazí zavírací tlačítko (×) v záhlaví. @default true */
  showClose?: boolean;
  /** Zobrazí oddělovací čáru pod hlavičkou. @default true */
  showHeaderDivider?: boolean;
  /**
   * Kam přesunout fokus po otevření: na kartu (`'container'`), první
   * fokusovatelný prvek (`'first'`) nebo konkrétní ref.
   * @default 'container'
   */
  initialFocus?: FocusTrapInitialFocus;
  /** Dodatečná CSS třída pro kartu modálu. */
  className?: string;
  /** Další inline styly pro kartu modálu. */
  style?: React.CSSProperties;
  /**
   * Vypne výchozí vnitřní padding těla (`20px 24px`).
   * Vhodné pro full-bleed obsah (tabulky, taby edge-to-edge).
   * @default false
   */
  disableBodyPadding?: boolean;
  /** Dodatečná CSS třída pro tělo (scrollovací oblast). */
  bodyClassName?: string;
  /** Vlastní inline styly pro tělo (scrollovací oblast). */
  bodyStyle?: React.CSSProperties;
}

// ─── Modal ──────────────────────────────────────────────────────────────────

/**
 * Modální dialog dle SM-UI design systému.
 *
 * Vykresluje se přes React portál s překryvnou vrstvou,
 * podporuje animace otevření / zavření, focus trap
 * a zamezení scrollu pozadí. Escape zavře jen nejvyšší otevřený overlay.
 *
 * @example
 * ```tsx
 * <Modal open={isOpen} onClose={() => setOpen(false)} title="Potvrzení">
 *   <p>Opravdu chcete pokračovat?</p>
 * </Modal>
 * ```
 */
export const Modal: React.FC<ModalProps> = ({
  open,
  onClose,
  title,
  titleSlot,
  children,
  footer,
  size = 'md',
  fullscreenBelow,
  width,
  maxHeight,
  zIndex: zIndexProp,
  closeOnOverlay = true,
  closeOnEscape = true,
  dismissable = true,
  showClose = true,
  showHeaderDivider = true,
  initialFocus = 'container',
  className,
  style,
  disableBodyPadding = false,
  bodyClassName,
  bodyStyle,
}) => {
  const theme = useTheme();
  const t = tokens[theme];
  const reducedMotion = useReducedMotion();
  const duration = reducedMotion ? 0 : ANIM_DURATION;

  const [visible, setVisible] = useState(false);
  const [animState, setAnimState] = useState<'idle' | 'opening' | 'open' | 'closing'>('idle');
  const [belowBreakpoint, setBelowBreakpoint] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  // ── Responsive fullscreen ───────────────────────────────────────────────

  useEffect(() => {
    if (!fullscreenBelow || typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      setBelowBreakpoint(false);
      return;
    }
    const mq = window.matchMedia(`(max-width: ${BREAKPOINTS[fullscreenBelow] - 1}px)`);
    setBelowBreakpoint(mq.matches);
    const listener = (e: MediaQueryListEvent) => setBelowBreakpoint(e.matches);
    mq.addEventListener('change', listener);
    return () => mq.removeEventListener('change', listener);
  }, [fullscreenBelow]);

  const isFullscreen = size === 'fullscreen' || belowBreakpoint;
  const sc = sizeConfig[isFullscreen ? 'fullscreen' : size];
  const resolvedWidth = !isFullscreen && width ? (typeof width === 'number' ? `${width}px` : width) : sc.width;
  const resolvedMaxHeight = !isFullscreen && maxHeight !== undefined
    ? (typeof maxHeight === 'number' ? `${maxHeight}px` : maxHeight)
    : sc.maxHeight;

  // ── Overlay stack (Escape, z-index) ─────────────────────────────────────

  const { id: overlayId, zIndex, contextValue } = useOverlay({
    open: visible,
    kind: 'modal',
    // Nedismissable modal Escape pohltí (prázdný handler), aby se nezavřel rodič
    onEscape: closeOnEscape && dismissable ? onClose : () => {},
    getNodes: () => [cardRef.current],
    zIndex: zIndexProp,
  });

  // ── Open / close animation ──────────────────────────────────────────────

  useEffect(() => {
    if (open) {
      setVisible(true);
      setAnimState('opening');
      // Force reflow then trigger transition — more reliable than double rAF
      const timer = setTimeout(() => {
        setAnimState('open');
      }, 10);
      // Zabránit scrollu těla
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

  // ── Cleanup při unmount ─────────────────────────────────────────────────

  useEffect(() => {
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  // ── Focus trap (skryté prvky se přeskakují, fokus se po zavření vrací) ──

  useFocusTrap(cardRef, { active: visible, initialFocus, overlayId });

  // ── Animation styles ────────────────────────────────────────────────────

  const transition = duration
    ? `opacity ${duration}ms cubic-bezier(0.16, 1, 0.3, 1), transform ${duration}ms cubic-bezier(0.16, 1, 0.3, 1)`
    : 'none';

  const getCardAnimStyle = (): React.CSSProperties => {
    const base: React.CSSProperties = { transition };
    if (animState === 'opening' || animState === 'idle') {
      return { ...base, opacity: 0, transform: 'scale(0.95)' };
    }
    if (animState === 'open') {
      return { ...base, opacity: 1, transform: 'scale(1)' };
    }
    return { ...base, opacity: 0, transform: 'scale(0.97)', pointerEvents: 'none' };
  };

  if (!visible) return null;

  const getBackdropStyle = (): React.CSSProperties => {
    const base: React.CSSProperties = {
      transition: duration ? `opacity ${duration}ms ease` : 'none',
    };
    if (animState === 'opening' || animState === 'idle') return { ...base, opacity: 0 };
    if (animState === 'open') return { ...base, opacity: 1 };
    return { ...base, opacity: 0 };
  };

  const showHeader = titleSlot || title || (showClose && dismissable);

  return createPortal(
    <OverlayContext.Provider value={contextValue}>
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex,
        display: 'flex',
        alignItems: isFullscreen ? 'stretch' : 'center',
        justifyContent: 'center',
        ...(animState === 'closing' ? { pointerEvents: 'none' as const } : {}),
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
          ...getBackdropStyle(),
        }}
        onClick={closeOnOverlay && dismissable ? onClose : undefined}
        aria-hidden="true"
      />

      {/* Karta modálu */}
      <div
        ref={cardRef}
        role="dialog"
        aria-modal="true"
        aria-label={typeof title === 'string' ? title : undefined}
        tabIndex={-1}
        className={className}
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          width: resolvedWidth,
          maxWidth: isFullscreen ? undefined : 'calc(100vw - 32px)',
          maxHeight: isFullscreen ? '100dvh' : resolvedMaxHeight,
          height: isFullscreen ? '100dvh' : undefined,
          backgroundColor: t.cardBg,
          border: isFullscreen ? 'none' : `1px solid ${t.cardBorder}`,
          borderRadius: isFullscreen ? 0 : '16px',
          boxShadow: t.shadow,
          backdropFilter: 'blur(32px) saturate(1.4)',
          WebkitBackdropFilter: 'blur(32px) saturate(1.4)',
          outline: 'none',
          overflow: 'hidden',
          boxSizing: 'border-box',
          ...getCardAnimStyle(),
          ...style,
        }}
      >
        {/* Záhlaví */}
        {titleSlot ? (
          <div style={{ flexShrink: 0, borderBottom: showHeaderDivider ? `1px solid ${t.divider}` : 'none' }}>
            {titleSlot}
          </div>
        ) : showHeader ? (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '20px 24px 16px',
              flexShrink: 0,
              borderBottom: showHeaderDivider ? `1px solid ${t.divider}` : 'none',
            }}
          >
            {title && (
              typeof title === 'string' ? (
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
              ) : (
                <div style={{ flex: 1, minWidth: 0 }}>{title}</div>
              )
            )}
            {showClose && dismissable && (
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
        ) : null}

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

Modal.displayName = 'Modal';
