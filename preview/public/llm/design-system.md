# SMWORKS UI KIT — Design System

## Barvy

### Primární
| Token | Hodnota | Použití |
|-------|---------|---------|
| Primary | `#FC4F00` | Hlavní akcentová barva, tlačítka, aktivní stavy |
| Primary Hover | `#FF6D2A` | Hover stav primární barvy |
| Primary Alpha | `rgba(246,84,14,0.8)` | Badge pozadí (`brand` / `default`) |
| Info | `#2D7FF9` | Badge info, grafy |
| Warning | `#F5A623` | Badge / Toast warning |

### Neutrální – Dark mode
| Token | Hodnota | Použití |
|-------|---------|---------|
| Background | `#1a1a1a` | Hlavní pozadí aplikace |
| Surface | `rgba(24,24,24,0.95)` | Karty, dropdowny, modály |
| Surface Glass | `rgba(24,24,24,0.8)` | Spotlight, glass efekty |
| Text Primary | `#ffffff` | Hlavní text |
| Text Secondary | `#eaeaea` | Tělo textu |
| Text Muted | `#888888` | Placeholdery, sekundární info |
| Border | `rgba(255,255,255,0.1)` | Okraje komponent |
| Divider | `rgba(255,255,255,0.08)` | Oddělovací čáry |
| Hover | `rgba(255,255,255,0.06)` | Hover pozadí položek |

### Neutrální – Light mode
| Token | Hodnota | Použití |
|-------|---------|---------|
| Background | `#ffffff` | Hlavní pozadí aplikace |
| Surface | `rgba(255,255,255,0.95)` | Karty, dropdowny, modály |
| Surface Glass | `rgba(255,255,255,0.8)` | Spotlight, glass efekty |
| Text Primary | `#1a1a1a` | Hlavní text |
| Text Secondary | `#333333` | Tělo textu |
| Text Muted | `#999999` | Placeholdery, sekundární info |
| Border | `rgba(0,0,0,0.08)` | Okraje komponent |
| Divider | `rgba(0,0,0,0.06)` | Oddělovací čáry |
| Hover | `rgba(0,0,0,0.04)` | Hover pozadí položek |

### Sémantické
| Token | Hodnota | Použití |
|-------|---------|---------|
| Error | `#EF3838` | Chybové stavy, danger akce |
| Success | `#00A205` | Úspěšné stavy |

---

## Typografie

### Font families
| Rodina | Použití |
|--------|---------|
| `'Zalando Sans', sans-serif` | Tělo textu, inputy, popisky |
| `'Zalando Sans Expanded', sans-serif` | Nadpisy (h1–h6), labely, badge, category headers |

### Škála
| Prvek | Velikost | Váha | Další |
|-------|----------|------|-------|
| Category label | `10px` | 400 | `text-transform: uppercase`, `letter-spacing: 0.06em` |
| Badge | `10px` | 400 | `text-transform: uppercase` (Expanded) |
| Small body | `12px` | 400 | Popisy, sekundární text |
| Body | `14px` | 400–500 | Výchozí velikost textu |
| Ovládací prvky | `12 / 13 / 14 / 16px` | 400 | xs / sm / md / lg, stejně pro tlačítka i pole (`controlFontSize`) |
| Title | `18px` | 600 | Záhlaví modálů, sekcí |

### Dostupné váhy
200 (ExtraLight), 300 (Light), 400 (Regular), 500 (Medium), 600 (SemiBold), 700 (Bold), 900 (Black)

### Fonty jako CSS proměnné
Komponenty používají `var(--sm-ui-font, 'Zalando Sans', sans-serif)` a
`var(--sm-ui-font-display, 'Zalando Sans Expanded', sans-serif)` (konstanty `fonts.body` / `fonts.heading`
z `src/tokens.ts`). Nikdy nepiš název fontu natvrdo. V SVG dávej font přes `style={{ fontFamily }}`,
atribut `fontFamily` CSS proměnnou nevyhodnotí.

---

## Ovládací prvky (výšky)

Jedna škála pro všechny ovládací prvky (`controlHeight` v `src/tokens.ts`):

| Velikost | Výška | Písmo | Padding X | Ikona |
|----------|-------|-------|-----------|-------|
| `xs` | `28px` | `12px` | `8px` | `14px` |
| `sm` | `32px` | `13px` | `10px` | `14px` |
| `md` (výchozí) | `36px` | `14px` | `12px` | `16px` |
| `lg` | `40px` | `16px` | `14px` | `18px` |

Pravidla:
- pevná `height` + `box-sizing: border-box` + vždy `1px` rámeček (u variant bez rámečku `transparent`),
- obsah svisle centrovaný flexem (`align-items: center`), `line-height` explicitně (ne `normal`),
- čtvercové tlačítko s ikonou: šířka = výška,
- mezera popisek-pole `6px` u všech polí (`fieldLabelGap`),
- focus ring jednotně `0 0 0 3px rgba(252,79,0,0.25)` (`focusRing`) přes `:focus-visible`,
- na dotykových zařízeních kit globálně zvedne písmo polí s třídou `sm-ui-input` na 16px (zoom v iOS Safari).

---

## Glass efekt

Glassmorphismus se používá pro overlay komponenty a sticky prvky.

```css
background-color: rgba(24, 24, 24, 0.8);   /* dark */
background-color: rgba(255, 255, 255, 0.8); /* light */
backdrop-filter: blur(20px);
-webkit-backdrop-filter: blur(20px);
border: 1px solid rgba(255, 255, 255, 0.1); /* dark */
border: 1px solid rgba(0, 0, 0, 0.08);      /* light */
```

### Kde se používá
- **Sticky top bar** – `rgba(26,26,26,0.7)` / `rgba(255,255,255,0.7)` + `blur(20px)`
- **Modal** – `rgba(24,24,24,0.97)` + `blur(20px)`
- **DropdownMenu** – `rgba(24,24,24,0.95)` + `blur(20px)`
- **Spotlight** – `rgba(24,24,24,0.8)` + `blur(20px)`
- **Toast** – `rgba(24,24,24,0.95)` + `blur(20px)` jako dropdown, 1px rámeček v barvě varianty a tónovaný box ikony

---

## Stíny

| Úroveň | Dark | Light |
|---------|------|-------|
| Elevated (dropdown, spotlight) | `0 12px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04) inset` | `0 12px 40px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.03) inset` |
| High (modal) | `0 24px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.04) inset` | `0 24px 60px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.03) inset` |

---

## Border radius

| Prvek | Hodnota |
|-------|---------|
| Tag | `4px` |
| Kbd badge | `6px` |
| Dropdown item, button | `6–8px` |
| Input, spotlight item | `8px` |
| Badge | `12px` |
| Dropdown, card | `12px` |
| Modal, spotlight | `16px` |

---

## Animace

| Vlastnost | Hodnota |
|-----------|---------|
| Duration | `180ms` |
| Easing | `cubic-bezier(0.16, 1, 0.3, 1)` |
| Hover transition | `0.12s ease` |
| Pattern | Scale (0.95→1) + opacity (0→1) pro otevření |

### State machine
Všechny overlay komponenty (Modal, DropdownMenu, Spotlight) používají:
```
idle → opening → open → closing → idle
```

---

## Token pattern

Každá komponenta definuje inline design tokens:

```typescript
const tokens = {
  dark: {
    background: '...',
    text: '...',
    border: '...',
  },
  light: {
    background: '...',
    text: '...',
    border: '...',
  },
} as const;

// V komponentě:
const theme = useTheme();
const t = tokens[theme];
```

---

## Detekce tématu

- Atribut `data-theme="dark"` nebo `data-theme="light"` na `<html>` nebo `<body>`
- Fallback: `prefers-color-scheme: dark` media query
- Hook `useTheme()` naslouchá změnám přes `MutationObserver` + `matchMedia`
- Výchozí hodnota: `'light'`

---

## Vrstvení (z-index) a overlay stack

Overlay komponenty čerpají z-index z CSS proměnných, takže aplikace může vrstvení
přenastavit globálně (a skládat vlastní overlaye deterministicky bez magic numbers).

| Proměnná | Výchozí (fallback) | Použití |
|----------|--------------------|---------|
| `--sm-ui-z-overlay` | `99998` | Backdrop overlaye: Modal, Drawer, Sheet, Spotlight, CommandMenu, ConfirmDialog |
| `--sm-ui-z-popover` | `99999` | Plovoucí prvky: DropdownMenu, Popover, Tooltip, Select/Combobox/DatePicker/ColorPicker/PhoneInput dropdown |
| `--sm-ui-z-toast` | `100050` | Toasty, vždy nad overlayi kitu |
| `--sm-ui-z-navbar` | `1000` | `Navbar sticky` (pod overlayi kitu) |

```css
/* Přenastavení vrstvení v aplikaci */
:root {
  --sm-ui-z-overlay: 1000;
  --sm-ui-z-popover: 1100;
  --sm-ui-z-toast: 1200;
}
```

Všechny overlaye sdílejí jeden stack (`src/hooks/useOverlayStack.ts`, hook `useOverlay`):

- vnořený overlay dostane `z-index rodiče + 1`; nový modální overlay jde nad vše právě otevřené,
  takže kit může nad základ vystoupat o počet současně otevřených vrstev,
- Escape zavře jen nejvyšší overlay (Select v Modalu se zavře první, Modal zůstane),
- outside-click rodiče ignoruje kliky do portálů potomků (Select v Popoveru / Sheetu),
- vlastní vrstva aplikace se zaregistruje přes `useOverlay({ open, kind, onEscape, getNodes })`
  a obalí obsah `OverlayContext.Provider`; stav stacku vrací `useOverlayState()`.

`Modal`, `Drawer`, `Sheet` a `ConfirmDialog` přijímají prop `zIndex?: number` pro override jedné instance.
JS konstanty: `Z_INDEX`, `getZIndexBase(kind)` z `src/tokens.ts`.

### Focus a pohyb

- `Modal`, `Drawer`, `Sheet` používají `useFocusTrap` (Tab cyklí uvnitř, skryté prvky se přeskakují,
  po zavření se fokus vrací na původní prvek; `initialFocus: 'container' | 'first' | ref`).
- `useReducedMotion()` vrací `prefers-reduced-motion`; overlaye pak animace vynechají (`duration = 0`).

---

## Placeholder

Nativní `<input>` / `<textarea>` nejde placeholderem obarvit inline stylem. Kit jednou injektuje pravidlo
`.sm-ui-input::placeholder { color: var(--sm-ui-placeholder) }` (`src/utils/placeholderStyle.ts`) a každé pole
nastaví proměnnou inline z tokenu `placeholder` (`#888888` light / `#ACACAC` dark). Nová pole s placeholderem
použijí `className={PLACEHOLDER_CLASS}` + `...placeholderVar(t.placeholder)`.

---

## Exportované tokeny

`src/tokens.ts` exportuje `tokens` (colors, theme, glass, shadows, radius, fonts, fieldLabel, animation, zIndex),
`Z_INDEX` a `getZIndexBase()`. Komponenty dál používají lokální `const tokens = { dark, light }`; sdílený modul
slouží konzumentům (Tailwind config, vlastní glass prvky) a `FieldLabel` komponentě.

---

## Ikony

- Knihovna: `@phosphor-icons/react` (peer dependency)
- Výchozí velikost v komponentách: `16px`
- Váha: `regular` (výchozí) nebo `bold` pro důraz
