import React from 'react';
import { Button } from '../Button/Button';
import type { ButtonVariant } from '../Button/Button';

// ─── Types ───────────────────────────────────────────────────────────────────

export interface IconButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onClick' | 'style' | 'className'> {
  /** Ikona. */
  icon: React.ReactNode;
  /** Callback při kliknutí. */
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  /** Povinný aria-label pro přístupnost. */
  label: string;
  /** Varianta. @default 'default' */
  variant?: 'default' | 'ghost' | 'outline' | 'danger';
  /** Velikost. @default 'md' */
  size?: 'xs' | 'sm' | 'md' | 'lg';
  /** Zakáže tlačítko. @default false */
  disabled?: boolean;
  /** Zobrazí spinner. @default false */
  loading?: boolean;
  /**
   * Sepnutý stav (toggle v toolbaru). Zvýrazní pozadí a nastaví `aria-pressed`.
   * @default false
   */
  active?: boolean;
  /** Automaticky obalí tooltipem. */
  tooltip?: React.ReactNode;
  /** Typ nativního tlačítka. @default 'button' */
  type?: 'button' | 'submit' | 'reset';
  /** Další inline styly. */
  style?: React.CSSProperties;
  /** Dodatečná CSS třída. */
  className?: string;
}

// ─── Mapping ─────────────────────────────────────────────────────────────────

const variantMap: Record<NonNullable<IconButtonProps['variant']>, ButtonVariant> = {
  default: 'secondary',
  ghost: 'ghost',
  outline: 'outline',
  danger: 'danger-ghost',
};

declare const process: { env: { NODE_ENV?: string } };

let warned = false;

// try/catch: bundlery nahrazují `process.env.NODE_ENV` staticky, bez bundleru
// `process` nemusí existovat (ReferenceError).
const isDev = (): boolean => {
  try {
    return process.env.NODE_ENV !== 'production';
  } catch {
    return false;
  }
};

// ─── IconButton ──────────────────────────────────────────────────────────────

/**
 * @deprecated Použijte `Button` s `icon` bez `children` a `aria-label`.
 * Mapování: `default` -> `secondary`, `ghost` -> `ghost`, `outline` -> `outline`,
 * `danger` -> `danger-ghost`, `label` -> `aria-label`. Bude odstraněno ve verzi 2.0.
 *
 * @example
 * ```tsx
 * <Button variant="ghost" icon={<TrashIcon />} aria-label="Smazat" />
 * ```
 */
export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(({
  icon,
  label,
  variant = 'default',
  size = 'md',
  active,
  disabled,
  type,
  ...rest
}, ref) => {
  if (!warned && isDev()) {
    warned = true;
    console.warn(
      '[@smworks-cz/ui-kit] IconButton is deprecated and will be removed in 2.0. ' +
      'Use <Button variant="ghost" icon={...} aria-label="..." /> instead.'
    );
  }

  return (
    <Button
      ref={ref as React.Ref<HTMLButtonElement | HTMLAnchorElement>}
      {...(rest as Record<string, unknown>)}
      variant={variantMap[variant]}
      size={size}
      icon={icon}
      aria-label={label}
      active={active}
      disabled={disabled}
      type={type}
    />
  );
});

IconButton.displayName = 'IconButton';
