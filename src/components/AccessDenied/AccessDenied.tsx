import React from 'react';
import { Alert } from '../Alert/Alert';
import type { AlertVariant } from '../Alert/Alert';

export interface AccessDeniedProps {
  /** Nadpis rámečku. @default 'Sem nemáte přístup' */
  title?: string;
  /** Popis pod nadpisem. @default 'Pro zobrazení tohoto obsahu nemáte dostatečná oprávnění.' */
  description?: React.ReactNode;
  /** Akce pod popisem, typicky `Button` (např. „Požádat o přístup"). */
  action?: React.ReactNode;
  /** Vlastní ikona. Bez ní se použije výchozí ikona varianty. */
  icon?: React.ReactNode;
  /** Varianta `Alert`. @default 'warning' */
  variant?: AlertVariant;
  /** Další inline styly pro kořenový element. */
  style?: React.CSSProperties;
  /** Dodatečná CSS třída pro kořenový element. */
  className?: string;
}

/**
 * Rámeček „Sem nemáte přístup" postavený nad `Alert`. Nadpis a popis mají
 * české výchozí texty, pod nimi je volitelná akce.
 *
 * @example
 * ```tsx
 * <AccessDenied />
 * <AccessDenied
 *   description="Přehled je dostupný jen administrátorům."
 *   action={<Button size="sm" variant="outline">Požádat o přístup</Button>}
 * />
 * ```
 */
export const AccessDenied: React.FC<AccessDeniedProps> = ({
  title = 'Sem nemáte přístup',
  description = 'Pro zobrazení tohoto obsahu nemáte dostatečná oprávnění.',
  action,
  icon,
  variant = 'warning',
  style,
  className,
}) => (
  <Alert variant={variant} title={title} icon={icon} style={style} className={className}>
    {description}
    {action && <div style={{ marginTop: 10 }}>{action}</div>}
  </Alert>
);

AccessDenied.displayName = 'AccessDenied';
