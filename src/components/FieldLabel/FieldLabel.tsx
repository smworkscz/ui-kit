import React from 'react';
import { useTheme } from '../../hooks/useTheme';
import { fieldLabel } from '../../tokens';

// ─── Design tokens ───────────────────────────────────────────────────────────

const tokens = {
  dark: { label: '#ffffff', required: '#EF3838' },
  light: { label: '#1a1a1a', required: '#EF3838' },
} as const;

// ─── Types ───────────────────────────────────────────────────────────────────

export interface FieldLabelProps extends Omit<React.LabelHTMLAttributes<HTMLLabelElement>, 'children'> {
  /** Text popisku. */
  children: React.ReactNode;
  /** Zobrazí hvězdičku povinného pole. @default false */
  required?: boolean;
  /** Vykreslit jako `<span>` místo `<label>` (pro prvky, které nejsou formulářové). @default 'label' */
  as?: 'label' | 'span';
}

// ─── FieldLabel ──────────────────────────────────────────────────────────────

/**
 * Samostatný popisek pole ve stylu SM-UI (Zalando Sans Expanded, 10px, verzálky).
 * Stejná typografie, jakou používá `label` prop u Input / Select / Textarea,
 * pro vlastní prvky konzumenta.
 *
 * @example
 * ```tsx
 * <FieldLabel htmlFor="color" required>Barva</FieldLabel>
 * <FieldLabel as="span">Nastavení</FieldLabel>
 * ```
 */
export const FieldLabel: React.FC<FieldLabelProps> = ({ children, required = false, as = 'label', style, ...rest }) => {
  const t = tokens[useTheme()];
  const Tag = as;
  return (
    <Tag style={{ ...fieldLabel, color: t.label, ...style }} {...(rest as any)}>
      {children}
      {required && <span style={{ color: t.required, marginLeft: '3px' }}>*</span>}
    </Tag>
  );
};

FieldLabel.displayName = 'FieldLabel';
