# UI Kit — handoff z auditu Toolboxu (2026-09-22)

> **Pro AI, které bude opravovat `@smworks-cz/ui-kit`.** Tento dokument je zadání.
> Vznikl průchodem celého frontendu SMWORKS Toolboxu (konzument kitu, verze
> **1.6.0**) — z komentářů v kódu, commit messages, testů, docs a z rozboru
> `dist/index.d.ts` + `dist/index.mjs` v `node_modules`. Každý bod má reprodukci
> v konzumentu, očekávané chování a acceptance kritéria.
>
> **Pořadí = priorita.** Body 1–4 jsou chyby s reálným dopadem (konzument si je
> záplatuje). Body 5–9 jsou chybějící API, kvůli kterým konzument obchází kit
> ručně. Body 10–14 jsou přístupnost, typování a DX. Bod 15 je architektonická
> poznámka k zvážení, ne úkol.
>
> Předchozí handoffy: [`2026-06-23-audit-handoff.md`](./2026-06-23-audit-handoff.md),
> [`datepicker-size-popover.md`](./datepicker-size-popover.md). Jejich stav je v
> sekci [Stav předchozích zadání](#stav-předchozích-zadání) — neduplikuj je.

---

## Jak pracovat

- Repozitář kitu: `https://github.com/smworkscz/ui-kit`, build `tsup`, preview
  `vite` (`yarn preview`), dokumentace na `https://ui.smworks.cz`. Publikuje se
  GitHub release → GitHub Action → npm.
- **Žádný breaking change.** Všechny změny musí být aditivní; defaulty zůstávají
  tak, aby se stávající `<Button>`, `<Badge label>`, `<Modal>` atd. vizuálně ani
  funkčně nezměnily, pokud to bod výslovně neříká.
- JSDoc u props je **česky** (stejný styl jako dnes v `index.d.ts`). Každý nový
  prop dostane JSDoc s `@default`.
- Ke každému bodu přidej ukázku do preview (aby šla změna vidět) a pokud kit
  má testy, i test. Po fixu ověř v Toolboxu přes yalc
  (`npx yalc add @smworks-cz/ui-kit` v Toolboxu; postup a úklid viz
  `docs/stack-and-build.md` v Toolboxu — **nikdy** necommitovat `file:.yalc/…`).
- V sekci **Dopady v konzumentu** u každého bodu je napsané, co Toolbox po fixu
  smaže. To je tvoje "definition of done" z pohledu konzumenta.

---

## Stav předchozích zadání

| Zadání (2026-06-23) | Stav v 1.6.0 | Poznámka |
|---|---|---|
| 1. `Badge` sémantické varianty | ✅ hotovo | `variant` i `color` existují; konzument shim `badgeVariant.ts` smazal. |
| 2. `Select`/`SelectGroup` `required` | ✅ hotovo | `SelectProps.required`, `SelectGroupProps.required`. |
| 3. `Button` `danger-outline` | ✅ hotovo | `ButtonVariant` obsahuje `'danger-outline'`. |
| DatePicker — popover šířka + `size` scope | ⚠️ **neověřeno** | Z typů nelze poznat, jestli se popover sizuje. `CalendarProps` **stále nemá `size`** (`index.d.ts:2258`) — ta část zadání je otevřená. Ověř v preview a buď uzavři, nebo dodělej. |

---

## 1. `Input` / `Textarea`: barva placeholderu se nikdy neaplikuje (dark mode nečitelný)

**Priorita:** vysoká — dotýká se každého formuláře v dark modu.

### Komponenta

`Input`, `Textarea` (a cokoli dalšího, co renderuje nativní `<input>`/`<textarea>`
s placeholderem: `NumberInput`, `PhoneInput`, `OTPInput`, search input v `Select`/`Combobox`/`Spotlight` — zkontroluj).

### Problém

Design tokeny placeholder barvu mají (`placeholder: "#888888"` light,
`"#ACACAC"` dark — v bundlu 8+8 výskytů), ale **kit neemituje žádné
`::placeholder` pravidlo** (`grep -c "::placeholder" dist/index.mjs` → 0). Inline
styl na `<input>` placeholder obarvit neumí, takže nativní placeholder spadne na
výchozí šedou prohlížeče, která je na tmavém pozadí prakticky černá.

`Select` tuhle chybu nemá, protože placeholder kreslí vlastním `<span>`.

### Reprodukce v konzumentu

Toolbox má **záplatu v `resources/css/app.css:23-37`**:

```css
/* Záplata ui-kitu: … TODO: Opravit přímo v @smworks-cz/ui-kit a tenhle blok pak smazat. */
input::placeholder, textarea::placeholder { color: #888888; }
[data-theme='dark'] input::placeholder, [data-theme='dark'] textarea::placeholder { color: #ACACAC; }
```

Commit `bf54b19` to popisuje: „Ui-kit komponenty Input a Textarea mají barvu
placeholderu v design tokenech, ale nikde ji neaplikují."

### Očekávané chování

Placeholder má barvu z tokenu, v obou tématech, **bez zásahu konzumenta**.
Kit už při běhu injektuje `<style>` (spotlight scrollbar, commandmenu, progress
stripes — vzor `document.getElementById(id) || document.head.appendChild(style)`),
takže stejný mechanismus použij pro jedno globální pravidlo scopované na třídu/atribut
kitu, např.:

```css
.sm-ui-input::placeholder, .sm-ui-textarea::placeholder { color: var(--sm-ui-placeholder, #888888); }
[data-theme="dark"] .sm-ui-input::placeholder, … { color: #ACACAC; }
```

Neaplikuj to na všechny `input` v dokumentu — konzument může mít vlastní pole.

### Acceptance

- [ ] `<Input placeholder="…" />` a `<Textarea placeholder="…" />` mají v light
      modu placeholder `#888888`, v dark modu `#ACACAC` (nebo aktuální tokeny).
- [ ] Totéž pro search input uvnitř `Select searchable`, `Combobox`, `Spotlight`,
      `CommandMenu`, `NumberInput`, `PhoneInput`.
- [ ] Pravidlo je scopované na kit, ne na globální `input`.
- [ ] Funguje po přepnutí `data-theme` za běhu (bez reloadu).

### Dopady v konzumentu

Toolbox smaže blok v `resources/css/app.css:23-37`.

---

## 2. Vrstvení překryvů: vnořené `Modal`/`Drawer`/`ConfirmDialog`/`Popover` nemají definované pořadí

**Priorita:** vysoká — potvrzovací dialogy mizí pod panelem, konzument hádá z-indexy.

### Komponenta

`Modal`, `Drawer`, `Sheet`, `ConfirmDialog`, `Popover`, `DropdownMenu`, `Select`/`Combobox`/`DatePicker` dropdowny, `Tooltip`, `Spotlight`.

### Problém

- `Modal` i `Drawer` mají `zIndex` s defaultem `var(--sm-ui-z-overlay, 99998)`;
  dropdowny/popovery mají `var(--sm-ui-z-popover, 99999)`. Dva překryvy stejné
  vrstvy se řadí jen pořadím v DOM (portálu), což při otevření Modalu **z**
  Draweru nefunguje spolehlivě.
- **`ConfirmDialog` nemá `zIndex` prop vůbec** (`ConfirmDialogProps`,
  `index.d.ts:3868`), ani `closeOnOverlay`/`dismissable` — nemá paritu s `Modal`.
- Konzument nemá jak zjistit, „nad čím" má být: musí znát literály 99998/99999.
- Tyto CSS proměnné (`--sm-ui-z-overlay`, `--sm-ui-z-popover`) nejsou v README.

### Reprodukce v konzumentu

- `resources/js/components/leads/LeadDrawer.tsx:378-384` — potvrzení smazání
  uvnitř `Drawer` **muselo být `Modal` s `zIndex={99999}`** (komentář: „jinak by
  potvrzení zůstalo schované pod panelem"); `ConfirmDialog` nešel použít, protože
  `zIndex` nemá.
- `resources/js/pages/Analytics.tsx:254-256` — fullscreen vrstva má natvrdo
  `z-[99998]` s komentářem „z below the UI-kit Select dropdown (99999) so its
  popover shows on top, but above the app navbar (1000)".
- `resources/js/components/documents/DocumentDetailDrawer.tsx:163` a
  `resources/js/pages/Etracker/Swimlanes.tsx:118` — konzument sáhl po
  `window.confirm()` místo `ConfirmDialog` (z Draweru / ze stránky s panelem).

### Očekávané chování

1. **Správce vrstev:** každý nově otevřený překryv (Modal, Drawer, Sheet,
   ConfirmDialog, Spotlight) dostane z-index `base + pořadí otevření`, takže
   vnořený překryv je vždy nad tím, ze kterého byl otevřen. Popovery/dropdowny
   otevřené **uvnitř** překryvu leží nad ním (počítají se od aktuálně nejvyššího
   překryvu, ne od globální konstanty).
2. `ConfirmDialog` dostane stejné props jako `Modal`: `zIndex`, `closeOnOverlay`,
   `closeOnEscape`, `dismissable`.
3. Escape zavírá **jen nejvyšší** překryv (dnes má bundle 6 nezávislých
   `key === "Escape"` handlerů — ověř, že Escape v Modalu nad Drawerem nezavře
   oba).
4. README dostane sekci **Z-index scale** s proměnnými (`--sm-ui-z-overlay`,
   `--sm-ui-z-popover`, případně nová `--sm-ui-z-navbar`) a doporučením, kam si
   má konzument zařadit vlastní fixní vrstvy (fullscreen, mobilní overlay).

### Acceptance

- [ ] `Drawer` → uvnitř `ConfirmDialog` → dialog je viditelný nad Drawerem bez
      jakéhokoli `zIndex` propu.
- [ ] `Drawer` → `Modal` → v Modalu `Select` s dropdownem → dropdown je nad Modalem.
- [ ] Escape zavře jen vrchní překryv.
- [ ] `ConfirmDialogProps` má `zIndex`, `closeOnOverlay`, `closeOnEscape`, `dismissable`.
- [ ] README dokumentuje z-index proměnné.

### Dopady v konzumentu

Toolbox nahradí `Modal zIndex={99999}` v `LeadDrawer.tsx` za `ConfirmDialog`,
odstraní komentář v `Analytics.tsx` a `window.confirm()` nahradí `ConfirmDialog`.

---

## 3. `Button fullWidth` přeteče ve flex řádku (inline `flexShrink: 0` nejde přebít)

**Priorita:** střední — reprodukovatelná layout chyba, naměřená.

### Komponenta

`Button` (obecně všechny komponenty, které mají `flexShrink: 0` v inline stylu —
v bundlu je toho 118 výskytů).

### Problém

`Button` má v inline stylu natvrdo `flexShrink: 0`. `fullWidth` k tomu přidá
`width: 100%`. Ve flex **řádku** vedle jiného tlačítka tak `fullWidth` tlačítko
zabere 100 % šířky rodiče, nesmí se zmenšit a přeteče přesně o šířku souseda +
gap. Inline styl nejde přebít Tailwind třídou (`flex-1`, `min-w-0`, `shrink`),
protože inline vyhrává nad class selektorem.

### Reprodukce v konzumentu

`resources/js/components/documents/GenerateTestDocumentModal.tsx:140-152` —
tlačítko je zabalené do `<div className="flex-1 min-w-0">` a komentář popisuje
příčinu. Commit `24387ba` naměřil přetečení 81 px („73 px Znovu + 8 px gap").

### Očekávané chování

`fullWidth` znamená „vyplň dostupný prostor", ne „buď 100 % rodiče a nikdy se
nezmenši". Doporučení: při `fullWidth` nastavit `flex: 1 1 auto; minWidth: 0;
width: 100%` a **nevynucovat** `flexShrink: 0`. Bez `fullWidth` chování nech
(`flexShrink: 0` je tam kvůli tomu, aby se tlačítko ve stísněném řádku
nezmačkalo).

Obecněji: kdekoli kit nastavuje `flexShrink: 0` inline na kořenový element
komponenty, kterou konzument běžně dává do flex řádků (Button, IconButton,
Badge, Tag, Input?), zvaž, zda to nemá být přebitelné `className`/`style`.
`style` se v Buttonu slučuje **za** variantní styly (dokumentováno) — to je
správně; ověř, že to platí u všech komponent (viz bod 15).

### Acceptance

- [ ] `<div className="flex gap-2"><Button>A</Button><Button fullWidth>B</Button></div>`
      nepřeteče rodiče; B vyplní zbytek řádku.
- [ ] `<div className="flex flex-col"><Button fullWidth/></div>` vypadá stejně jako dnes.
- [ ] Tlačítko bez `fullWidth` se v řádku nadále nezmenšuje.

### Dopady v konzumentu

Toolbox odstraní obal `flex-1 min-w-0` v `GenerateTestDocumentModal.tsx:144`.

---

## 4. `useTheme` volá `window.matchMedia` bez guardu → pád v jsdom / SSR

**Priorita:** střední — každý test konzumenta potřebuje polyfill; blokuje SSR.

### Komponenta

`useTheme` (`index.d.ts:4324`) — používá ho **každá** komponenta kitu.

### Problém

V effectu je první volání guardované (`window.matchMedia && window.matchMedia(…)`),
ale hned další řádek `let n = window.matchMedia("(prefers-color-scheme: dark)")`
guard nemá. V jsdom (`matchMedia` neexistuje) tím spadne **každá** komponenta z
kitu. Toolbox má proto polyfill v `resources/js/__tests__/setup.ts:9-22` s
komentářem „bez něj spadne každá komponenta z @smworks-cz/ui-kit" (commit `bf54b19`).

### Očekávané chování

- `useTheme` funguje bez `matchMedia` (fallback `'light'`, bez listeneru).
- Žádný přístup k `window`/`document` mimo effect (SSR-safe render): ověř
  `Pf` (progress stripes) a podobné inicializace při importu modulu — dnes je
  tam `typeof document > "u"` guard, ale ověř všechny.
- (Volitelně) exportuj `ThemeProvider` / `initialTheme` prop, aby šel theme
  vnutit v testech bez DOM hacků.

### Acceptance

- [ ] `render(<Button>…</Button>)` v čistém jsdom bez `matchMedia` polyfillu nepadá.
- [ ] `useTheme()` v jsdom vrátí `'light'` (nebo `data-theme`, pokud je nastaven).
- [ ] Import balíčku v Node bez `window` nepadá.

### Dopady v konzumentu

Toolbox smaže polyfill v `__tests__/setup.ts`.

---

## 5. `Popover` a `DropdownMenu` nemají řízené `open` / `onOpenChange`; chybí `align` a `offset`

**Priorita:** střední — konzument zavírá popover remountem.

### Komponenta

`Popover` (`index.d.ts:1879`), `DropdownMenu` (`index.d.ts:3123`).

### Problém

- `PopoverProps`: jen `content`, `children`, `position` (4 strany), `trigger`
  (`click|hover`), `className`, `style`. **Žádné `open`/`defaultOpen`/`onOpenChange`**,
  žádné `align` (`start|center|end`), žádný `offset`, žádný `closeOnSelect`.
- `DropdownMenuProps`: `position` jen `bottom-left | bottom-right`, žádné řízené
  otevření, žádné `onOpenChange`.
- `Select`, `Combobox`, `DatePicker` už `onOpenChange` (a DatePicker i `open`)
  mají — jde o paritu.

### Reprodukce v konzumentu

`resources/js/layout/Menu.tsx:68-72` — flyout sbaleného menu:

```tsx
<Popover
  // Popover nemá řízené `open`, takže ho po navigaci zavřeme remountem.
  key={`${link.text}-${window.location.pathname}`}
```

Commit `7b4cba0` totéž popisuje. Dále si konzument staví vlastní popovery, kde
potřebuje zavřít po výběru položky nebo zarovnat k pravému okraji:
`resources/js/components/etracker/taskStatus.tsx:113-140` (StatusMenu s vlastním
backdropem), `resources/js/components/etracker/plan/InlineField.tsx:125-136`
(poznámka, `right-0`), `resources/js/components/documents/DocumentDetailDrawer.tsx:255-268`
(tag picker).

### Očekávané chování

`Popover` i `DropdownMenu`:

- `open?: boolean`, `defaultOpen?: boolean`, `onOpenChange?: (open: boolean) => void`
  — stejná sémantika jako `DatePicker`.
- `align?: 'start' | 'center' | 'end'` (default `center` u Popoveru, `start` u
  DropdownMenu, aby se nezměnil dnešní vzhled), `offset?: number` (px).
- `Popover`: `closeOnClickInside?: boolean` (default `false`) — pro menu-like
  obsah, kde má klik na položku popover zavřít.
- `DropdownMenu`: `position` rozšířit o `top-left | top-right` + `autoFlip`
  (jako má `Tooltip`).
- Content funkce s `close`: `content: ReactNode | ((close: () => void) => ReactNode)`
  — stejný vzor, jaký už má `Combobox.notFoundContent`/`footer`.

### Acceptance

- [ ] `<Popover open={x} onOpenChange={setX}>` je plně řízený; neřízený režim beze změny.
- [ ] `align="end"` zarovná popover k pravému okraji triggeru.
- [ ] `content={(close) => …}` umožní zavřít z obsahu.
- [ ] `DropdownMenu` totéž + `top-*` pozice.

### Dopady v konzumentu

Toolbox smaže remount `key` v `Menu.tsx`, a StatusMenu / InlineField popover /
tag picker přepíše na `Popover`/`DropdownMenu`.

---

## 6. Sbalený `SidebarItem` nemá přístupný název a skupina se ve sbaleném stavu nedá otevřít

**Priorita:** střední — přístupnost navigace + chybějící chování.

### Komponenta

`SidebarItem` (`index.d.ts:3349`), `AppSidebar`.

### Problém

1. Při `collapsed` vykreslí `SidebarItem` jen ikonu — **bez `aria-label`,
   `title` ani vizuálně skrytého textu**. Screen reader ani testy se na položku
   nedostanou jménem. Toolbox proto obaluje trigger do `<div data-testid=…>`
   (`resources/js/layout/Menu.tsx:95-104`) a sám přidává `<Tooltip position="right">`
   (`Menu.tsx:56-63`). Commit `7b4cba0`: „Patří to opravit v ui-kitu, netýká se to
   jen skupin."
2. `SidebarItem` s `children` (skupina) se ve sbaleném sidebaru **nemá kam
   rozbalit** — klik nikam nevede, podpoložky jsou nedostupné. Toolbox si
   postavil vlastní flyout přes `Popover` (`Menu.tsx:65-108`).
3. `Tooltip` vyžaduje `children: React.ReactElement` a `SidebarItem` neforwarduje
   ref, takže konzument musí obalovat `<div>` (viz bod 12).

### Očekávané chování

- Sbalená položka má `aria-label={label}` (nebo `title`) a automaticky tooltip
  vpravo s `label` (prop `collapsedTooltip?: boolean`, default `true`).
- Sbalená **skupina** po kliknutí otevře flyout (popover vpravo) s nadpisem
  skupiny a podpoložkami; aktivní podpoložka je zvýrazněná; flyout se zavře po
  výběru. Klik, ne hover (dotyk).
- Prop `href?: string` / `as?: 'a' | 'button'` na `SidebarItem`, ať jde
  položku vykreslit jako odkaz (dnes jen `onClick`) — konzument s Inertia
  `<Link>` to potřebuje pro middle-click / kopírování adresy.

### Acceptance

- [ ] `getByRole('button', { name: 'Výpůjčky' })` najde sbalenou položku.
- [ ] Sbalená skupina otevře flyout s podpoložkami; klik na podpoložku zavře flyout.
- [ ] Rozbalený sidebar beze změny.

### Dopady v konzumentu

Toolbox smaže `renderCollapsedGroup`, `withCollapsedTooltip` a `data-testid` v `Menu.tsx`.

---

## 7. `Select` / `Combobox`: `value`/`onChange` nejsou typově svázané s `multiple`; hodnoty jen `string`

**Priorita:** střední — DX; konzument má 56 castů kolem `onChange`.

### Komponenta

`Select` (`index.d.ts:351`), `SelectGroup`, `Combobox` (`index.d.ts:483`), `RadioGroup`, `SegmentedControl`.

### Problém

- `SelectProps.onChange?: (value: any) => void`, `ComboboxProps.onChange: (value: any) => void`.
  `value` je `string | string[] | null` bez vazby na `multiple`. Konzument píše
  `(val as string[])`, `value={x as any}`, `onChange={fn as any}`:
  `resources/js/components/documents/NewDocumentDrawer.tsx:159-160, 270-271`,
  `resources/js/components/documents/DocumentFilters.tsx:104-105, 120-121`,
  `resources/js/components/documents/ManageDocumentTags.tsx:49`,
  `resources/js/components/etracker/TeamFormModal.tsx:128`.
- `SelectOption.value` je jen `string`. Backend běžně posílá čísla (ID, měsíc,
  rok) → konzument všude převádí `String()`/`Number()`:
  `resources/js/components/pornstar/PeriodFilter.tsx:12-16` (+ test
  `PeriodFilter.test.tsx:6`: „ui-kit Select umí jen string"), `TeamFormModal.tsx:126-128`,
  `NewDocumentDrawer.tsx:158-160`.

### Očekávané chování

Generické, diskriminované typy (aditivní, bez runtime změny):

```ts
type SelectValue = string | number;
interface SelectOption<V extends SelectValue = string> { value: V; label: string; … }

type SelectProps<V extends SelectValue = string> =
  | { multiple?: false; value?: V | null; onChange?: (value: V | null) => void; options: SelectOption<V>[]; … }
  | { multiple: true;   value?: V[];      onChange?: (value: V[]) => void;      options: SelectOption<V>[]; … };
```

Totéž pro `Combobox` (`value: V | V[]`), `RadioGroup`, `SegmentedControl`
(`onChange(value: V)`). Porovnávání hodnot uvnitř kitu dělej přes `===` na
původním typu (ne `String(a) === String(b)`), aby `0` a `'0'` nebyly stejná
položka.

### Acceptance

- [ ] `<Select multiple value={ids} onChange={(v) => …} />` — `v` je `V[]` bez castu.
- [ ] `<Select options={[{value: 1, label: 'Leden'}]} value={1} onChange={(v: number|null)=>…} />` projde typecheckem.
- [ ] Stávající kód s `string` hodnotami se kompiluje beze změny.

### Dopady v konzumentu

Toolbox smaže casty a `String()`/`Number()` konverze na uvedených místech.

---

## 8. `Timeline` a `AccordionItem` berou jen `string`/text — nelze vložit ReactNode

**Priorita:** nižší — konzument si staví vlastní osu.

### Komponenta

`Timeline` / `TimelineItem` (`index.d.ts:2317`), `AccordionItem` (`index.d.ts:1675`).

### Problém

- `TimelineItem` má jen `title: string`, `description?: string`, `date?: string`,
  `icon`, `color`. Není kam dát štítek, sekundární řádek, víceřádkový obsah
  nebo tlačítko. Modul Procesy si proto staví svislou osu ručně včetně spočítané
  geometrie tečky (`resources/js/components/procesy/FazeSekce.tsx:21-33`,
  konstanta `TECKA` na řádku 29; popis v `docs/modules/procesy.md`).
- `AccordionItemProps.title: string` — do hlavičky nejde dát `Badge` („8 kroků")
  ani ikonu; Procesy si hlavičku fáze staví ručně (`FazeSekce.tsx`, viz
  `docs/modules/procesy.md` řádek „AccordionItem.title bere jen string").
- `Accordion` nemá řízené `value`/`onChange` (které položky jsou otevřené) ani
  `multiple` — ověř, zda `_controlled/_open/_onToggle` interní props nejsou jen
  privátní; pokud ano, zveřejni je.

### Očekávané chování

- `TimelineItem`: `title: ReactNode`, `description?: ReactNode`, nový
  `children?: ReactNode` / `content?: ReactNode` (libovolný obsah pod nadpisem),
  `meta?: ReactNode` (štítek vpravo od nadpisu), `variant?: 'dot' | 'section'`
  (položka bez tečky — uvozuje skupinu), volitelně vnořené `items` (druhá úroveň
  osy).
- `AccordionItem`: `title: ReactNode`, `extra?: ReactNode` (slot vpravo v
  hlavičce, mimo click-area chevronu), `icon?: ReactNode`.
- `Accordion`: `value?: string[]`, `onChange?: (open: string[]) => void`,
  `multiple?: boolean`, `AccordionItem.id?: string`.

### Acceptance

- [ ] `<TimelineItem title={<>Krok <Badge label="Vždy" variant="success"/></>}>…</TimelineItem>` se vykreslí.
- [ ] `<AccordionItem title="Fáze 1" extra={<Badge label="8 kroků"/>}>` má badge v hlavičce.
- [ ] Stávající `string` použití beze změny.

### Dopady v konzumentu

Procesy mohou nahradit ruční osu a hlavičku fáze (rozhodnutí na konzumentovi —
vizuál se musí shodovat s dnešním).

---

## 9. `Badge`: vždy verzálky, jediná velikost, `color` bez dark-mode protějšku

**Priorita:** nižší.

### Komponenta

`Badge` (`index.d.ts:2144`), související `Tag`, `StatusBadge`.

### Problém

- `label` se **vždy** převádí na verzálky (v bundlu `textTransform:"uppercase"`),
  nejde vypnout.
- Jediná velikost — v hustých tabulkách/kartách je badge moc velký.
- `color?: string` je jedna hodnota → v dark modu neadaptuje. Konzument, který
  potřebuje dvě vlastní barvy každou s dark protějškem, si staví pilulku sám:
  `resources/js/components/procesy/TypStitek.tsx:3-10` (konstanta `TRIDY`);
  `resources/js/components/leads/LeadDrawer.tsx:18-22` (`statusColor` přebíjí variantu jednou barvou).
- Není `icon`/`dot` slot (barevná tečka + text — konzument kombinuje `StatusBadge` + text ručně).

### Očekávané chování

- `size?: 'sm' | 'md'` (default `md` = dnešní).
- `uppercase?: boolean` (default `true` = dnešní).
- `color?: string | { light: string; dark: string }` — objekt = tématická dvojice;
  nebo přijímat CSS proměnnou (`color="var(--my-color)"`), což už dnes možná
  funguje — zdokumentuj.
- `icon?: ReactNode` (vlevo), `dot?: boolean` (barevná tečka před textem).
- Zvaž rozšíření `variant` o `'neutral'` (šedá) — dnešní `default` je brand
  oranžová, neutrální stav („v šuplíku", „archiv") nemá kam sáhnout.

### Acceptance

- [ ] `<Badge label="Vždy" size="sm" uppercase={false} color={{ light: '#DDF3E1', dark: '#1E7A2A40' }} />`
      vypadá v obou tématech čitelně.
- [ ] `<Badge label="x" />` beze změny.

### Dopady v konzumentu

Toolbox může nahradit `TypStitek` a `statusColor` hack.

---

## 10. `Accordion`: výška se měří jednou ze `scrollHeight` — dynamický obsah se ořízne

**Priorita:** nižší — **ověř reprodukci**, nález je z čtení bundlu.

### Komponenta

`Accordion` / `AccordionItem`.

### Problém

Otevřená položka má `height: <scrollHeight>px` změřený v effectu s deps
`[title, open]`. Když se obsah po otevření změní (načtení dat, obrázek, vnořený
accordion, `Textarea autoHeight`), výška se nepřepočítá a obsah se ořízne nebo
zůstane prázdné místo. V jsdom je `scrollHeight` vždy 0, takže se rozbalený
obsah v testech nedá odečíst (`resources/js/components/colorTypology/IntroPanel.test.tsx:5-7`).

### Očekávané chování

Po doběhnutí animace nastavit `height: auto` (nebo sledovat obsah přes
`ResizeObserver`). V prostředí bez layoutu (`scrollHeight === 0`) rovnou `auto`.

### Acceptance

- [ ] Položka s obsahem, který se po otevření zvětší (např. `setTimeout` + více řádků), se nezastřihne.
- [ ] V jsdom je obsah otevřené položky viditelný (`toBeVisible()`).
- [ ] Animace otevření/zavření zůstává.

---

## 11. `Radio` / `Checkbox` / `Switch`: chybí `name`, `id`, `value` na nativním inputu a klávesová navigace skupiny

**Priorita:** nižší — formuláře s nativním submitem a a11y.

### Komponenta

`Radio` (`index.d.ts:800`), `RadioGroup`, `Checkbox` (`index.d.ts:735`), `Switch` (`index.d.ts:890`).

### Problém

- Nativní `<input type="radio">` se renderuje **bez `name`** (ověřeno v bundlu),
  takže šipky nepřepínají v rámci skupiny a `FormData` skupinu nezná. Ověř, zda
  `RadioGroup` `name` doplňuje; samostatný `Radio` prop `name` nemá.
- `Checkbox`/`Switch` nemají `name`, `value`, `id` (Checkbox má `id` interně,
  ale ne z props) → nejdou použít v nativním `<form>` bez controlled state.
- Nativní input je `opacity: 0; width: 0; height: 0; pointer-events: none`,
  `<label onClick>` volá `preventDefault()` a toggluje ručně. Funguje to, ale je
  to křehké: test v konzumentu musí klikat na popisek, ne na input
  (`resources/js/components/colorTypology/QuestionnaireForm.test.tsx:50-55`,
  `docs/modules/color-typology.md`). Zvaž standardní vzor: vizuálně skrytý input
  (`sr-only` styl, ne `width: 0`), `<label htmlFor>` bez `preventDefault`, stav
  z nativního `onChange`.

### Očekávané chování

- `name`, `value`, `id`, `required`, `aria-*` průchod na nativní input u všech tří.
- `RadioGroup` nastaví `name` všem `Radio` uvnitř; šipky přepínají výběr.
- Klik na input (ne jen na label) v testech funguje.

### Acceptance

- [ ] `<form>` s `<Checkbox name="agree" />` po submitu obsahuje `agree` ve `FormData`.
- [ ] `<RadioGroup name="typ" …>` — šipka ↓ přepne na další položku.
- [ ] `fireEvent.click(getByRole('radio', { name: 'X' }))` vybere položku.

---

## 12. Leaf komponenty neforwardují `ref` a nepropouští HTML atributy (`IconButton`, `Badge`, `Tag`, `SidebarItem`, …)

**Priorita:** nižší — DX + a11y; v bundlu je jen 6× `forwardRef`.

### Komponenta

`IconButton` (`index.d.ts:78`), `Badge`, `Tag`, `SidebarItem`, `Card`, `Stat`,
`Checkbox`, `Switch`, `Radio`, `Select`, `Combobox` — vše, co nemá `...rest`.

### Problém

- `IconButtonProps` má jen `icon, onClick, label, variant, size, disabled,
  loading, tooltip, style, className` — žádný `type`, `title`, `aria-*`, `data-*`,
  `form`, `tabIndex`, `onKeyDown`, `ref`. (`type="button"` je natvrdo — dobře —
  ale `type="submit"` nejde.)
- `Tooltip` vyžaduje `children: React.ReactElement` a připíná se přes ref;
  komponenty kitu ref neforwardují, takže konzument obaluje `<div>`
  (`resources/js/layout/Menu.tsx:59-61`), což rozbíjí layout (blokový obal kolem
  inline prvku).
- `Button` už `...rest` propouští (extends `ButtonHTMLAttributes`) — je to vzor
  pro ostatní.

### Očekávané chování

- Všechny listové interaktivní komponenty: `React.forwardRef` + rozšíření
  `React.HTMLAttributes<…>` (s `Omit` kolizí) a `...rest` na kořen.
- `Tooltip`/`Popover` umí obalit i komponentu bez refu: fallback na wrapper
  `<span style="display: contents">` nebo `asChild` vzor.

### Acceptance

- [ ] `<IconButton ref={r} type="submit" data-testid="x" aria-expanded />` projde typecheckem a atributy jsou v DOM.
- [ ] `<Tooltip content="…"><SidebarItem …/></Tooltip>` funguje bez obalu.

---

## 13. Překryvy bez focus trapu a bez `prefers-reduced-motion`

**Priorita:** nižší — přístupnost.

### Komponenta

`Modal`, `Drawer`, `Sheet`, `ConfirmDialog`, `Spotlight`, `CommandMenu`; animace obecně.

### Problém

- `Modal`/`Drawer` mají `role="dialog"` + `aria-modal` (dobře), ale v bundlu není
  **žádná** obsluha klávesy Tab (`key === "Tab"` → 0 výskytů) → fokus utíká za
  překryv do stránky. Není vidět ani vrácení fokusu na trigger po zavření
  (13× `.focus()` — ověř, kde).
- `prefers-reduced-motion` se nikde nerespektuje (0 výskytů); všechny transitions
  a `@keyframes` běží vždy.

### Očekávané chování

- Focus trap uvnitř otevřeného překryvu (Tab/Shift+Tab cyklí), autofocus na
  první fokusovatelný prvek (nebo `initialFocusRef`), po zavření fokus zpět na
  prvek, který překryv otevřel.
- Globální respekt `@media (prefers-reduced-motion: reduce)` — transitions
  zkrátit na 0 (jeden helper pro všechny komponenty).

### Acceptance

- [ ] V otevřeném `Modal` Tab z posledního prvku skočí na první.
- [ ] Po zavření `Modal` je `document.activeElement` původní trigger.
- [ ] S `prefers-reduced-motion: reduce` se Modal objeví bez animace.

---

## 14. `Input`/`Textarea`: chybí "inline / bez rámečku" varianta pro editaci v buňce

**Priorita:** nízká — návrh, ne chyba.

### Komponenta

`Input`, `Textarea`, `NumberInput`.

### Problém

Konzument má 6 souborů s nativním `<textarea>` a 2 s nativním `<input>` — všechny
v modulu Etracker pro **editaci přímo v buňce tabulky / kartě** (bez labelu,
bez rámečku v klidu, rámeček až na focus, uložení na blur):
`resources/js/components/etracker/boulders/WeekCell.tsx:59`,
`resources/js/components/etracker/plan/InlineField.tsx:32, 75, 152`,
`resources/js/components/etracker/swimlane/SwimlaneTable.tsx:319`,
`resources/js/components/etracker/boulders/WeeklyBreakdown.tsx`. Kit pro tento
use-case variantu nemá, takže se používá raw element se sadou Tailwind tříd.

### Očekávané chování

`variant?: 'default' | 'inline'` (nebo `unstyled?: boolean`) na `Input`,
`Textarea`, `NumberInput`: bez pozadí a rámečku v klidu, hover/focus ring,
padding minimální, `autoHeight` u Textarea; `onCommit?: (value) => void`
(volá se na blur a Enter/Ctrl+Enter, ne na každý keystroke) — vzor
"click-to-edit".

### Acceptance

- [ ] `<Textarea variant="inline" autoHeight onCommit={save} />` vypadá v klidu jako text a na focus jako pole.
- [ ] `variant="default"` beze změny.

---

## 15. K zvážení: všechny styly jsou inline → konzument nemůže nic přebít třídou

**Priorita:** architektonická poznámka, ne úkol v tomto handoffu.

Kit renderuje veškeré styly jako inline `style` (+ 3 runtime-injektované
`<style>` tagy). Důsledky, které se v tomto auditu opakují:

- `className` z konzumenta **nikdy** nepřebije nic, co kit nastaví inline (bod 3,
  `LeadDrawer.tsx:206-208` — padding tlačítka jde změnit jen přes `style`).
- Pseudo-třídy a pseudo-elementy (`::placeholder` — bod 1, `:hover`, `:focus-visible`)
  se řeší JS stavem nebo vůbec.
- Dark mode je JS přepínač (`useTheme` → přepočet objektu stylů), ne CSS —
  každá komponenta subscribe-uje `MutationObserver`.
- `tailwind-merge`/Tailwind utility konzumenta nemají nad kit-komponentami moc.

Možný směr (pro samostatné zadání): generovat CSS třídy s `data-*` atributy pro
varianty/stavy (`.sm-ui-button[data-variant="primary"]`), CSS custom properties
pro tokeny (`--sm-ui-color-primary`) a inline nechat jen pro dynamické hodnoty
(šířky, barvy z props). Do té doby platí pravidlo, které Button už dokumentuje:
**`style` se slučuje až za variantní styly** — ověř a zdokumentuj to u všech
komponent (u `Input`/`Textarea` jde `style` na obal a je k tomu `inputStyle`;
u `Select`, `Badge`, `Card` atd. to není jasné).

---

## Mimo rozsah (řeší Toolbox, ne kit)

Uvedeno jen pro orientaci, **neřeš**:

- Ruční `<label>` nad `Select`/`<textarea>` v Etracker modalech (`TeamFormModal.tsx:107-124`,
  `BoulderFormModal.tsx:210-240`, `TopicFormModal.tsx:123`) — `Select.label` i
  `Textarea` z kitu existují.
- `style={{ color: '#EF3838' }}` na `variant="outline"`/`"secondary"` tlačítkách
  (`Boulder.tsx:140`, `TeamFormModal.tsx:144`, `BPMIndexHistoryTable.tsx:119,154`)
  — `danger-outline` i `IconButton variant="danger"` existují.
- `window.confirm()` (2×) → `ConfirmDialog` (po bodu 2).
- `(e: any)` u `Input.onChange` — `InputProps` dědí `InputHTMLAttributes`, typ
  je správný; casty jsou zbytečné.
- `docs/frontend.md` v Toolboxu je zastaralý (odkazuje na smazaný
  `utils/badgeVariant.ts` a verzi 1.5.1) — opraví konzument.

---

## Rychlý přehled pro plánování

| # | Komponenta | Typ | Priorita | Konzument smaže po fixu |
|---|---|---|---|---|
| 1 | Input, Textarea | bug | vysoká | `app.css:23-37` |
| 2 | Modal, Drawer, ConfirmDialog, Popover | bug + API | vysoká | `LeadDrawer.tsx:378-384`, `Analytics.tsx:254-256`, 2× `window.confirm` |
| 3 | Button | bug | střední | `GenerateTestDocumentModal.tsx:144` |
| 4 | useTheme | bug | střední | `__tests__/setup.ts:9-22` |
| 5 | Popover, DropdownMenu | API | střední | `Menu.tsx:68-72`, 3 ruční popovery |
| 6 | SidebarItem | a11y + API | střední | `Menu.tsx:56-108` |
| 7 | Select, Combobox | typy | střední | ~56 castů, `PeriodFilter.tsx` |
| 8 | Timeline, AccordionItem | API | nižší | ruční osa v `FazeSekce.tsx` |
| 9 | Badge | API | nižší | `TypStitek.tsx`, `statusColor` |
| 10 | Accordion | bug (ověřit) | nižší | — |
| 11 | Radio, Checkbox, Switch | a11y + API | nižší | test-workaround v `QuestionnaireForm.test.tsx` |
| 12 | IconButton + leaf komponenty | DX | nižší | `<div>` obaly kolem Tooltip |
| 13 | překryvy | a11y | nižší | — |
| 14 | Input, Textarea | návrh | nízká | 8 raw inputů v Etracker |
| 15 | architektura stylů | poznámka | — | — |
