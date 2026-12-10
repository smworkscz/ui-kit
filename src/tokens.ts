// ─── Exportované design tokeny ────────────────────────────────────────────────
// Jediný zdroj pravdy pro barvy, glass efekt, radius, typografii a z-index,
// aby konzumenti nemuseli hodnoty opisovat z buildu.

export const colors = {
  primary: '#FC4F00',
  primaryHover: '#FF6D2A',
  primaryAlpha: 'rgba(246,84,14,0.8)',
  error: '#EF3838',
  success: '#00A205',
  info: '#2D7FF9',
  warning: '#F5A623',
} as const;

export const themeTokens = {
  dark: {
    background: '#1a1a1a',
    surface: 'rgba(24,24,24,0.95)',
    surfaceGlass: 'rgba(24,24,24,0.8)',
    panelBg: 'rgba(24,24,24,0.65)',
    panelBorder: 'rgba(255,255,255,0.1)',
    inputBg: 'rgba(3,3,3,0.75)',
    inputBorder: 'rgba(255,255,255,0.3)',
    text: '#ffffff',
    textSecondary: '#eaeaea',
    textMuted: '#888888',
    placeholder: '#ACACAC',
    border: 'rgba(255,255,255,0.1)',
    divider: 'rgba(255,255,255,0.08)',
    hover: 'rgba(255,255,255,0.06)',
    overlay: 'rgba(0,0,0,0.4)',
  },
  light: {
    background: '#ffffff',
    surface: 'rgba(255,255,255,0.95)',
    surfaceGlass: 'rgba(255,255,255,0.8)',
    panelBg: 'rgba(255,255,255,0.65)',
    panelBorder: 'rgba(0,0,0,0.08)',
    inputBg: 'rgba(255,255,255,0.85)',
    inputBorder: 'rgba(0,0,0,0.2)',
    text: '#1a1a1a',
    textSecondary: '#333333',
    textMuted: '#999999',
    placeholder: '#888888',
    border: 'rgba(0,0,0,0.08)',
    divider: 'rgba(0,0,0,0.06)',
    hover: 'rgba(0,0,0,0.04)',
    overlay: 'rgba(0,0,0,0.18)',
  },
} as const;

export const glass = {
  /** Dropdowny, popovery, tooltipy. */
  blur: 'blur(20px)',
  /** Modal, Drawer, Sheet, Spotlight (panely). */
  panelBlur: 'blur(32px) saturate(1.4)',
  /** Overlay pod panelem. */
  backdropBlur: 'blur(8px)',
} as const;

export const shadows = {
  dark: {
    elevated: '0 12px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04) inset',
    high: '0 24px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.04) inset',
  },
  light: {
    elevated: '0 12px 40px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.03) inset',
    high: '0 24px 60px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.03) inset',
  },
} as const;

export const radius = {
  tag: 4,
  kbd: 6,
  button: 8,
  input: 8,
  badge: 12,
  card: 12,
  dropdown: 12,
  modal: 16,
} as const;

export const fonts = {
  body: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
  heading: "var(--sm-ui-font-display, 'Zalando Sans Expanded', sans-serif)",
} as const;

/** Typografie popisku formulářového pole (uppercase label nad Input / Select…). */
export const fieldLabel = {
  fontFamily: fonts.heading,
  fontStyle: 'normal',
  fontWeight: 400,
  fontSize: '10px',
  lineHeight: 'normal',
  textTransform: 'uppercase',
  userSelect: 'none',
} as const;

/**
 * Jednotná škála výšek ovládacích prvků (Button, Input, Select, Combobox,
 * DatePicker, NumberInput, PhoneInput, ColorPicker, SegmentedControl, Tabs
 * pilulky, Pagination, CopyButton). Pevná `height` + `box-sizing: border-box`
 * + vždy 1px rámeček (u variant bez rámečku `transparent`).
 */
export const controlHeight = {
  xs: 28,
  sm: 32,
  md: 36,
  lg: 40,
} as const;

/** Velikost písma ovládacích prvků pro danou velikost (stejná pro tlačítka i pole). */
export const controlFontSize = {
  xs: 12,
  sm: 13,
  md: 14,
  lg: 16,
} as const;

/** Vodorovný padding textu uvnitř ovládacího prvku. */
export const controlPaddingX = {
  xs: 8,
  sm: 10,
  md: 12,
  lg: 14,
} as const;

/** Velikost ikony uvnitř ovládacího prvku. */
export const controlIconSize = {
  xs: 14,
  sm: 14,
  md: 16,
  lg: 18,
} as const;

export type ControlSize = keyof typeof controlHeight;

/** Mezera mezi popiskem a polem (px), stejná u všech polí. */
export const fieldLabelGap = 6;

/** Focus ring pro `:focus-visible` / zvýrazněný fokus, jednotně z primary. */
export const focusRing = '0 0 0 3px rgba(252,79,0,0.25)';

export const animation = {
  duration: 180,
  easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
  hover: '0.12s ease',
} as const;

/**
 * Výchozí z-index škála. Skutečné hodnoty čtou komponenty z CSS proměnných
 * `--sm-ui-z-overlay`, `--sm-ui-z-popover`, `--sm-ui-z-toast`; tyto konstanty
 * jsou jejich fallbacky.
 *
 * Vnořené overlaye (Modal v Draweru, Select v Modalu…) dostávají z-index
 * `rodič + 1`, takže kit může nad základ vystoupat o počet současně otevřených
 * vrstev. Vlastní vrstvy nad kitem (mimo toasty) umisťujte nad `popover + 20`.
 */
export const Z_INDEX = {
  overlay: 99998,
  popover: 99999,
  toast: 100050,
} as const;

export type ZIndexKind = keyof typeof Z_INDEX;

const Z_VARS: Record<ZIndexKind, string> = {
  overlay: '--sm-ui-z-overlay',
  popover: '--sm-ui-z-popover',
  toast: '--sm-ui-z-toast',
};

/** Přečte z-index základ z CSS proměnné (fallback `Z_INDEX`). */
export function getZIndexBase(kind: ZIndexKind): number {
  if (typeof window === 'undefined' || typeof getComputedStyle !== 'function') return Z_INDEX[kind];
  const raw = getComputedStyle(document.documentElement).getPropertyValue(Z_VARS[kind]).trim();
  const parsed = parseInt(raw, 10);
  return Number.isFinite(parsed) ? parsed : Z_INDEX[kind];
}

export const tokens = {
  colors,
  theme: themeTokens,
  glass,
  shadows,
  radius,
  fonts,
  fieldLabel,
  fieldLabelGap,
  controlHeight,
  controlFontSize,
  controlPaddingX,
  controlIconSize,
  focusRing,
  animation,
  zIndex: Z_INDEX,
} as const;
