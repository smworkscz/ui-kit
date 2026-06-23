# ui-kit — zapracovaný feedback (2026-06-23)

Reakce na dva podklady:

- **Projektovník** — `checkpoint/docs/ui-kit-feedback.md`
- **Toolbox** — `toolbox/docs/ui-kit-issues/2026-06-23-audit-handoff.md`

Vše je implementováno ve zdroji `@smworks-cz/ui-kit` (aktuální published verze `1.5.1`; změny
vyjdou v nejbližším release). **Žádné breaking changes** — všechny úpravy jsou aditivní a zpětně
kompatibilní, existující použití se chová stejně. Po vydání mohou aplikace odstranit níže uvedené
workaroundy.

LLM dokumentace (`/llm/*.md`) i design systém (z-index sekce) jsou aktualizované.

## Souhrn

| # | Komponenta | Co se změnilo | Zdroj | Status |
|---|-----------|----------------|-------|--------|
| 1 | `Avatar` | `src` (obrázek) + auto fallback na iniciály + `forwardRef` | Projektovník #1, #5 | Hotovo |
| 2 | `Drawer` | přebití paddingu body (`disableBodyPadding`, `bodyStyle`, `bodyClassName`) | Projektovník #2 | Hotovo |
| 3 | `DatePicker` | `size` škáluje i kalendářový popover | Projektovník #3 / Toolbox | Už hotovo dříve |
| 4 | `DatePicker` | programatické otevření (`open` / `defaultOpen` / `onOpenChange`) | Projektovník #4 | Hotovo |
| 5 | `Modal` | velikost `xl` (velký, ne fullscreen) + `maxHeight` + `zIndex` | Projektovník #6 | Hotovo |
| 6 | Overlaye | z-index přes CSS proměnné + `zIndex` prop na `Modal`/`Drawer` | Projektovník #7 | Hotovo |
| 7 | `NumberInput` | `fullWidth` | Projektovník #8 | Hotovo |
| 8 | `ConfirmDialog` | imperativní `useConfirm()` + `ConfirmProvider` | Projektovník #9 | Hotovo |
| 9 | `Badge` | sémantické varianty `variant` + `color` override | Toolbox #1 | Hotovo |
| 10 | `Select` | `required` (hvězdička) + `SelectGroup` | Toolbox #2 | Hotovo |
| 11 | `Button` | varianta `danger-outline` | Toolbox #3 | Hotovo |
| — | `DatePicker` | bonus: srovnání výšky s ostatními inputy + opravený výběr času | tato session | Hotovo |

---

## 1. `Avatar` — obrázek + fallback + forwardRef (Projektovník #1, #5)

Nový prop `src`. Když je zadán a obrázek se načte, vykreslí se místo iniciál; při chybě načtení
(`onError`) nebo prázdném `src` spadne automaticky zpět na iniciály. Komponenta je nově
`forwardRef` na kořenový element.

```tsx
<Avatar initials="JN" src="/uploads/jana.jpg" size="md" />   // obrázek, fallback na "JN"
<Avatar initials="DC" />                                      // jen iniciály (beze změny)
```

**Konzument může:**
- smazat wrapper `Components/shared/UserAvatar.tsx` (img + fallback řešil ručně),
- použít `<Avatar>` přímo jako trigger pro `Tooltip` / `Popover` bez obalování do `<span>` (ref už projde).

---

## 2. `Drawer` — přebití paddingu body (Projektovník #2)

Tělo `Drawer`u mělo natvrdo `padding: 20px 24px`. Nové propy:

- `disableBodyPadding?: boolean` — vypne výchozí padding těla,
- `bodyStyle?: React.CSSProperties`, `bodyClassName?: string` — vlastní styly/třída scrollovací oblasti.

```tsx
<Drawer open={open} onClose={close} disableBodyPadding>
  <nav>{/* edge-to-edge layout */}</nav>
</Drawer>
```

**Konzument může:** smazat vlastní `Components/shared/MobileNavDrawer.tsx` a používat `Drawer` s `disableBodyPadding`.

---

## 3. `DatePicker` — `size` škáluje popover (Projektovník #3, Toolbox „už evidováno")

Už vyřešeno dříve (commit `be4f089`, po verzi 1.5.0). `size` (`sm` / `md` / `lg`) řídí šířku
popoveru i velikost buněk a fontů (sm 280px, md 320px, lg 380px). **Žádná akce na straně kitu** —
ověřte po upgradu; instance s `size="sm"` budou mít i kompaktní kalendář.

---

## 4. `DatePicker` — programatické otevření (Projektovník #4)

Nové propy pro řízení otevření popoveru:

- `open?: boolean` — řízený (controlled) stav,
- `defaultOpen?: boolean` — výchozí stav pro neřízené použití,
- `onOpenChange?: (open: boolean) => void`.

```tsx
// "po vybrání Od automaticky otevři kalendář Do"
<DatePicker open={doOpen} onOpenChange={setDoOpen} value={odDo} onChange={...} mode="range" />
```

**Konzument může:** odstranit DOM hack (`querySelector('input') + focus() + click()`) v
`Components/resources/AllocationModal.tsx`.

---

## 5. `Modal` — velký režim + výška + z-index (Projektovník #6)

- nová velikost `size="xl"` (1080px / 90vh) — velký, ale ne fullscreen,
- `maxHeight?: number | string` — explicitní max výška karty (tělo nad ní scrolluje),
- `zIndex?: number` — override vrstvení jedné instance (viz #6).

```tsx
<Modal open={open} onClose={close} size="xl" title="Detail">…</Modal>
<Modal open={open} onClose={close} width={1280} maxHeight="90vh">…</Modal>
```

**Konzument může:** nahradit vlastní portal `Components/feedback/BigModal.tsx` standardním `Modal`em.

---

## 6. Overlaye — z-index přes CSS proměnné (Projektovník #7)

Overlay komponenty čerpají z-index z CSS proměnných (výchozí hodnoty = původní, takže beze změny chování):

| Proměnná | Výchozí | Komponenty |
|----------|---------|-----------|
| `--sm-ui-z-overlay` | `99998` | Modal, Drawer, Sheet, Spotlight, CommandMenu |
| `--sm-ui-z-popover` | `99999` | DropdownMenu, Popover, Tooltip, Select, Combobox, DatePicker, ColorPicker, PhoneInput, Toast |

```css
/* Aplikace si vrstvení přenastaví globálně a skládá vlastní overlaye nad/pod kit */
:root { --sm-ui-z-overlay: 1000; --sm-ui-z-popover: 1100; }
```

`Modal` a `Drawer` navíc berou `zIndex?: number` pro jednu instanci.

**Konzument může:** opustit ručně udržovanou z-index škálu (magic numbery 100000+) a řídit vrstvení deterministicky přes proměnné.

Pozn.: vnořené submenu v `DropdownMenu` zůstává natvrdo `100000` (musí být nad rodičovským menu) — proměnné nereaguje. Relevantní jen pokud byste `--sm-ui-z-popover` zvedli na >= 100000.

---

## 7. `NumberInput` — `fullWidth` (Projektovník #8)

Nový prop `fullWidth?: boolean` (parita s `Input` / `Button`), funguje pro `default` i `compact` variantu.

```tsx
<NumberInput value={qty} onChange={setQty} fullWidth />
```

**Konzument může:** odstranit `className="w-full"` workaround v `AllocationModal`.

---

## 8. `ConfirmDialog` — imperativní `useConfirm()` (Projektovník #9)

Vedle deklarativního `ConfirmDialog` (beze změny) je nově imperativní API:

```tsx
// 1. jednou v kořeni (vedle ToasterProvider)
<ConfirmProvider><App /></ConfirmProvider>

// 2. kdekoli
const confirm = useConfirm();
const ok = await confirm({ title: 'Smazat X?', variant: 'danger', confirmLabel: 'Smazat' });
if (ok) await deleteX();
```

`confirm(options)` vrací `Promise<boolean>` (true = potvrzeno). `ConfirmOptions`:
`{ title, description?, confirmLabel?, cancelLabel?, variant? }`.

**Konzument může:** nahradit vlastní `Components/shared/ConfirmProvider.tsx` tímto z kitu.

---

## 9. `Badge` — sémantické varianty (Toolbox #1)

`Badge` má nově `variant` a `color`:

- `variant?: 'default' | 'success' | 'info' | 'warning' | 'danger'` — `default` = původní oranžová (beze změny),
- `color?: string` — override barvy pozadí.

Barvy jsou sladěné s paletou kitu (success `#00A205`, danger `#EF3838`, warning `#F5A623`, info modrá).

```tsx
<Badge label="Schváleno" variant="success" />
<Badge label="Zamítnuto" variant="danger" />
<Badge label="NEW" />                          // beze změny (oranžová)
```

**Konzument může:**
- smazat shim `resources/js/utils/badgeVariant.ts` a přepsat `style={badgeVariantStyle('warning')}` → `variant="warning"`,
- nahradit ruční status-pill `<span>` v `Ideas.tsx:59` a `MyIdeas.tsx:44` za `<Badge variant>`.

Pozn.: `color` přepisuje jen **pozadí**, text zůstává bílý — pro vlastní barvu volte tmavší odstín. Pro standardní stavy použijte `variant`.

---

## 10. `Select` — `required` (Toolbox #2)

`SelectProps` i `SelectGroupProps` mají nově `required?: boolean` — vykreslí hvězdičku u popisku,
stejnou sémantikou jako `Input` / `FormField` (`#EF3838`).

```tsx
<Select label="Země" required options={…} value={v} onChange={setV} />
```

**Konzument může:** opustit ruční `<label>` nad povinnými selecty a používat vestavěný `label` + `required`.

---

## 11. `Button` — `danger-outline` (Toolbox #3)

Doplněna varianta `variant="danger-outline"` (průhledné pozadí, červený okraj + červený text).
Bod byl v podkladu označen jako „k uvážení / lze zamítnout" — implementováno jako aditivní varianta,
protože odstraní workaround a je zpětně kompatibilní.

```tsx
<Button variant="danger-outline" onClick={remove}>Smazat</Button>
```

**Konzument může:** nahradit inline `style={{ color: '#EF3838' }}` nad `variant="outline"` v
`ManageAnalyticsModal.tsx:191`.

---

## Bonus (stejný release): `DatePicker` výška + výběr času

Mimo feedback dokumenty, ze stejné session a pro stejný release:

- **Výška triggeru** — `DatePicker` byl v hostitelských aplikacích s globálním `line-height`
  (např. reset na `1.5`) vyšší než `Select` / `Input`. Hodnota se renderovala v `display:block`
  divu, jehož řádkový box dědil `line-height`. Opraveno (flex kontejner jako u `Select`) — výšky
  jsou nyní shodné.
- **Výběr času** (`showTime`) — pole pro hodiny/minuty šlo zadávat špatně (controlled input se
  přepisoval při každém stisku). Nově plynulé psaní, clamp hodiny `0-23` / minuty `0-59`, krokování
  šipkami nahoru/dolů, potvrzení Enterem.

---

## Co nebylo potřeba / mimo rozsah

- Žádný bod nebyl zamítnut.
- Položky z Toolboxu v sekci „Mimo rozsah" (ruční `<button>` → `IconButton`, hardcoded hex → tokeny,
  `window.confirm()` → `ConfirmDialog`, atd.) jsou consumer-side úklid — kit pro ně už komponenty má,
  na straně kitu není co měnit.
