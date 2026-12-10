import React, { useState } from 'react';
import { Info as InfoIcon, CheckCircle as CheckCircleIcon, Warning as WarningIcon, XCircle as XCircleIcon, X as XIcon } from '@phosphor-icons/react';
import { useTheme } from '../../hooks/useTheme';

// ─── Design tokens ───────────────────────────────────────────────────────────
// Povrch = stejný glass panel jako Popover / DropdownMenu; varianta se projeví
// barvou rámečku a tónovaným boxem ikony (paleta jako Alert / Notification).

const tokens = {
  dark: {
    background: 'rgba(24,24,24,0.95)',
    border: 'rgba(255,255,255,0.12)',
    shadow: '0 12px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04) inset',
    title: '#ffffff',
    content: 'rgba(255,255,255,0.7)',
    closeColor: 'rgba(255,255,255,0.5)',
    closeHoverColor: '#ffffff',
    closeHoverBg: 'rgba(255,255,255,0.08)',
  },
  light: {
    background: 'rgba(255,255,255,0.95)',
    border: 'rgba(0,0,0,0.1)',
    shadow: '0 12px 40px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.03) inset',
    title: '#1a1a1a',
    content: 'rgba(0,0,0,0.65)',
    closeColor: 'rgba(0,0,0,0.4)',
    closeHoverColor: '#1a1a1a',
    closeHoverBg: 'rgba(0,0,0,0.05)',
  },
} as const;

const variantTokens = {
  info: {
    accent: 'rgba(255,255,255,0.7)',
    accentLight: 'rgba(0,0,0,0.5)',
    border: 'rgba(255,255,255,0.25)',
    borderLight: 'rgba(0,0,0,0.18)',
    tint: 'rgba(255,255,255,0.08)',
    tintLight: 'rgba(0,0,0,0.05)',
  },
  success: {
    accent: '#00A205',
    accentLight: '#00A205',
    border: 'rgba(0,162,5,0.7)',
    borderLight: 'rgba(0,162,5,0.55)',
    tint: 'rgba(0,162,5,0.16)',
    tintLight: 'rgba(0,162,5,0.1)',
  },
  warning: {
    accent: '#F5A623',
    accentLight: '#E8940A',
    border: 'rgba(245,166,35,0.7)',
    borderLight: 'rgba(232,148,10,0.55)',
    tint: 'rgba(245,166,35,0.16)',
    tintLight: 'rgba(245,166,35,0.12)',
  },
  error: {
    accent: '#EF3838',
    accentLight: '#DE0000',
    border: 'rgba(239,56,56,0.7)',
    borderLight: 'rgba(222,0,0,0.55)',
    tint: 'rgba(239,56,56,0.16)',
    tintLight: 'rgba(222,0,0,0.1)',
  },
} as const;

// ─── Types ───────────────────────────────────────────────────────────────────

export type ToastVariant = 'info' | 'success' | 'warning' | 'error';

export interface ToastProps {
  /**
   * Vizuální varianta určující barvu rámečku a ikony.
   * - `'info'`    — neutrální
   * - `'success'` — zelená (#00A205)
   * - `'warning'` — oranžovožlutá (#F5A623), stav „uloženo, ale…"
   * - `'error'`   — červená (#EF3838)
   * @default 'info'
   */
  variant?: ToastVariant;
  /**
   * Tučný nadpis notifikace.
   */
  title: string;
  /**
   * Volitelný popis vykreslený pod nadpisem menším písmem.
   */
  content?: React.ReactNode;
  /**
   * Vlastní ikona vykreslená na levé straně.
   * Pokud chybí, použije se vestavěná ikona odpovídající variantě.
   */
  icon?: React.ReactNode;
  /**
   * Callback volaný při kliknutí na tlačítko zavření (✕).
   * Pokud není zadán, tlačítko zavření se nezobrazí.
   */
  onClose?: () => void;
  /**
   * ARIA role pro přístupnost.
   * Použijte `'alert'` pro naléhavé zprávy, `'status'` pro běžné.
   * @default 'alert'
   */
  role?: 'alert' | 'status' | 'log';
  /** Další inline styly pro kořenový element. */
  style?: React.CSSProperties;
  /** Dodatečná CSS třída pro kořenový element. */
  className?: string;
}

const ICON_SIZE = 16;

const defaultIcons: Record<ToastVariant, React.ReactNode> = {
  info: <InfoIcon size={ICON_SIZE} weight="bold" />,
  success: <CheckCircleIcon size={ICON_SIZE} weight="bold" />,
  warning: <WarningIcon size={ICON_SIZE} weight="bold" />,
  error: <XCircleIcon size={ICON_SIZE} weight="bold" />,
};

// ─── Component ───────────────────────────────────────────────────────────────

/**
 * Kompaktní notifikace se čtyřmi úrovněmi závažnosti.
 * Glass panel jako dropdowny kitu, varianta určuje barvu rámečku
 * a ikony v tónovaném boxu.
 *
 * Tlačítko zavření se zobrazí pouze pokud je zadáno `onClose`.
 * Vlastní ikona může nahradit výchozí variantní ikonu přes prop `icon`.
 *
 * @example
 * ```tsx
 * <Toast variant="success" title="Uloženo" content="Změny byly uloženy." onClose={dismiss} />
 * <Toast variant="warning" title="Uloženo, ale nenasazeno" content="Router je nedosažitelný." />
 * <Toast variant="info"    title="Upozornění" onClose={dismiss} />
 * ```
 */
export const Toast: React.FC<ToastProps> = ({
  variant = 'info',
  title,
  content,
  icon,
  onClose,
  role = 'alert',
  style,
  className,
}) => {
  const theme = useTheme();
  const t = tokens[theme];
  const v = variantTokens[variant];
  const accent = theme === 'dark' ? v.accent : v.accentLight;
  const border = theme === 'dark' ? v.border : v.borderLight;
  const tint = theme === 'dark' ? v.tint : v.tintLight;
  const [closeHovered, setCloseHovered] = useState(false);
  const hasContent = content !== undefined && content !== null && content !== '';

  return (
    <div
      role={role}
      aria-live={role === 'alert' ? 'assertive' : 'polite'}
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: hasContent ? 'flex-start' : 'center',
        gap: '10px',
        padding: '10px 10px 10px 12px',
        backgroundColor: t.background,
        border: `1px solid ${border}`,
        borderRadius: '12px',
        boxShadow: t.shadow,
        /* backdrop-filter je na obalu v Toasteru kvůli stacking contextu */
        boxSizing: 'border-box',
        ...style,
      }}
      className={className}
    >
      {/* Ikona v tónovaném boxu */}
      <span
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 28,
          height: 28,
          flexShrink: 0,
          borderRadius: '8px',
          backgroundColor: tint,
          color: accent,
        }}
      >
        {icon ?? defaultIcons[variant]}
      </span>

      {/* Text */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', flex: 1, minWidth: 0, paddingTop: hasContent ? '2px' : 0 }}>
        <span style={{
          fontFamily: "var(--sm-ui-font-display, 'Zalando Sans Expanded', sans-serif)",
          fontWeight: 600,
          fontSize: '13px',
          color: t.title,
          lineHeight: '18px',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        }}>
          {title}
        </span>
        {hasContent && (
          <span style={{
            fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
            fontWeight: 400,
            fontSize: '12px',
            color: t.content,
            lineHeight: '17px',
          }}>
            {content}
          </span>
        )}
      </div>

      {/* Zavření */}
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Zavřít notifikaci"
          onMouseEnter={() => setCloseHovered(true)}
          onMouseLeave={() => setCloseHovered(false)}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 24,
            height: 24,
            flexShrink: 0,
            marginTop: hasContent ? '1px' : 0,
            background: closeHovered ? t.closeHoverBg : 'transparent',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            padding: 0,
            color: closeHovered ? t.closeHoverColor : t.closeColor,
            transition: 'background-color 0.12s ease, color 0.12s ease',
            outline: 'none',
          }}
        >
          <XIcon size={14} weight="bold" color="currentColor" />
        </button>
      )}
    </div>
  );
};
