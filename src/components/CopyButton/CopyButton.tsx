import React, { useState, useCallback, useRef } from 'react';
import { CopySimpleIcon, CheckIcon } from '@phosphor-icons/react';
import { useTheme } from '../../hooks/useTheme';
import { Button } from '../Button/Button';
import { controlIconSize, fonts } from '../../tokens';

// ─── Design tokens ──────────────────────────────────────────────────────────

const tokens = {
  dark: { iconColor: '#ACACAC', iconHover: '#ffffff', successColor: '#00A205' },
  light: { iconColor: '#888888', iconHover: '#1a1a1a', successColor: '#00A205' },
} as const;

// ─── Types ──────────────────────────────────────────────────────────────────

export interface CopyButtonProps
  extends Omit<React.HTMLAttributes<HTMLButtonElement>, 'onCopy' | 'children' | 'style' | 'className'> {
  /** Text ke zkopírování do schránky. */
  text: string;
  /** Vlastní obsah tlačítka (nahrazuje výchozí ikonu/text). */
  children?: React.ReactNode;
  /** Velikost tlačítka, výška 28 / 32 / 36 / 40 px. @default 'md' */
  size?: 'xs' | 'sm' | 'md' | 'lg';
  /** Varianta zobrazení. @default 'icon' */
  variant?: 'icon' | 'button';
  /** Popisek tlačítka ve variantě 'button'. @default 'Kopírovat' */
  label?: string;
  /** Popisek po úspěšném zkopírování. @default 'Zkopírováno' */
  successLabel?: string;
  /** Callback volaný po úspěšném zkopírování do schránky. */
  onCopy?: () => void;
  /** Další inline styly. */
  style?: React.CSSProperties;
  /** Dodatečná CSS třída. */
  className?: string;
}

// ─── Clipboard helper ───────────────────────────────────────────────────────

const copyToClipboard = async (text: string): Promise<boolean> => {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }

  // Fallback: textarea + execCommand
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    const result = document.execCommand('copy');
    document.body.removeChild(textarea);
    return result;
  } catch {
    return false;
  }
};

// ─── CopyButton ─────────────────────────────────────────────────────────────

/**
 * Tlačítko pro zkopírování textu do schránky.
 *
 * Podporuje dvě varianty: minimální ikonovou (jen ikona kopírování)
 * a plnou tlačítkovou (s textem). Po úspěšném zkopírování se na 2 sekundy
 * zobrazí ikona zaškrtnutí.
 *
 * @example
 * ```tsx
 * <CopyButton text="npm install sm-ui" variant="button" label="Kopírovat příkaz" />
 * <CopyButton text={code} />
 * ```
 */
export const CopyButton: React.FC<CopyButtonProps> = ({
  text,
  children,
  size = 'md',
  variant = 'icon',
  label = 'Kopírovat',
  successLabel = 'Zkopírováno',
  onCopy,
  style,
  className,
  ...rest
}) => {
  const theme = useTheme();
  const t = tokens[theme];

  const [copied, setCopied] = useState(false);
  const [hovered, setHovered] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleCopy = useCallback(async () => {
    const success = await copyToClipboard(text);
    if (success) {
      setCopied(true);
      onCopy?.();
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setCopied(false);
        timerRef.current = null;
      }, 2000);
    }
  }, [text, onCopy]);

  const CurrentIcon = copied ? CheckIcon : CopySimpleIcon;
  const iconSize = controlIconSize[size];
  const common = {
    ...rest,
    'aria-label': copied ? successLabel : label,
    onClick: handleCopy,
    className,
    size,
  };

  if (children) {
    return (
      <Button
        {...common}
        variant="ghost"
        style={{ color: copied ? t.successColor : t.iconColor, ...style }}
      >
        {children}
      </Button>
    );
  }

  if (variant === 'icon') {
    const color = copied ? t.successColor : hovered ? t.iconHover : t.iconColor;
    return (
      <Button
        {...common}
        variant="ghost"
        icon={<CurrentIcon size={iconSize} color={color} />}
        onMouseEnter={(e) => { setHovered(true); rest.onMouseEnter?.(e); }}
        onMouseLeave={(e) => { setHovered(false); rest.onMouseLeave?.(e); }}
        style={{ color, ...style }}
      />
    );
  }

  return (
    <Button
      {...common}
      variant="outline"
      icon={<CurrentIcon size={iconSize} color={copied ? t.successColor : 'currentColor'} />}
      style={{ ...(copied ? { color: t.successColor } : {}), fontFamily: fonts.body, fontWeight: 500, ...style }}
    >
      {copied ? successLabel : label}
    </Button>
  );
};

CopyButton.displayName = 'CopyButton';
