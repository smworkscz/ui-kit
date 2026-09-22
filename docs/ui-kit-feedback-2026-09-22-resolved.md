# ui-kit - zapracovaný feedback (2026-09-22 a 2026-09-23)

Reakce na čtyři podklady, všechny proti verzi `1.6.0`:

- **Projektovník** - `2026-09-22-audit-handoff.md` (sekce A až M)
- **Toolbox** - `docs/ui-kit-issues/2026-09-22-audit-handoff.md` (body 1 až 15) a handoff z 2026-09-23 (UK-020, UK-021)
- **SamHub** - `ui-kit-to-be-fixed_samhub.md` (body 1 až 18 plus dva nečíslované: `NumberInput helperText`, `Tooltip content={undefined}`)

Vše je implementováno ve zdroji `@smworks-cz/ui-kit` a vyjde jako **1.7.0** (GitHub release -> GitHub Action -> npm).
Změny jsou aditivní; těch několik úprav výchozího chování a jedna změna typů jsou v sekci
"Na co si dát pozor při upgradu". Tento soubor dostávají všechny tři aplikace stejný, takže vidí i změny,
které vznesla jiná aplikace (často se hodí i jim). Zkratky zdrojů: **P** = Projektovník, **T** = Toolbox,
**S** = SamHub, za pomlčkou je bod z původního handoffu (např. P-A1, T-7, S-16, T-UK-020).

Aktualizované jsou LLM docs (`https://ui.smworks.cz/llm/all.md`, per komponenta `/llm/{component}.md`),
README (z-index, tokeny, testování) a `preview/DESIGN_SYSTEM.md`. Anglické release notes:
`docs/release-notes-1.7.0.md` v repu kitu. Každý nový prop má český JSDoc s `@default` a ukázku v preview.

## Postup pro aplikaci

1. `yarn add @smworks-cz/ui-kit@1.7.0` (před vydáním přes yalc).
2. Projít sekci "Na co si dát pozor při upgradu" (typy Select / Combobox / NumberInput, `Button secondary`,
   toasty nad overlayi, nový vzhled Toastu).
3. Podle mapování na konci souboru odstranit vlastní workaroundy z původního handoffu.
4. V handoffu aplikace přepnout položky na "vyřešeno v 1.7.0".

## Souhrn

| # | Oblast | Co se změnilo | Zdroj | Status |
|---|--------|---------------|-------|--------|
| 1 | Overlay stack | společný stack: Escape jen pro vrchní overlay, outside-click ignoruje vnořené portály, z-index vnořených overlayů, `useOverlayState()`, z-index tokeny, focus trap, reduced motion | P-A4, P-G3, P-K1, P-K3, P-K4, P-E3, T-2, T-13 | Hotovo |
| 2 | `Popover` | collision (flip + shift + clamp), řízené `open`, `align`, `offset`, `padding`, `closeOnClickInside`, `content(close)`, skládání `onClick` triggeru | P-A1, P-A2, P-A3, P-B1, P-C2, T-5 | Hotovo |
| 3 | `Tooltip` | prázdný `content` = bez bubliny, obalí komponentu bez refu, nad overlayem, `role="tooltip"` | S (Tooltip), P-H, T-12 | Hotovo |
| 4 | `DropdownMenu` | `top-left` / `top-right`, `autoFlip`, řízené `open`, ReactNode `label` / `shortcut`, `suffix`, `unstyled`, trigger s vlastním `onClick` | P-C1, P-C2, P-C3, T-5 | Hotovo |
| 5 | `Modal` | `disableBodyPadding` / `bodyStyle` / `bodyClassName`, `fullscreenBelow`, `initialFocus`, focus trap bez skrytých prvků, bez prázdného headeru | P-E1, P-E2, P-E3, P-E5, T-13 | Hotovo |
| 6 | `Drawer`, `Sheet` | `variant="floating"`, focus trap + návrat fokusu, `closeOnEscape`, `initialFocus`, body props a `zIndex` na Sheetu | P-H (Drawer), T-2, T-13 | Hotovo |
| 7 | `ConfirmDialog` / `useConfirm` | ReactNode `description`, `content` slot + `confirmDisabled`, `zIndex`, `closeOnOverlay`, `closeOnEscape`, `dismissable`, nad Drawerem bez propu | S-12, P-E4, T-2 | Hotovo |
| 8 | `Select` | `size`, optgroupy, hodnoty `string \| number`, typované `onChange`, `forwardRef` + `onOpenChange`, dropdown roste do obsahu | P-G1, P-G2, P-G4, T-7, S-18 | Hotovo |
| 9 | `Combobox` | `filterOption`, reset filtru při otevření, `loading` neblokuje psaní, `onInputChange` i při resetu, extra pole v option, `fullWidth` | P-D1 až P-D4, T-7, T-UK-021 | Hotovo |
| 10 | `Input`, `Textarea` | barva placeholderu z tokenů, přepínač hesla jako `<button>`, `variant="inline"` + `onCommit` | T-1, T-14, S-2, P-H (Input) | Hotovo |
| 11 | `NumberInput` | `allowEmpty` + `value: number \| null`, blur neořezává na `min`, `helperText`, `required`, `placeholder`, `variant="inline"`, `onCommit`, šipky | S-15, S (helperText), P-H, T-14 | Hotovo |
| 12 | `Switch`, `Checkbox`, `Radio` | nativní atributy (`name`, `value`, `id`, `aria-*`, `data-*`), `RadioGroup` šipky + `name`, `helperText` u volby, `Checkbox block` | P-F, T-11, S-5, P-H (Checkbox) | Hotovo |
| 13 | `Slider`, `FileUpload` | `onChangeEnd`; `maxSize` odmítne jen vadný soubor, `onReject`, `dedupe` | P-H | Hotovo |
| 14 | `Button`, `IconButton`, `Link` | `fullWidth` ve flex řádku, ikona jako potomek v řádku, `secondary` s pozadím; `IconButton active` + `forwardRef`; `Link variant` | T-3, S-16, P-H, T-12 | Hotovo |
| 15 | `Badge` | `variant="brand"` / `"neutral"`, `size`, `uppercase`, `icon`, `dot`, `color` / `textColor` jako `{ light, dark }`, nativní atributy | S-3, S-7, T-9, T-12 | Hotovo |
| 16 | `Card`, `Table` / `DataGrid`, `EmptyState` | `headerActions`, header při `padding="none"`; `bordered`; `size` škáluje ikonu | S-4, S-13, S-10 | Hotovo |
| 17 | `Accordion`, `Timeline`, `Calendar`, `LineChart` | ReactNode obsah, řízený Accordion, výška `auto`; `Timeline meta` / `content` / `variant="section"`; `Calendar size`; levý okraj grafu | T-8, T-10, P-B2, S-17 | Hotovo |
| 18 | `SidebarItem`, `AppSidebar`, `Breadcrumb` | oprava disabled barvy, `href` / `as`, `size`, collapsed tooltip + flyout; `AppSidebar floating` + `collapsible`; `Breadcrumb linkComponent` | S-1, T-6, P-H, S-11 | Hotovo |
| 19 | `Spotlight`, `CommandMenu` | Enter vybere první výsledek bez šipky, `role="dialog"` + `aria-modal` | S-8, S-9 | Hotovo |
| 20 | `Toast` | varianta `warning`, vrstva nad overlayi, kompaktní redesign, ReactNode `content` (nepovinný), oprava sbaleného stacku | S-6, P-H, P-K4, interní | Hotovo |
| 21 | `DragList` | `size="sm"` (hustota řádků), `onExpandedChange` | T-UK-020 | Hotovo |
| 22 | Hooky, tokeny, DX, docs | `useTheme` guard + správná první hodnota, exportované `tokens`, `FieldLabel`, `data-*` průchod, LLM docs kompletní | T-4, S-14, P-L, P-K5, T-12, P-M | Hotovo |
| - | Tailwind preset, generování docs z d.ts, Modal `pointer-events` | viz "Co nebylo potřeba / mimo rozsah" | P-L, P-M, P-K2, T-15 | Mimo rozsah |

---

## 1. Overlay stack a z-index (P-A4, P-G3, P-K1, P-K3, P-K4, P-E3, T-2, T-13)

Všechny překryvy kitu (Modal, Drawer, Sheet, ConfirmDialog, Popover, Tooltip, DropdownMenu, Spotlight,
CommandMenu a dropdowny Select / Combobox / DatePicker / ColorPicker / PhoneInput) jsou registrované
v jednom stacku:

- **Escape** zavře jen nejvyšší otevřený overlay (Select v Modalu: první Escape zavře dropdown, druhý modal).
- **Outside-click** rodiče ignoruje kliknutí do portálů potomků, takže `Select` / `Combobox` / `Popover`
  uvnitř `Popover`u, `Sheet`u, `Drawer`u i `Modal`u funguje bez wrapperů.
- **Vrstvení:** vnořený overlay dostane `z-index rodiče + 1`; nový modální overlay (ConfirmDialog z Draweru)
  jde vždy nad všechno otevřené. Ruční `zIndex` na `ConfirmDialog` / `Modal` v Draweru už není potřeba.
- **Tokeny:** CSS proměnné `--sm-ui-z-overlay` (99998), `--sm-ui-z-popover` (99999), nově `--sm-ui-z-toast`
  (100050); v JS `Z_INDEX` a `getZIndexBase(kind)`. Škála je popsaná v README a DESIGN_SYSTEM.
- **Hooky:** `useOverlayState()` vrací, zda je otevřený nějaký kit overlay (pro vlastní klávesové zkratky);
  `useOverlay`, `OverlayContext`, `isInsideOverlayTree` jsou exportované pro vlastní overlaye konzumenta.
- **Focus trap:** `Modal`, `Drawer` i `Sheet` drží fokus, přeskakují `display: none` prvky a po zavření vrací
  fokus na trigger; `initialFocus: 'container' | 'first' | ref`. `useFocusTrap` je exportovaný.
- **Reduced motion:** animace overlayů respektují `prefers-reduced-motion` (`useReducedMotion` exportovaný).

```tsx
import { useOverlayState, Z_INDEX } from '@smworks-cz/ui-kit';

const overlayOpen = useOverlayState();          // true = nejaky kit overlay je otevreny
// vlastni vrstva nad kitem: style={{ zIndex: Z_INDEX.popover + 1 }} nebo var(--sm-ui-z-popover)
```

**Konzument může:** smazat vlastní Escape handlery s příznakem "je otevřený modal", ruční `zIndex`
na ConfirmDialogu / Modalu otevřeném z Draweru, `window.confirm()` nahradit `ConfirmDialog`em,
magická z-index čísla nahradit tokeny.

---

## 2. `Popover` (P-A1, P-A2, P-A3, P-B1, P-C2, T-5, T-12)

- **Collision:** `autoFlip` (výchozí `true`) překlopí panel na opačnou stranu, panel se posune tak, aby
  zůstal 4 px uvnitř viewportu v obou osách, pozice se měří z panelu v konečné velikosti (konec
  "zaseknutí na `left: 4px`"). Stejná oprava pokrývá kalendář `DatePicker`u vytékající pod spodní hranu (P-B1).
- **Řízený režim:** `open`, `defaultOpen`, `onOpenChange`.
- `align: 'start' | 'center' | 'end'`, `offset`, `closeOnClickInside`, `disablePadding`, `padding`.
- `content` může být funkce `(close) => ReactNode`.
- Handlery triggeru se skládají s vlastním `onClick` / `onMouseEnter` potomka (nepřepisují ho);
  komponenta bez `forwardRef` se obalí do `display: contents` spanu místo ztráty refu.

```tsx
<Popover open={open} onOpenChange={setOpen} align="end" offset={8}
  content={(close) => <FilterForm onSubmit={() => { apply(); close(); }} />}>
  <Button variant="outline">Filtr</Button>
</Popover>
```

**Konzument může:** smazat ruční popovery a vlastní flip / clamp logiku (Toolbox `Menu.tsx`, 3 ruční
popovery; Projektovník vlastní positioning v A1).

---

## 3. `Tooltip` (S nečíslované, P-H, T-12)

- `content` je nepovinný: `undefined`, `null`, `''` nebo `false` nevykreslí bublinu (vzor "podmíněná nápověda").
- Obalí i komponentu bez `forwardRef`, vykreslí se nad overlayem, ve kterém je, má `role="tooltip"`.
- `mode="cursor"` clampuje obě hrany viewportu (ověřeno, P-H Gantt: migrace na straně konzumenta).

```tsx
<Tooltip content={item.locked ? 'Uzamčeno správcem' : undefined}>
  <IconButton icon={<LockIcon />} />
</Tooltip>
```

---

## 4. `DropdownMenu` (P-C1, P-C2, P-C3, T-5)

- `position` rozšířeno o `'top-left' | 'top-right'`, `autoFlip` (výchozí `true`).
- Řízený režim: `open`, `defaultOpen`, `onOpenChange`.
- ReactNode `label` dostane stejný padding jako text; nové props položky `suffix` (vpravo od labelu)
  a `unstyled` (holý řádek); `shortcut` přijímá ReactNode.
- Přepínání triggeru běží v capture fázi, takže trigger s vlastním `onClick` (i se `stopPropagation`)
  menu pořád otevře. Submenu odvozuje z-index od rodiče místo natvrdo 100000.

---

## 5. `Modal` (P-E1, P-E2, P-E3, P-E5, T-13)

- `disableBodyPadding`, `bodyClassName`, `bodyStyle` (parita s Drawerem).
- `fullscreenBelow: 'sm' | 'md' | 'lg'` vykreslí fullscreen pod breakpointem (640 / 768 / 1024 px).
- `initialFocus: 'container' | 'first' | ref`.
- Oprava: focus trap ignoruje `display: none` prvky, Tab už neuteče, když je poslední fokusovatelný prvek skrytý.
- Oprava: bez `title` a se skrytým zavíracím tlačítkem se header vůbec nevykreslí (lightbox bez chrome).
- P-K2 (`pointer-events` na `body`): kit je nevypíná, jen `overflow: hidden`. Nic k opravě.

---

## 6. `Drawer`, `Sheet` (P-H Drawer, T-2, T-13)

- **Drawer:** `variant: 'edge' | 'floating'` s `floatingOffset` (výchozí 16 px),
  `closeOnEscape`, `initialFocus`; focus trap a návrat fokusu.
- **Sheet:** `closeOnOverlay`, `closeOnEscape`, `initialFocus`, `disableBodyPadding`, `bodyStyle`,
  `bodyClassName`, `zIndex`; focus trap; `Select` uvnitř se vykreslí nad sheetem.

**Konzument může:** smazat ruční floating panel přes `style` override `top/bottom/left/right/borderRadius`
s opsanými barvami (Projektovník `AppLayout.tsx`).

---

## 7. `ConfirmDialog`, `useConfirm` (S-12, P-E4, T-2)

- `description` přijímá ReactNode (seznam položek hromadné akce).
- `content` slot: ReactNode nebo `({ confirm, cancel, setConfirmDisabled }) => ReactNode` a `confirmDisabled`
  pro type-to-confirm.
- `zIndex`, `closeOnOverlay`, `closeOnEscape`, `dismissable` (parita s Modalem); otevřený z Draweru
  se vykreslí nad ním bez propu.
- `ConfirmOptions` u `useConfirm()` přijímají totéž (`description` ReactNode, `content`, `confirmDisabled`, `dismissable`).

```tsx
<ConfirmDialog open={open} variant="danger" title="Smazat projekt?" confirmLabel="Smazat" confirmDisabled
  description={<>Pro potvrzení napište <strong>{slug}</strong>.</>}
  content={({ setConfirmDisabled }) => (
    <Input fullWidth placeholder={slug} onChange={(e) => setConfirmDisabled(e.target.value !== slug)} />
  )}
  onConfirm={remove} onCancel={close} />
```

---

## 8. `Select` (P-G1, P-G2, P-G3, P-G4, T-7, S-18)

- `size: 'sm' | 'md' | 'lg'`.
- Optgroupy: `options` přijímá položky `{ label, options: [...] }`.
- Hodnoty `string | number`; generický typ `V` se odvodí z `options`. `onChange` je typovaný podle
  `multiple` / `clearable`: `(value: V)`, s `clearable` `(value: V | null)`, s `multiple` `(value: V[])`.
- `forwardRef` na trigger (`ref.current.focus()`), `onOpenChange`, `id` (řeší container-scoped focus tracking, P-G4).
- Dropdown roste do obsahu (min. šířka = pole, max. = viewport), dlouhé popisky se zalamují místo ořezu,
  položky mají `title`.
- Funguje uvnitř `Popover`u, `Sheet`u a `Modal`u; Escape zavře jen dropdown.

```tsx
const [status, setStatus] = useState<'new' | 'won'>('new');
<Select options={[{ value: 'new', label: 'Nový' }, { value: 'won', label: 'Vyhráno' }]} value={status} onChange={setStatus} />

<Select multiple value={ids} onChange={setIds} options={opts} />        // onChange(value: V[])
<Select clearable value={id} onChange={setId} options={opts} />         // onChange(value: V | null)
```

**Konzument může:** smazat casty `onChange={(v: any) => ...}` (Toolbox ~56 castů, `PeriodFilter.tsx`),
wrappery pro Select v Popoveru / Sheetu, ruční šířku dropdownu (SamHub 18).

---

## 9. `Combobox` (P-D1, P-D2, P-D3, P-D4, T-7, T-UK-021)

- `filterOption: boolean | (input, option) => boolean`; `false` vypne klientský filtr pro server-side search.
- Oprava: filtr se resetuje při otevření; předvyplněný text vybrané položky už neschová ostatní položky.
- Oprava: `loading` jen zobrazí spinner, input zůstává editovatelný (žádné zahozené klávesy).
- `onInputChange` se volá i tehdy, když kit text sám resetuje (blur, výběr, outside-click).
- `ComboboxOption` dovoluje libovolná další pole pro `renderOption` / `filterOption`; hodnoty
  `string | number`; stejná pravidla typů jako `Select`.
- `id` prop. `fullWidth` (T-UK-021): kořen je `display: flex; width: 100%` jako u `Input`u, pole vyplní
  flex sloupec i modal místo smrsknutí na šířku placeholderu, rozbalený seznam drží šířku pole.
  `style` / `className` na kořeni kit měl už v 1.6.0.

```tsx
<Combobox fullWidth label="Oddělení" options={departments} value={dept} onChange={setDept}
  filterOption={false} onInputChange={searchOnServer} loading={loading} />
```

**Konzument může:** smazat wrappery `[&>div]:flex! [&>div]:w-full` (Toolbox `NovyProcesModal.tsx`,
`Procesy/Upravit.tsx`) a vlastní filtrování mimo kit (Projektovník D1, feedback #54).

---

## 10. `Input`, `Textarea` (T-1, T-14, S-2, P-H Input)

- Oprava: barva placeholderu všech nativních inputů (Input, Textarea, NumberInput, PhoneInput, hledací
  pole Select / Combobox / Spotlight / CommandMenu) sleduje tokeny (`#888888` light, `#ACACAC` dark)
  přes jedno injektované pravidlo scopované na třídu `sm-ui-input`. Konzument může smazat globální
  `::placeholder` override (Toolbox `app.css`).
- Oprava: přepínač hesla a clear jsou skutečné `<button>` dostupné z klávesnice (`aria-pressed` na přepínači).
- `variant: 'inline'` (bez rámečku v klidu, rámeček na hover / focus) a `onCommit` (blur / Enter,
  jen když se hodnota změnila) pro editaci v buňce.
- **Textarea:** `variant: 'inline'` a `onCommit` (blur / Ctrl+Enter); inline varianta nerezervuje prázdný
  spodní řádek pro helper text. Výchozí varianta beze změny.
- Clear ikona je uvnitř wrapperu pole (ověřeno, P-H); pro plnou šířku použijte `fullWidth`.

---

## 11. `NumberInput` (S-15, S nečíslované, P-H, T-14)

- `allowEmpty`: hodnota může být `null`, vymazání pole volá `onChange(null)` a blur ho nechá prázdné.
  Props jsou union: s `allowEmpty` je `value` / `onChange` `number | null`.
- Oprava: blur už nenahrazuje napsanou `0` nebo prázdné pole hodnotou `min`; mimo rozsah se ořezává až
  na blur, ne při každém stisku (napsat "50" s `min={10}` funguje).
- `helperText`, `required`, `placeholder`, `variant: 'inline'`, `onCommit`, `id`, `name`; ArrowUp / ArrowDown krokují.

```tsx
<NumberInput allowEmpty value={capacity} onChange={setCapacity} min={0} max={1} step={0.1} helperText="Prázdné = není nastaveno" />
```

**Konzument může:** smazat plain `Input` s ručním parsováním (Projektovník `CapacityField.tsx`) a
workaround na ořez při blur (SamHub 15).

---

## 12. `Switch`, `Checkbox`, `Radio` (P-F, T-11, S-5, P-H Checkbox, P-K5)

- Nativní atributy procházejí na input: `name`, `value`, `id`, `aria-label`, `aria-labelledby`, `data-*`.
- **Radio:** `name`, `helperText`; `RadioGroupOption.helperText` (vysvětlivka u volby); `RadioGroup.name`
  (auto-generované); šipky nahoru / dolů / vlevo / vpravo přepínají volbu ve skupině.
- **Checkbox:** `block` vykreslí kořen jako `display: flex; width: fit-content`, takže checkboxy pod sebou
  neplavou do řádku bez wrapperu. Bez propu zůstává inline-flex (žádná změna layoutu).

---

## 13. `Slider`, `FileUpload` (P-H)

- **Slider:** `onChangeEnd` se volá jednou po puštění myši (konec debounce + draft stavu).
- **FileUpload:** `maxSize` odmítne jen soubory nad limit, zbytek dávky projde; `onReject(rejected)`
  s důvodem `'size' | 'duplicate'`; `dedupe` (výchozí `true`) v `multiple` podle jména, velikosti a
  `lastModified`. `helperText` a `buttonLabel` jsou v LLM docs.

---

## 14. `Button`, `IconButton`, `Link` (T-3, S-16, P-H, T-12)

- **Button:** `fullWidth` používá `flex: 1 1 auto; min-width: 0` místo `flexShrink: 0`, takže vyplní flex
  řádek bez přetečení. Ikona jako potomek zůstane na jednom řádku s textem. `secondary` má jemně tónované
  pozadí, aby šel rozeznat od holého textu (změna vzhledu, viz upgrade).
- **IconButton:** `active` (toggle v toolbaru, `aria-pressed`), `type`, `forwardRef`, všechny nativní
  atributy tlačítka.
- **Link:** `variant: 'primary' | 'muted'`.

**Konzument může:** smazat kopii IconButtonu (Projektovník `RichTextEditor.tsx`), wrapper pro
`fullWidth` ve flex řádku (Toolbox `GenerateTestDocumentModal.tsx`), vlastní `<a>` pro primary pill.

---

## 15. `Badge` (S-3, S-7, T-9, T-12)

- `variant: 'brand'` (explicitní jméno pro oranžovou) a `'neutral'` (tlumená šedá); `default` zůstává
  aliasem `brand`, takže stávající badge se nemění.
- `size: 'sm' | 'md'`, `uppercase` (vypnutí verzálek), `icon`, `dot`, `color` / `textColor` přijímají
  `{ light, dark }`; nativní atributy procházejí.

```tsx
<Badge label="Koncept" variant="neutral" size="sm" uppercase={false} icon={<PencilIcon />} />
<Badge label="Typ" color={{ light: '#E0F2FE', dark: '#0C4A6E' }} textColor={{ light: '#075985', dark: '#BAE6FD' }} />
```

**Konzument může:** smazat vlastní badge s ikonou (SamHub 3), `statusColor` / `TypStitek.tsx` mapování
(Toolbox 9), neutrální badge přes `color` override (SamHub 7).

---

## 16. `Card`, `Table` / `DataGrid`, `EmptyState` (S-4, S-13, S-10)

- **Card:** `headerActions` slot vpravo od titulku; `title` / `subtitle` přijímají ReactNode; `header` už
  nezahazuje `title`. S `padding="none"` si header drží vlastní padding a dostane dělítko, takže titulek
  může sedět nad tabulkou bez odsazení. Nativní atributy divu procházejí.
- **Table / DataGrid:** `bordered` (výchozí `true`); `false` odstraní rámeček, zaoblení i pozadí pro použití v Card.
- **EmptyState:** `size` škáluje ikonu (32 / 48 / 64 px) včetně presetů a Phosphor ikon bez `size`.

---

## 17. `Accordion`, `Timeline`, `Calendar`, `LineChart` (T-8, T-10, P-B2, S-17)

- **Accordion:** `AccordionItem` má ReactNode `title`, `id`, `icon`, `extra` (pravý slot mimo toggle);
  `Accordion` má řízené `value`, `defaultValue`, `onChange`. Oprava: otevřená položka přejde po animaci
  na `height: auto`, takže obsah, který doroste později, se neořízne; v jsdom je obsah viditelný hned.
- **Timeline:** `title` / `description` ReactNode; nové `meta`, `content`, `variant: 'section'`.
- **Calendar:** `size: 'sm' | 'md'` (uzavírá i otevřený bod Toolboxu z 2026-06-23).
- **LineChart / AreaChart:** levý okraj se odvozuje z nejširšího popisku osy Y (`1 200 ms` se neořízne);
  `margin.left` má pořád přednost.

---

## 18. `SidebarItem`, `AppSidebar`, `Breadcrumb` (S-1, T-6, P-H, S-11)

- **SidebarItem:** oprava `disabled` barvy (neplatné `rgba(...)66`, položka svítila víc než aktivní);
  `href` + `as` (router Link), `size: 'sm' | 'md'`, `forwardRef`, nativní atributy. Ve sbaleném stavu má
  `aria-label`, tooltip s popiskem (`collapsedTooltip`) a sbalená skupina otevře po kliknutí flyout s potomky.
- **AppSidebar:** `variant: 'floating'`, `floatingOffset`, `collapsible` (vestavěné tlačítko), `collapseLabel`,
  `header`, `footer`.
- **Breadcrumb:** `linkComponent` pro klientský router; položka bez `href` je `<button>` místo `href="#"`.

**Konzument může:** smazat vlastní `NavRouteItem` a floating `<aside>` (Projektovník `Sidebar.tsx`,
`docs/design.md`), Toolbox `Menu.tsx` collapsed workaround, SamHub přepis breadcrumb odkazů.

---

## 19. `Spotlight`, `CommandMenu` (S-8, S-9)

- Oprava: první výsledek je zvýrazněný při otevření i při každé změně výsledků, Enter ho vybere bez šipky dolů.
- Kořen má `role="dialog"` + `aria-modal` + `aria-label`, input `role="combobox"`.

---

## 20. `Toast` (S-6, P-H, P-K4, interní redesign)

- Varianta `warning` (`ToastVariant = 'info' | 'success' | 'warning' | 'error'`).
- Toasty leží v nové vrstvě `--sm-ui-z-toast` (100050) nad všemi overlayi kitu.
- **Redesign (interní):** kompaktní glass karta se stejným povrchem jako dropdowny, 1 px rámeček v barvě
  varianty, zaoblení 12 px, tónovaný box ikony 28 px, titulek 13 px, popisek 12 px, menší zavírací
  tlačítko; výchozí `toastWidth` 380 -> 340.
- `content` je nepovinný a přijímá ReactNode; `title` zůstává povinný.
- Oprava: sbalený stack drží tvar i při různě vysokých toastech (karty vzadu se ořezávají na výšku
  přední karty), zalomený text už nevykukuje ani neschová toast za sebou.

```tsx
const { toast } = useToast();
toast({ variant: 'warning', title: 'Uloženo, ale nenasazeno', content: 'Router je nedosažitelný, změna se nasadí později.' });
toast({ variant: 'success', title: 'Hotovo' });     // jen titulek
```

---

## 21. `DragList` (T-UK-020)

- `size: 'sm' | 'md'` (výchozí `md` = dosavadní vzhled). `sm`: řádek `padding 4px 10px`, `min-height 36px`,
  `gap 8px`, zaoblení 8 px, písmo 13 px na všech úrovních, mezery mezi řádky a v bloku potomků 4 px,
  `margin-left` bloku potomků 14 px, odsazení `hloubka x 22px`. Hodnoty jsou v jednom objektu
  `sizeTokens`, chování přetahování a vnořování (`allowNesting`, `maxDepth`, `dragMode`, `renderItem`) se nemění.
- `onExpandedChange(id, expanded, items)`: pokud je zadaný, rozbalení / sbalení uzlu (chevron i auto-expand
  při přetahování) chodí přes něj s celým stromem s přepnutým `expanded` a `onReorder` se pro to nevolá.
  Konzument tak nemusí porovnávat strom, aby rozbalení nevypadalo jako změna dat. Bez propu beze změny.

```tsx
<DragList items={items} allowNesting size="sm"
  onReorder={(next) => { setItems(next); markDirty(); }}
  onExpandedChange={(_id, _expanded, next) => setItems(next)} />
```

**Konzument může:** smazat wrappery `[&_[draggable=true]]:py-1!` (Toolbox `MenuEditor.tsx`,
`Procesy/Upravit.tsx`) a porovnávání stromu při rozbalení.

---

## 22. Hooky, tokeny, DX, dokumentace (T-4, S-14, P-L, P-K5, T-12, P-M)

- **useTheme:** neshodí se bez `window.matchMedia` (jsdom, SSR) a vrací správnou hodnotu už při prvním
  renderu (žádný záblesk light režimu). Toolbox může smazat mock v `__tests__/setup.ts`.
- **Tokeny:** exportovaný objekt `tokens` (paleta, barvy témat, glass, stíny, radius, fonty, typografie
  labelu, animace, z-index). Konzument může nahradit hodnoty opsané z buildu (Projektovník
  `MobileTabBar.tsx`, `AppLayout.tsx`, `tailwind.config.js`).
- **FieldLabel:** samostatná komponenta labelu v typografii kitu (uppercase, Zalando Sans Expanded 10 px)
  pro vlastní prvky; nahrazuje re-hardcodovaný `FieldLabel.tsx` v konzumentech.
- **Průchod atributů:** `data-*` / `aria-*` a nativní atributy procházejí na kořen leaf komponent
  (Badge, IconButton, SidebarItem, Card, Switch, Checkbox, Radio, ...); `Tooltip` / `Popover` obalí
  i komponentu bez refu, takže `<div>` obaly kolem Tooltipu jdou pryč.
- **LLM docs:** `/llm/*.md` listují všechny shipnuté props (DatePicker `open`, FileUpload `helperText` /
  `buttonLabel`, Modal `width` / `maxHeight` / `titleSlot` / `dismissable`, Drawer body props, Avatar `src`,
  NumberInput `fullWidth`, `useConfirm`, chování filtru Comboboxu) plus všechno z tohoto souboru.
- **Testy kitu:** `yarn test:preview` (Playwright smoke test overlay stacku, placeholderu, Spotlightu,
  DragListu a Comboboxu proti běžícímu preview); pro ověření po upgradu v aplikaci není potřeba.

---

## Na co si dát pozor při upgradu

- **`Button variant="secondary"`** má nově jemně tónované pozadí (S-16). Kdo ho používal jako čistě
  textové tlačítko, ať zváží `outline` nebo `Link`.
- **Toasty** se vykreslují nad všemi overlayi kitu (`--sm-ui-z-toast`, výchozí 100050). Vlastní vrstvy
  nad toasty musí jít výš.
- **Toast** má nový vzhled a výchozí šířku 340 px; `content` je nepovinný ReactNode, `title` zůstává
  povinný. Volání `toast({ title, content })` z 1.6.0 se kompilují beze změny.
- **Typy `Select` / `Combobox` / `NumberInput`:** `onChange` je typovaný (`V`, `V | null` s `clearable`,
  `V[]` s `multiple`; `number | null` jen s `allowEmpty`). Kód, který předává `multiple`, `clearable`
  nebo `allowEmpty` jako boolean proměnnou, potřebuje dvě větve JSX nebo cast (`multiple={isMulti as any}`
  plus `value` / `onChange` `as any`). Hodnoty `number` v options jsou nově povolené.
- **`Select` dropdown** může být širší než pole (min. = pole, max. = viewport) a dlouhé položky se zalamují.
- **`Checkbox`** zůstává inline-flex, blokový layout jen přes `block`; **`Textarea`** vynechává prázdný
  spodní řádek jen u `variant="inline"`.
- **`DropdownMenu`** otevře menu i z triggeru se `stopPropagation` (dřív se přepsal `onClick` konzumenta).

## Co nebylo potřeba / mimo rozsah

- **P-K2** `Modal` a `pointer-events` na `body`: kit je nevypíná (jen `overflow: hidden`). Ověřeno v kódu, nic k opravě.
- **P-H Tooltip** (Gantt): `mode="cursor"` + `autoFlip` v kitu jsou a clampují obě hrany; migrace vlastního
  follow-cursor popupu je na straně konzumenta.
- **P-H Input** clear ikona: je uvnitř wrapperu pole, ne absolutně k wrapperu; s `fullWidth` se nic neposouvá.
- **P-E5** chrome-less Modal: header se bez `title` a `showClose` nerenderuje; samostatná varianta není potřeba.
- **P-L Tailwind preset** (`@smworks-cz/ui-kit/tailwind-preset`, `darkMode: ['class', '[data-theme="dark"]']`):
  mimo rozsah, kit nemá Tailwind závislost. Exportované `tokens` pokrývají paletu, glass, radius, z-index
  a typografii labelu; dark mode kit dál čte `data-theme`. Zůstává otevřené pro další kolo.
- **P-M** generování docs z `d.ts`: mimo rozsah; docs jsou doplněné ručně a generují se skriptem
  `scripts/generate-llm-docs.mjs`, který je nyní kompletní.
- **T-15** architektura stylů (inline styly nejdou přebít třídou): poznámka, ne úkol; místo toho byl
  rozšířený průchod `className` / `style` / nativních atributů na leaf komponenty.
- **T "Stav předchozích zadání"**: `Calendar size` z 2026-06-23 je tímto kolem uzavřený (bod 17).

## Mapování na původní handoffy

### Projektovník (`2026-09-22-audit-handoff.md`)

| Bod | Řešení | Sekce |
|-----|--------|-------|
| A1 collision Popoveru | flip + shift + clamp, měření po layoutu | 2 |
| A2 řízené `open` | `open` / `defaultOpen` / `onOpenChange` | 2 |
| A3 zarovnání, padding | `align`, `offset`, `disablePadding`, `padding` | 2 |
| A4 Select v Popoveru / Sheetu | overlay stack, outside-click ignoruje vnořené portály | 1 |
| B1 kalendář vytéká | stejná oprava jako A1, DatePicker v overlay stacku | 2 |
| B2 `Calendar size` | `size: 'sm' \| 'md'` | 17 |
| C1 jen `bottom-*` | `top-left` / `top-right` + `autoFlip` | 4 |
| C2 přepsaný `onClick` triggeru | capture fáze v DropdownMenu, skládání handlerů v Popoveru | 2, 4 |
| C3 ReactNode `label`, `shortcut` | padding pro ReactNode label, `shortcut` ReactNode, `suffix`, `unstyled` | 4 |
| D1 filtr nejde vypnout | `filterOption` | 9 |
| D2 filtr se neresetuje | oprava | 9 |
| D3 `loading` = readOnly | oprava | 9 |
| D4 tichá změna textu | `onInputChange` i při resetu | 9 |
| E1 padding těla Modalu | `disableBodyPadding`, `bodyClassName`, `bodyStyle` | 5 |
| E2 responsive fullscreen | `fullscreenBelow` | 5 |
| E3 focus trap a `display:none` | oprava | 5 |
| E4 vlastní obsah ConfirmDialogu | `content` + `confirmDisabled` (i v `useConfirm`) | 7 |
| E5 chrome-less | header bez title a close se nerenderuje | 5 |
| F `Switch aria-label` | nativní atributy procházejí | 12 |
| G1 `Select size` | `size` | 8 |
| G2 optgroupy | `{ label, options }` | 8 |
| G3 Select v Popoveru | overlay stack | 1 |
| G4 focus tracking | `forwardRef`, `onOpenChange`, `id` | 8 |
| H Tooltip | ověřeno, migrace na straně konzumenta | mimo rozsah |
| H Checkbox inline | `block` | 12 |
| H NumberInput null | `allowEmpty`, `value: number \| null` | 11 |
| H IconButton active | `active` + `aria-pressed` | 14 |
| H SidebarItem / AppSidebar | `size`; `variant="floating"`, `collapsible` | 18 |
| H Slider commit | `onChangeEnd` | 13 |
| H Toast warning | varianta `warning` | 20 |
| H Link | `variant: 'primary' \| 'muted'` | 14 |
| H Input clear ikona | ověřeno, `fullWidth` | mimo rozsah |
| H FileUpload | `maxSize` per soubor, `onReject`, `dedupe`, docs | 13 |
| H Drawer floating | `variant="floating"`, `floatingOffset` | 6 |
| K1 Escape bez stacku | overlay stack | 1 |
| K2 `pointer-events` | nic k opravě | mimo rozsah |
| K3 hook "je otevřený overlay" | `useOverlayState()` | 1 |
| K4 z-index magická čísla | `Z_INDEX`, `getZIndexBase`, `--sm-ui-z-*`, README | 1 |
| K5 `data-*` neprojdou | průchod na kořen leaf komponent | 22 |
| L tokeny a theming | `tokens`, `FieldLabel`; Tailwind preset mimo rozsah | 22 |
| M LLM docs | doplněné | 22 |

### Toolbox (`2026-09-22-audit-handoff.md` + 2026-09-23)

| Bod | Řešení | Sekce | Toolbox smaže |
|-----|--------|-------|---------------|
| 1 placeholder | barva z tokenů přes `sm-ui-input` | 10 | `app.css:23-37` |
| 2 vrstvení překryvů | overlay stack, ConfirmDialog props, `Sheet zIndex` | 1, 6, 7 | `LeadDrawer.tsx:378-384`, `Analytics.tsx:254-256`, 2x `window.confirm` |
| 3 `Button fullWidth` | `flex: 1 1 auto; min-width: 0` | 14 | `GenerateTestDocumentModal.tsx:144` |
| 4 `useTheme` matchMedia | guard | 22 | `__tests__/setup.ts:9-22` |
| 5 Popover / DropdownMenu API | řízené `open`, `align`, `offset`, pozice `top-*` | 2, 4 | `Menu.tsx:68-72`, 3 ruční popovery |
| 6 sbalený SidebarItem | `aria-label`, `collapsedTooltip`, flyout skupiny | 18 | `Menu.tsx:56-108` |
| 7 typy Select / Combobox | generické `V`, typované `onChange`, `string \| number` | 8, 9 | ~56 castů, `PeriodFilter.tsx` |
| 8 Timeline / AccordionItem ReactNode | ReactNode props, `meta`, `content`, `extra`, `icon` | 17 | ruční osa v `FazeSekce.tsx` |
| 9 Badge | `uppercase`, `size`, `color` `{ light, dark }`, `neutral` | 15 | `TypStitek.tsx`, `statusColor` |
| 10 Accordion výška | `height: auto` po animaci | 17 | - |
| 11 Radio / Checkbox / Switch | `name`, `id`, `value`, šipky ve skupině | 12 | test-workaround v `QuestionnaireForm.test.tsx` |
| 12 leaf komponenty ref + atributy | `forwardRef`, průchod atributů, Tooltip / Popover bez refu | 14, 22 | `<div>` obaly kolem Tooltip |
| 13 focus trap + reduced motion | focus trap v Modal / Drawer / Sheet, `prefers-reduced-motion` | 1 | - |
| 14 inline Input / Textarea | `variant="inline"` + `onCommit` (i NumberInput) | 10, 11 | 8 raw inputů v Etracker |
| 15 architektura stylů | poznámka | mimo rozsah | - |
| UK-020 DragList hustota | `size="sm"`, navíc `onExpandedChange` | 21 | `MenuEditor.tsx`, `Procesy/Upravit.tsx` wrappery |
| UK-021 Combobox šířka | `fullWidth` | 9 | `NovyProcesModal.tsx`, `Procesy/Upravit.tsx` (`VazbaNaProces`) wrappery |

### SamHub (`ui-kit-to-be-fixed_samhub.md`)

| Bod | Řešení | Sekce |
|-----|--------|-------|
| 1 SidebarItem disabled svítí | oprava barvy | 18 |
| 2 přepínač hesla z klávesnice | `<button>` + `aria-pressed` | 10 |
| 3 Badge ikona | `icon` (a `dot`) | 15 |
| 4 Card header a title | `headerActions`, header při `padding="none"` | 16 |
| 5 RadioGroup vysvětlivka | `RadioGroupOption.helperText` | 12 |
| 6 Toast warning | varianta `warning` | 20 |
| 7 Badge default oranžová | `variant="neutral"` (default zůstává brand) | 15 |
| 8 Spotlight Enter | první výsledek zvýrazněný | 19 |
| 9 Spotlight role | `role="dialog"`, `aria-modal` | 19 |
| 10 EmptyState size ikony | `size` škáluje ikonu | 16 |
| 11 Breadcrumb router | `linkComponent`, bez `href="#"` | 18 |
| 12 ConfirmDialog description | ReactNode | 7 |
| 13 Table bez rámu | `bordered={false}` | 16 |
| 14 useTheme první render | synchronní hodnota | 22 |
| NumberInput helperText | `helperText` | 11 |
| Tooltip content undefined | bez bubliny | 3 |
| 15 NumberInput ořez na min | oprava blur, `allowEmpty` | 11 |
| 16 Button ikona, secondary | ikona v řádku, `secondary` s pozadím | 14 |
| 17 LineChart levý okraj | odvozený z popisků | 17 |
| 18 Select šířka dropdownu | roste do obsahu, zalamuje | 8 |
