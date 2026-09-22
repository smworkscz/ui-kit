# UI kit audit handoff 2026-09-22 (Projektovník -> @smworks-cz/ui-kit)

**Datum:** 2026-09-22 · **Konzument:** Projektovník (`smworkscz/projektovnik`, větev `dev`) ·
**Auditovaná verze kitu:** `@smworks-cz/ui-kit` **1.6.0** (přesný pin v `package.json:13`,
`yarn.lock` sha512 `AECKmcD1…`) · **Stav:** 🔴 otevřené, nic z toho není v kitu opravené.

> Tenhle dokument je určený tomu, kdo bude opravovat **přímo UI kit**. Je
> samostatný: každý bod nese (1) co je špatně, (2) evidenci v konzumentovi
> (`file:line` v tomhle repu + citace), (3) mechanismus v kitu, pokud byl
> dohledán v `dist/index.mjs` / `dist/index.d.ts`, (4) navrhovanou změnu API
> a (5) acceptance, tj. co se po opravě v konzumentovi smaže. Všechny prop
> surface byly 2026-09-22 ověřené proti `node_modules/@smworks-cz/ui-kit/dist/index.d.ts`
> (4326 řádků), ne z hlavy. Cesty jsou relativní ke kořeni repa Projektovníku.
>
> Pravidla, se kterými konzument pracuje a která vysvětlují, proč vznikají forky
> místo přebarvení: **žádné focus-ring / hover / disabled overrides na kit
> komponenty, žádné CSS přepisy kit internals** (`CLAUDE.md`, `docs/internals/project-knowledge.md` § 4).
> `resources/css/app.css` proto neobsahuje ani jeden selektor na `sm-ui`,
> `--sm-ui-*` ani `[data-sm-*]`. Veškeré obcházení se děje v JS / inline stylech
> a je vypsané níž.

## Co už NEřešit (vyřešeno v 1.6.0)

Audit `2026-06-23-audit-handoff.md` (9 bodů proti 1.5.1) je celý uzavřený:
`Avatar src` + `forwardRef`, `Drawer disableBodyPadding`, `DatePicker size` do
popoveru + `open`/`onOpenChange`, `Modal size xl`/`width`/`maxHeight`,
`NumberInput fullWidth`, `useConfirm()`, CSS proměnné `--sm-ui-z-overlay`
(99998) / `--sm-ui-z-popover` (99999). Konzument po tom smazal `MobileNavDrawer`,
`BigModal`, vlastní `ConfirmProvider` i DOM hack na DatePicker. Dobrý precedens:
aditivní props, žádný breaking change.

## Priorita

| # | Komponenta | Problém | Dopad v konzumentovi | Sekce |
|---|---|---|---|---|
| 1 | `Popover` | žádný flip / shift / clamp na viewport, clamp měří panel před finálním layoutem | 12+ míst s ručním měřením a magickými čísly, na mobilu vypnutá inline editace úkolů, hook sahající do DOM portálu | A1 |
| 2 | `Popover` | chybí řízené `open` / `onOpenChange` | remount přes `key`, `document.dispatchEvent(Escape)` | A2 |
| 3 | `Combobox` | interní filtr nejde vypnout, neresetuje se při otevření, `loading` dělá input readOnly | jediný blok s uživatelskou vadou bez workaroundu | D |
| 4 | `Modal` | padding těla natvrdo, `className` míří na kartu | záporné marginy navázané na konstanty kitu | E1 |
| 5 | `DropdownMenu` | jen `bottom-*` pozice; klonuje trigger a přepisuje `onClick`; ReactNode `label` ztrácí padding | ruční menu v `MobileTabBar` | C |
| 6 | `Switch` | bez `aria-label` / spread props | matice přepínačů bez accessible name | F |
| 7 | `Select` | bez `size`, bez optgroup, uvnitř `Popover`/`Sheet` nefunguje (nested portal) | disabled option jako nadpis, na mobilu ruční chips/radio místo Selectu | G |
| 8 | Overlaye (cross-cutting) | Escape na `document` bez stacku, `pointer-events` na body, žádný „je otevřený overlay" hook, z-index nad kitem jen magickými čísly | capture-phase listenery, `querySelector('[role=dialog]')`, škála 100000+ | K |
| 9 | Tokeny | barvy, glass a dark mode nejsou exportované | paleta a glass hodnoty opsané z `dist` bundle, `data-theme` + `.dark` nastavované dvakrát | L |
| 10 | Menší gapy | `ConfirmDialog` bez inputu, `Tooltip` střed triggeru (viz migrace), `Checkbox` inline, `NumberInput` bez prázdné hodnoty, `IconButton` bez active, `SidebarItem` bez size, `Slider` bez commit callbacku, `Toast` bez warning, `Link` jen 2 varianty, `Calendar` bez size, `FileUpload` dávkový maxSize | jednotlivé forky a kompromisy | H, E4, E5 |
| 11 | Dokumentace kitu | `/llm/*.md` nelistuje shipnuté props | konzument čte `index.d.ts` jako fallback | M |

---

## A. `Popover`

Aktuální `PopoverProps` (d.ts): `content`, `children`, `position: 'top'|'bottom'|'left'|'right'`
(default `bottom`), `trigger: 'click'|'hover'`, `className`, `style`. Nic víc.
Pro srovnání `TooltipProps` **už má** `autoFlip` (default true), `offset`,
`mode: 'anchor'|'cursor'` — Popover je tedy jediný pozicovaný overlay v kitu bez
collision logiky.

### A1. Chybí collision detection (flip + shift + clamp) a clamp měří špatný rect

**Samostatný issue:** `2026-07-15-popover-collision-flip.md` (repro, měření,
feedback #37 a #65 z produkce). Tady jen shrnutí + kompletní evidence.

**Mechanismus v kitu** (`dist/index.mjs`, 1.6.0): panel je `position: fixed`,
`left = trigger.left + trigger.width/2 - panel.width/2`, pak

```js
Z = Math.max(4, Math.min(Z, G - $.width - 4))   // G = window.innerWidth
U = Math.max(4, Math.min(U, j - $.height - 4))  // j = window.innerHeight
```

Clamp existuje, ale `$` (rect panelu) se čte dřív, než má panel finální
rozměr (během `opening -> open` animace se scale transformem). Pro
`$.width > G` vyjde `G - $.width - 4` záporné a `Math.max(4, …)` skončí na
konstantě **4** = panel přilepený k levé hraně (naměřeno 1280×720, `left: 4`
místo ~685, `top: -4`). Žádný flip na protilehlou stranu, žádný horizontální
shift.

**Evidence v konzumentovi (každý řádek = jeden workaround, který po opravě zmizí):**

| Soubor | Co dělá místo kitu |
|---|---|
| `resources/js/Components/settings/ColorSwatchPicker.tsx:38-48, 137-148` | měří `getBoundingClientRect()` v `onClickCapture`, přepíná `bottom/top/right`; hardcoded `POPOVER_HEIGHT = 340` a práh `centerX < 140`; komentář: „Panel je ~258px (224 obsah + kit padding)" — konzument musí znát vnitřní padding kitu |
| `resources/js/Components/dashboard/widgetSettings.tsx:28-31, 63-71` | stejné měření, `'left'` jen když `spaceLeft >= 280`, jinak `bottom` + `max-sm:w-52` |
| `resources/js/Components/tasks/TaskCard.tsx:196-202` | měří na `pointerenter` + `pointerdown`, **ne na kliku**: `position` je prop, `setPosition` se propíše až dalším renderem, takže v capture fázi téhož kliku by kit četl starou hodnotu |
| `resources/js/Components/tasks/TaskCard.tsx:406-410` | **na mobilu inline pickery (termín / priorita / řešitel) úplně vypnuté** (`editable && !isMobile`), protože kalendář u kraje kanban sloupce vytékal a fixed panel nejde odscrollovat |
| `resources/js/Components/tasks/TaskRow.tsx:242-244`, `TaskBulkBar.tsx:195-197` | `max-w-[calc(100vw-6rem)]` / `-4rem` jako aproximace clampu |
| `resources/js/Components/tasks/TaskAssigneePicker.tsx:16-22`, `TaskGroupPicker.tsx:27-32` | veřejný prop `popoverPosition` existuje **jen** kvůli chybějícímu flipu; call-site v `FeedbackDetailModal.tsx:538-541` musí znát geometrii modalu a posílat `top` |
| `resources/js/Components/shared/MobileTabBar.tsx:136-140` | `style={{ left: 'auto', right: 16 }}` — spoléhá na to, že kit spreaduje user `style` **jako poslední**, takže přebije computed `left` |
| `resources/js/Components/notifications/NotificationsBell.tsx:21-24, 71-82` | totéž + `transform: 'none'`: přebití computed top/left zabije i open animaci (konzument to vědomě obětoval) |
| `resources/js/hooks/useDatePickerViewport.ts` | viz B — celý hook, který hledá kit portál v `document.body` a přepisuje mu inline `top/bottom` |
| `docs/modules/notifications.md:243-246` | popover z tab baru je přes style override centrovaný do středu viewportu, protože kotvení k triggeru u spodní hrany přetékalo |

**Návrh změny API:**

1. Pozici počítat **až z panelu ve finální velikosti** (po layoutu / po
   dokončení animace, nebo měřit před aplikací scale transformu). To samo
   opraví „přilepení na 4 px".
2. `autoFlip?: boolean` (default `true`, stejně jako u Tooltipu): když se panel
   na zvolené straně nevejde, otočit na protilehlou.
3. Horizontální i vertikální **shift** (posun v ose, ve které se panel
   centruje) tak, aby zůstal v `[4, viewport - 4]` — tj. `@floating-ui`
   `flip()` + `shift()` sémantika. Panel nesmí nikdy skončit mimo viewport,
   protože je `fixed` a scroll ho nezachrání.
4. Volitelně `align?: 'start' | 'center' | 'end'` (viz A3).

**Acceptance:** trigger 20 px od spodní hrany viewportu na 375×667 → panel
celý viditelný. Trigger v pravém horním rohu → panel posunutý doleva, ne
odříznutý. `TaskCard` inline editace jde zapnout i na mobilu, `popoverPosition`
propy, `POPOVER_HEIGHT`, `useDatePickerViewport` a `max-w-[calc(100vw-…)]`
hacky se smažou.

### A2. Chybí řízené `open` / `onOpenChange`

Popover je čistě uncontrolled. Konzument nemá jak ho zavřít po výběru
položky (single-select picker), ani jak ho otevřít programově.

| Soubor | Workaround |
|---|---|
| `resources/js/Components/tasks/TaskModal.tsx:389-394` | „UI kit `Popover` nemá controlled `open` prop, takže po výběru remountujeme přes `key` inkrement" (`creatorPopoverKey`) |
| `resources/js/Components/projects/EditProjectModal.tsx:66` | stejný remount klíč pro výběr vlastníka |
| `resources/js/Components/tasks/TaskCard.tsx:86-97` | `document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))` — jediný způsob, jak zavřít zvenčí, je syntetický Escape na `document`; zavře **všechny** otevřené popovery, ne jen ten jeden |
| `resources/js/Components/tasks/TaskCard.tsx:69-77` | wrapper `StopPropagation` má komentář, že `mousedown` propagation **nesmí** být stopnutá, protože kit má outside-click close na nativním document `mousedown` listeneru — jinak se popovery navzájem nezavírají |

**Návrh:** `open?: boolean`, `defaultOpen?: boolean`, `onOpenChange?: (open: boolean) => void`
přesně jako už má `DatePicker` (1.6.0). Outside-click a Escape volají
`onOpenChange(false)`; v controlled módu kit stav sám nemění.

**Acceptance:** `<Popover open={open} onOpenChange={setOpen}>` zavře panel po
`setOpen(false)` z obsahu; `creatorPopoverKey`, remount v `EditProjectModal`
a `closeAllPopovers()` (syntetický Escape) se smažou.

### A3. Chybí zarovnání k rohu a padding escape hatch

- Popover umí jen `top/bottom/left/right` centrované na trigger. Panel
  otevřený „doleva nahoru od ikonky" (emoji picker u komentáře) nejde.
  Konzument proto Popover **nahradil vlastním** `absolute` panelem včetně
  outside-click, Escape a směrového flipu:
  `resources/js/Components/comments/ReactionPicker.tsx:32-47`, precedens
  `resources/js/Components/feedback/FeedbackTagPicker.tsx:14-45` (historicky
  kvůli z-index válce s BigModalem, dnes technicky obsoletní, ale drží se).
- Panel má vlastní vnitřní padding a nejde ho vypnout jinak než
  `className="!p-0"`. To je na **9 místech**: `TaskAssigneePicker.tsx:114`,
  `TaskGroupPicker.tsx:140`, `TaskAssigneeManager.tsx:116`, `TaskCard.tsx:158, 240, 337`,
  `TaskBulkBar.tsx:193`, `TaskModal.tsx:1313`, `EditProjectModal.tsx:253`
  (všechno `resources/js/Components/…`). `!important` utilita funguje jen
  proto, že padding je na tom samém elementu jako `className`; u Modalu
  (E1) to už neplatí.

**Návrh:** `align?: 'start' | 'center' | 'end'` (relativně k ose pozice) a
`padding?: boolean | number | string` (nebo `disablePadding`), konzistentně
s `Drawer.disableBodyPadding`.

### A4. Nested portal: kit `Select` uvnitř `Popover` / `Sheet` nefunguje

Konzument to považuje za známý problém a Selecty do popoverů/sheetů
nedává:

- `resources/js/Components/dashboard/widgetSettings.tsx:12-13` — „Uvnitř popoveru záměrně ŽÁDNÉ kit Selecty (nested portal nad portal) — jen kompaktní chips/radio primitivy z tohoto souboru."
- `resources/js/Pages/Tasks/Index.tsx:1079-1083` — celé mobilní filtrování/řazení je ručně z chips + radio řádků místo Selectů, protože jsou v `Sheet`u.
- `resources/js/Pages/Projects/Index.tsx:309-310` — filtr klienta je na desktopu `Select`, na mobilu (v Sheetu) něco jiného.
- `docs/modules/tasks.md:186`, `docs/modules/projects-portfolios.md:322`.

Přesný symptom není v repu zapsaný (pravděpodobně: dropdown Selectu se
renderuje do `body` na `--sm-ui-z-popover` 99999, Sheet/Popover je na
stejné vrstvě nebo nad ní, a outside-click handler rodiče považuje klik do
portálu dítěte za klik ven a zavře ho). **Prosím reprodukovat v kitu:**
`Sheet` > `Select` a `Popover` > `Select`, kliknout na option. Očekávané:
dropdown Selectu nad rodičem a klik do něj rodiče nezavře (portál dítěte
patří do „inside" rodiče — typicky přes `contains()` na portal node nebo
sdílený kontext overlay stacku, viz K1).

---

## B. `DatePicker` / `Calendar`

### B1. Kalendář vytéká pod spodní hranu (feedback #65) — stejná příčina jako A1

DatePicker používá kit Popover, takže pole nízko na obrazovce otevře
kalendář pod sebe a spodní týdny jsou mimo viewport (poprvé hlášeno v
modalu nového úkolu, podruhé v detailu úkolu).

Workaround `resources/js/hooks/useDatePickerViewport.ts:3-62` je
**nejkřehčí kód v konzumentovi**: po otevření najde portál kitu v
`document.body` podle `element.style.position === 'fixed' && element.style.zIndex.includes('--sm-ui-z-popover')`,
přepíše mu inline `top/bottom/transformOrigin` a drží to přes
`MutationObserver(document.body)` + capture `scroll`/`resize`. Nasazený je
jen v `CreateTaskModal` a `TaskModal`; **šest dalších DatePickerů ho nemá**
(`DuplicateTaskModal`, `ApplyTemplateModal`, `CreateProjectModal`,
`AllocationModal`, `Pages/Activity`, `Pages/DaysOff`) a tam to vytéká dál.
Jakýkoli refaktor portálu v kitu tenhle hook tiše rozbije.

**Řeší A1.** Acceptance: hook se smaže.

### B2. `Calendar` nemá `size`, rozměry buněk jsou fixní

`resources/js/Components/tasks/TaskCard.tsx:242-246`: „UI kit Calendar nemá
size prop (fixed dimensions)" → wrapper `style={{ zoom: 0.85 }}` (nestandardní
CSS `zoom`, protože `transform: scale` nešetří layout box). `TaskCard.tsx:188-193`
z toho odvozuje `CALENDAR_POPOVER_HEIGHT = 340` („Kit Calendar kreslí vždy 6
řádků, buňka min 44px → ~390px … kdyby kit změnil rozměry buňky, upravit").

**Návrh:** `size?: 'sm' | 'md'` na `Calendar` (a protáhnout ho z
`DatePicker size`, který dnes mění jen trigger + od 1.6.0 popover, ale sám
Calendar jako standalone komponenta size nemá).

---

## C. `DropdownMenu`

Aktuální `DropdownMenuProps`: `trigger`, `items`, `position: 'bottom-left' | 'bottom-right'`,
`triggerOnRightClick`, `className`, `style`.

### C1. Jen `bottom-*` pozice

**Samostatný issue:** `2026-07-16-dropdownmenu-top.md`. Trigger u spodní hrany
(mobilní tab bar, sticky footer) otevře menu dolů mimo obrazovku; není ani
explicitní `top-*`, ani auto-flip.

Workaround `resources/js/Components/shared/MobileTabBar.tsx:29-30, 67-68`:
profil menu je ručně poskládané z kit `Popover position="top"` + vlastních
button řádků (`menuRow`), tj. **duplikuje styling položek DropdownMenu**
(a dědí A1 problémy Popoveru, viz `MobileTabBar.tsx:136-140`).

**Návrh:** `position` rozšířit o `'top-left' | 'top-right'` + autoFlip
(sdílet collision logiku s A1).

### C2. Trigger se klonuje a `onClick` konzumenta se přepíše

`resources/js/Components/projects/SidebarPortfolios.tsx:220-223`: „**BEZ
`onClick`** — UI kit DropdownMenu si trigger klonuje a sám attachne handler.
Vlastní `onClick` (i s `stopPropagation`) by jejich logiku přepsal, dropdown
by se neotevřel."

**Návrh:** při `cloneElement` handler **skládat** (zavolat původní
`props.onClick`, pak vlastní), ne přepsat. Platí i pro Popover/Tooltip,
pokud dělají totéž.

### C3. ReactNode `label` ztrácí padding, `shortcut` je jen string

`docs/ui-kit/dropdownmenu.md:42-49` a `resources/js/Components/shared/Sidebar.tsx:391-394`:
položka s ReactNode `label` se renderuje „no padding", takže vypadne ze svislé
mřížky ostatních položek (nižší řádek, text začíná jinde). Konzument proto
nechává `label` string a badge tečku „pašuje" do `icon` slotu
(`docs/modules/changelog.md:97-99`). `shortcut` je `string`, na badge se
použít nedá.

**Návrh:** ReactNode label dostane stejný padding jako string (nebo
samostatný `render`/`suffix` slot pro badge), `shortcut?: React.ReactNode`.

---

## D. `Combobox`

Aktuální `ComboboxProps` (výřez): `options`, `value`, `onChange`,
`onInputChange`, `loading`, `multiple`, `clearable`, `allowCustom`,
`renderOption`, `notFoundContent`, `footer`, `size`. **Žádný**
`filterOption` / `shouldFilter`.

Všechna evidence je v `resources/js/Components/tasks/OpCodeSelect.tsx` (výběr
OP kódu výkazu, async search proti Vykazovníku). Pozitivní poznámka odtud
(`:32-33`): migrace **na** kit Combobox konzumentovi opravila vlastní bug
„neotevírá se" — portál, klávesnice, click-outside z jednoho místa fungují dobře.

### D1. Interní client-side filtr podle labelu nejde vypnout (feedback #54)

**Samostatný issue:** `2026-07-16-combobox-async-filter.md`. Při
`onInputChange` (server-side search) kit stejně filtruje `options` proti
napsanému textu podle `label`. Server vrátí výsledky nalezené podle jiného
pole (název zakázky, klient), Combobox je zahodí → prázdný dropdown.

Workaround `OpCodeSelect.tsx:172-178`: `label` obsahuje kód + název + klienta
(`"OP-26-216 · BPM projekt Klínovka · Klient"`), aby interní filtr matchnul;
vizuál položky řeší `renderOption`, ale **zobrazená vybraná hodnota nese
celý slepený label** (kompromis). Navíc `OpCodeSelect.tsx:207`:
`options={options as unknown as { value: string; label?: string }[]}` — jediný
TypeScript cast na kit prop v celém repu, protože `ComboboxOption` nedovolí
extra pole pro `renderOption`.

**Návrh:** `filterOption?: boolean | ((input: string, option) => boolean)`
(antd pattern), default `true`; `false` = žádný klientský filtr. Plus
`ComboboxOption` generický / s `[key: string]: unknown`, ať `renderOption`
může číst vlastní pole.

### D2. Filtr se neresetuje při otevření — uživatelská vada bez workaroundu

**Samostatný issue:** `2026-08-28-combobox-filter-reset-on-open.md`. Sync
effect při nefokusovaném inputu nastaví text inputu na label vybrané option
(dep `[value, options, focused]`, běží po každém přísunu options). Interní
filtr `label.includes(inputText)` se při focusu/otevření neresetuje.
Důsledek: Combobox s předvyplněnou hodnotou po otevření nabídne **jen
vybranou položku**; zbytek ~74 předem načtených options je odfiltrovaný
textem, který uživatel nenapsal. Clear button smaže i selection, ne jen text.

**Návrh:** při otevření dropdownu filtrovat až od prvního reálného
keystroke (react-select / antd chování); text vybrané option v inputu
nepovažovat za filtr.

### D3. `loading` dělá input `readOnly` a zahazuje keystrokes

`OpCodeSelect.tsx:51-53`: „kit `loading` prop dělá input readOnly a zahazuje
keystrokes (stejný symptom jako #54), což u psaní během načítání nechceme."
Konzument drží stínový `loadingActive` stav, který kitu nikdy nepředá, a
kit `loading` dostává jen server-side search. `OpCodeSelect.tsx:144-147`:
při abortu letícího requestu je nutné defenzivně `setLoading(false)`, jinak
input zůstane trvale zamčený.

**Návrh:** `loading` = jen spinner místo ikony (jak říká JSDoc „Zobrazí
spinner místo ikony vyhledávání"), input zůstává editovatelný. Kdo chce
zamknout, má `disabled`.

### D4. Kit tiše mění text inputu bez notifikace

`OpCodeSelect.tsx:254-257`: kit si viditelný input při blur/click-outside
čistí sám, konzumentův `query` stav pak drží starý text a `notFoundContent`
hlásí „nenalezeno" bez requestu. **Návrh:** volat `onInputChange('')` (nebo
`onInputReset`) pokaždé, když kit input text změní sám.

---

## E. `Modal`

Aktuální `ModalProps`: `open`, `onClose`, `title`, `titleSlot`, `footer`,
`size: sm|md|lg|xl|fullscreen`, `width`, `maxHeight`, `zIndex`,
`closeOnOverlay`, `closeOnEscape`, `dismissable`, `showClose`,
`showHeaderDivider`, `className`, `style`. Pro srovnání `DrawerProps` **má**
`bodyStyle`, `bodyClassName`, `disableBodyPadding` (přidáno v 1.6.0 po
minulém auditu) — Modal stejný ventil nedostal.

### E1. Padding těla `20px 24px` natvrdo, `className` míří na kartu

**Samostatný issue:** `2026-08-28-modal-body-padding.md`. Z buildu:

```js
jsxs("div", { ref, role: "dialog", className: m /* karta, bez paddingu */ },
  children: [ header,
    jsx("div", { style: { flex: 1, overflowY: "auto", padding: "20px 24px" }, children }),
    footer ])
```

`className="!p-0"` je no-op. Workaround `resources/js/Components/tasks/TaskModal.tsx:1175-1181`:
full-bleed prvky ruší padding zápornými marginy `-mt-5 -mx-6` (navázáno na
přesné hodnoty 20/24 px v kitu) a wrapper kvůli tomu **nesmí mít
`overflow-hidden`**.

**Návrh:** `disableBodyPadding?: boolean` + `bodyClassName?: string` +
`bodyStyle?: React.CSSProperties`, 1:1 s Drawerem.

### E2. Responsive fullscreen pod breakpointem není v API

`TaskModal.tsx:1169-1172`: devět `!important` utilit
(`max-md:!h-[100dvh] max-md:!max-h-[100dvh] max-md:!w-full max-md:!max-w-none max-md:!rounded-none max-md:!border-0 md:!h-[92vh] …`)
kvůli „fullscreen na mobilu, karta na desktopu". Funguje jen díky tomu, že
`className` jde na kartu.

**Návrh:** `fullscreenBelow?: 'sm' | 'md' | 'lg'` nebo responsive `size`
(`size={{ base: 'fullscreen', md: 'xl' }}`).

### E3. Focus trap počítá i `display:none` elementy

**Samostatný issue:** `2026-07-16-modal-focus-trap-hidden.md`. Trap staví
first/last z `querySelectorAll` focusable selektorů bez filtru na viditelnost.
Když je DOM-poslední focusable skrytý (TaskModal na `<md` schovává neaktivní
taby přes `max-md:hidden`), wrap check `activeElement === last` nikdy
nenastane a Tab uteče z dialogu. Bez workaroundu (nízký dopad: hardware
klávesnice na telefonním viewportu).

**Návrh:** filtrovat kandidáty přes `el.checkVisibility?.() ?? el.offsetParent !== null`.

### E4. `ConfirmDialog` / `useConfirm` nepodporuje vlastní obsah (input)

`resources/js/Components/projects/EditProjectModal.tsx:402-406` a
`docs/modules/projects-portfolios.md:306-308`: type-to-confirm smazání
projektu (napsat slug) musí být **vnořený ručně drátovaný `Modal`**,
protože `ConfirmOptions` nemá slot na tělo ani validaci potvrzení.

**Návrh:** `ConfirmOptions.content?: React.ReactNode` (nebo
`render: (ctx) => ReactNode`) + `confirmDisabled?: boolean` / `validate`.

### E5. Chrome-less varianta (lightbox)

`resources/js/Components/feedback/ScreenshotLightbox.tsx:16-33`: vlastní
`createPortal` + Escape + body scroll lock, protože Modal nejde mít bez
karty/paddingu/title s obrázkem na 92vw/vh. Nižší priorita — po E1 +
`showClose={false}` + `title` undefined by možná stačil `width="92vw"`;
ověřit, jestli karta bez title nemá prázdný header.

---

## F. `Switch` — `aria-label`

**Samostatný issue:** `2026-07-16-switch-aria-label.md`. `SwitchProps` (d.ts,
ověřeno 1.6.0): `checked, onChange, label, disabled, size, className, style`.
Bez `aria-label`, bez spread props. Root je `<label htmlFor>` s vlastním
`onClick`, takže obalit sr-only `<label>`em je nested label (invalid) a
accessible name stejně nedodá.

Evidence: `resources/js/Components/profile/NotificationPreferencesSection.tsx:147-149`
(matice typ × kanál, labely kanálů jen v hlavičce sloupců; `title` na buňce
je pro SR nedostatečné).

**Návrh:** `aria-label?: string` + `aria-labelledby?: string`, případně
`...rest` spread na `<input>`. Totéž zkontrolovat u `Checkbox`, `Radio`,
`Slider`, `Rating`.

---

## G. `Select`

Aktuální `SelectProps` (výřez): `value`, `onChange`, `multiple`, `searchable`,
`clearable`, `loading`, `error`, `onSearch`, `creatable`, `chipDisplay`,
`renderOption`, `renderValue`, `label`, `required`, `placeholder`,
`maxDropdownHeight`. **Žádný `size`.**

### G1. Nemá `size`

`docs/ui-kit/datepicker.md:60`: Select jede napevno na md výšku, takže v
filtračním řádku vedle `DatePicker size="sm"` / `Input size="sm"` je o 6 px
vyšší; konzument tam `size` u sousedů vynechává (`Pages/Activity/Index.tsx`).

**Návrh:** `size?: 'sm' | 'md' | 'lg'` shodně s Input/DatePicker/Combobox.

### G2. Nezná optgroupy

`resources/js/lib/templateVisibility.ts:58-74`: sekce se oddělují
`disabled` option s názvem skupiny (`{ value: '__scope_…', disabled: true }`)
— vypadá jako nadpis, nejde vybrat, ale je to a11y nesprávně a sentinel
hodnoty se musí filtrovat downstream. Také `docs/modules/templates.md:380-381`.

**Návrh:** `options: (SelectOption | { label: string; options: SelectOption[] })[]`
nebo `groups` prop (`SelectGroup` typ v d.ts už existuje, ověřit, jestli je
napojený na `options`).

### G3. Uvnitř `Popover` / `Sheet` nefunguje

Viz A4.

### G4. Portálový dropdown rozbíjí container-scoped focus tracking

`resources/js/Components/tasks/QuickAddTaskRow.tsx:121-123`: zavření řádku
při odchodu fokusu se dělá přes `setTimeout(120)`, protože dropdown Selectu
je v portálu a fokus krátce opustí kontejner. `CreateTaskModal.tsx:380-382`:
fokus na chybné pole se dělá `querySelector('input:not([readonly])')` do
kit DOM — kit form controls nemají imperativní `focus()` API (ref).

**Návrh:** `forwardRef` na Select/Combobox/DatePicker s `focus()`; volitelně
`onOpenChange` na Selectu (Combobox ho má), ať se dá dropdown stav sledovat
bez hádání timeoutů.

---

## H. Menší komponenty (jeden bod = jeden fork nebo kompromis v konzumentovi)

| Komponenta | Gap | Evidence | Návrh |
|---|---|---|---|
| `Tooltip` | pozicuje na střed triggeru; u velmi širokých triggerů (Gantt bar 1500 px, sahá mimo viewport) tooltip dopadne mimo obrazovku | `resources/js/Components/portfolios/GanttChart.tsx:794-803, 3611-3650` — vlastní follow-cursor popup s clampem | **kit už má `mode='cursor'` + `autoFlip`** (d.ts 1.6.0). Není to bug kitu, ale migrace na straně konzumenta; jen ověřit, že `mode='cursor'` clampuje obě hrany (konzument měl bug s flipem přes `translateX` za levou hranu) |
| `Checkbox` | renderuje se jako inline element, `space-y-*` na něj nefunguje, checkboxy se slévají do řádku | `resources/js/Components/projects/GanttExportModal.tsx:156-158` | root `display: inline-flex` → `flex` (nebo `block?: boolean`) |
| `NumberInput` | nemá prázdný / `null` stav („není nastaveno") | `resources/js/Components/users/CapacityField.tsx:18-24` — plain `Input` + ruční parse, protože úvazek jde smazat | `value: number \| null`, `onChange(null)` při prázdném poli, `allowEmpty` |
| `IconButton` | nemá `active` / `pressed` stav (toggle v toolbaru) | `resources/js/Components/shared/RichTextEditor.tsx:147-154` — vlastní kopie komponenty, protože přebarvit kit je proti pravidlům konzumenta | `active?: boolean` (+ `aria-pressed`) |
| `SidebarItem` / `AppSidebar` | `SidebarItem` má interní 13 px font bez `size`; `AppSidebar` jen edge-attached, bez collapse tlačítka | `resources/js/Components/shared/Sidebar.tsx:223-227` (vlastní `NavRouteItem`), `docs/design.md:37, 256-258` (floating `<aside>` místo `AppSidebar`), `docs/ui-kit/appsidebar.md:28-30` | `size` na SidebarItem; `AppSidebar variant='floating'` + `collapsible` |
| `Slider` | žádný commit callback (`onChangeCommitted` / `onDragEnd`) | `resources/js/Components/profile/ViewPreferencesSection.tsx:103-107` — 500 ms debounce + `draft` stav, jinak request za každý krok | `onChangeEnd?: (value) => void` |
| `Toast` | `ToastVariant = 'info' \| 'success' \| 'error'`, chybí `warning` | `docs/ui-kit/README.md:31` | přidat `warning` |
| `Link` | jen `default` / `danger` | `docs/modules/tasks.md:200` — vlastní `<a>` pro primary pill | `variant: 'primary' \| 'muted'`, nebo `className` průchod na `<a>` |
| `Input` | inline-flex s intrinsic šířkou; clear X absolutně k wrapperu „plavalo mimo pole" bez `fullWidth` + `w-full` wrapperu | `docs/modules/templates.md:537-540` | clear ikonu pozicovat k inputu, ne k wrapperu; `fullWidth` default při `label` |
| `Calendar` | bez `size` | viz B2 | |
| `FileUpload` | `maxSize` zamítne **celou dávku** (jeden soubor nad limit → `onFiles` se nezavolá vůbec); žádné dedupe v `multiple`; `helperText` a `buttonLabel` nejsou v `/llm/` docs | `docs/ui-kit/fileupload.md:24-25, 41-45` | odmítnout jen vadný soubor + `onReject(files, reason)`; dedupe podle `name+size+lastModified`; docs |
| `Drawer` | jen edge-attached; „floating panel" = ruční `style` override `top/bottom/left/right/width/borderRadius/border` s barvami `panelBorder` opsanými per theme | `resources/js/Layouts/AppLayout.tsx:451-484` | `variant?: 'edge' \| 'floating'` (offset + radius), nebo exportované tokeny (L) |

---

## K. Cross-cutting: eventy kit overlayů a z-index

### K1. Escape se hlídá na `document` bez overlay stacku

Kit Modal/Sheet/Popover registrují Escape na `document` (bubble). Cokoli,
co konzument vykreslí **nad** kit overlay, musí Escape odchytit v capture
fázi a `stopPropagation`, jinak se pod ním zavře celý dialog:

- `resources/js/Components/tour/TourProvider.tsx:231-233` (průvodce nad modalem)
- `resources/js/Components/shared/RichTextEditor.tsx:420-425, 716-719` (slash/mention menu, link editor uvnitř TaskModalu — Escape by zavřel detail úkolu i s rozepsaným textem)
- `docs/frontend-patterns.md:287`, `docs/modules/tour.md:115-118`

**Návrh:** overlay stack v kitu (kontext): Escape zavře jen **nejvyšší**
overlay, každý overlay se při mountu registruje. Nested Modal > Popover >
vlastní vrstva pak funguje bez capture hacků. Stejný stack řeší A4
(outside-click ignoruje kliky do portálů potomků).

### K2. Otevřený `Modal` vypíná `pointer-events` na `body`

`resources/js/Components/tour/TourOverlay.tsx:70-72`: „otevřený modal z UI
kitu vypíná kliky na `body` a bez `pointerEvents: 'auto'` explicitně na
kořeni by tlačítka průvodce nešla zmáčknout." Sourozenci modalu (portály
konzumenta) jsou tím vyřazené.

**Návrh:** místo `body { pointer-events: none }` použít `inert` na obsahu
aplikace (ne na `body`), nebo pointer-events vypínat jen na app root
elementu, který si kit nechá nakonfigurovat (`ToasterProvider`-style
`appRoot`).

### K3. Není hook „je otevřený kit overlay"

`resources/js/hooks/useKeyboardShortcuts.ts:9-10, 40`: globální zkratky se
vypínají přes `document.querySelector('[role="dialog"], [aria-modal="true"]')`.
**Návrh:** `useOverlayState()` / `useOverlayStack()` export z kitu (napojený
na K1).

### K4. z-index: CSS proměnné existují, ale konzument dál drží škálu nad kitem magickými čísly

Po 1.6.0 kit čte `--sm-ui-z-overlay` (99998) a `--sm-ui-z-popover` (99999).
Konzument ale potřebuje vrstvy **nad** kitem (feedback overlay, lightbox,
confetti, tour, editor menu) a nemá pro ně pojmenované tokeny, takže si je
odvozuje ručně:

| Soubor | Hodnota |
|---|---|
| `resources/js/lib/celebrate.ts:3-9` | 100000 (canvas confetti nad Modalem, pod feedbackem) |
| `resources/js/Components/feedback/FeedbackToggle.tsx:30-36` | 100010 |
| `resources/js/Components/feedback/FeedbackPlacingOverlay.tsx:39-43` | 100005 |
| `resources/js/Components/feedback/ScreenshotLightbox.tsx:12, 40` | 100020 |
| `resources/js/Components/shared/MobileTabBar.tsx:71-79` | podmíněně `z-[99999]` při otevřeném draweru (mezi kit overlay a kit panel není kam se vklínit) |
| `resources/js/Components/tour/TourProvider.tsx:264-266` | `zIndex={scope ? 99999 : 100}` |
| `resources/js/Components/shared/RichTextEditor.tsx:283, 295, 343, 355, 418` | 100000 (5 ručních portálů) |
| `resources/js/lib/feedbackCapture.ts:591`, `GanttChart.tsx:3618, 3643` | 99999 / 9999 |

**Návrh:** dokumentovat a exportovat celou škálu jako tokeny (`--sm-ui-z-base`,
`-overlay`, `-panel`, `-popover`, `-toast`, `-above-all`) + JS konstanty
(`Z_INDEX.overlay` …), a garantovat, že nic v kitu nesahá nad `-popover`
kromě toastů. Pak si konzument definuje vlastní vrstvy relativně.

### K5. `data-*` atributy neprojdou na DOM

`docs/modules/tour.md:174-175`: `data-tour` se musí dávat na wrapper, ne na
kit komponentu, protože atribut nemusí projít. **Návrh:** spread `...rest`
(minimálně `data-*` a `aria-*`) na root element všech komponent; souvisí s F.

---

## L. Tokeny a theming

- **Barvy:** `tailwind.config.js:16-32` má ručně opsanou brand paletu (10
  odstínů kolem `#FC4F00`) a danger paletu s komentářem „UI kit brand
  orange … (variant='primary' v UI kit Buttonu)". Kit neexportuje tokeny ani
  Tailwind preset.
- **Glass:** `resources/js/Components/shared/MobileTabBar.tsx:25-27, 80`:
  „Povrch záměrně kopíruje glass kit Draweru (panelBg 0.65 + blur(32px)
  saturate(1.4) + panelBorder + shadow — hodnoty z dist bundle 1.6.0)".
  Hodnoty opsané z buildu do Tailwind arbitrary values; každá změna v kitu
  je rozjede. Stejně `AppLayout.tsx:474-484` (border barvy `panelBorder` per theme).
- **Dark mode:** `resources/js/hooks/useTheme.ts:7-27` musí nastavovat
  `data-theme` na `<html>` (pro kit) **i** `class="dark"` (pro Tailwind
  `dark:`). Kit by mohl publikovat Tailwind preset s
  `darkMode: ['class', '[data-theme="dark"]']` nebo naopak respektovat `.dark`.
- **`@tailwindcss/forms`:** `tailwind.config.js:72-74` — plugin musí být
  vypnutý projektově, protože přepisuje styling kit inputů (větší padding,
  jiný focus). Kit styling není specificity-safe proti standardnímu pluginu.
- **Label typografie:** `resources/js/Components/shared/FieldLabel.tsx:9-18`
  re-hardcoduje uppercase label kitu (Zalando Sans Expanded, 10 px) pro
  vlastní prvky, protože label existuje jen jako prop formulářových
  komponent, ne jako samostatná komponenta/token.

**Návrh:** `@smworks-cz/ui-kit/tokens` (CSS vars + JS objekt: paleta, glass
surface, radius, z-index, typografie labelu), `@smworks-cz/ui-kit/tailwind-preset`,
a exportovaný `FieldLabel` / `Label` primitiv.

---

## M. Dokumentace kitu (`/llm/*.md`) nelistuje shipnuté props

Konzument má natvrdo pravidlo číst `dist/index.d.ts` jako fallback
(`CLAUDE.md`, `docs/ui-kit/README.md:17`), protože `/llm/` docs zaostávají:

- `datepicker.md`: chybí `open` / `defaultOpen` / `onOpenChange` (v d.ts jsou).
- `fileupload.md`: chybí `helperText`, `buttonLabel` (přebije název souboru).
- `modal.md`: `maxHeight`, `width`, `titleSlot`, `dismissable`; `drawer.md`:
  `disableBodyPadding`, `bodyClassName`; `avatar.md`: `src`; `numberinput.md`:
  `fullWidth`; `confirmdialog.md`: `useConfirm`.
- `combobox.md`: chování interního filtru (D1, D2) a `loading` (D3) není
  popsané vůbec.

**Návrh:** generovat `/llm/<component>.md` z `index.d.ts` (JSDoc je v d.ts
kompletní a česky), ať docs nemůžou zaostat.

---

## Pořadí, ve kterém to konzument uvítá

1. **A1 + A2** (Popover collision + controlled) — odemkne smazání
   `useDatePickerViewport`, `popoverPosition` propů, `closeAllPopovers`,
   remount klíčů, `max-w` hacků a zapnutí mobilní inline editace úkolů.
2. **D1 + D2 + D3** (Combobox) — jediná vada viditelná uživatelům bez workaroundu.
3. **E1** (Modal body padding, kopie Drawer API) — triviální, smaže záporné marginy.
4. **C1, F, K5** (DropdownMenu top, Switch aria-label, data-* spread) — malé, a11y.
5. **K1 + K2 + K3** (overlay stack) — architektonické, ale řeší A4, Escape
   hacky i `querySelector('[role=dialog]')` najednou.
6. **L + M** (tokeny, preset, generované docs).

Po vyřešení prosím doplnit do tohoto souboru banner „✅ VYŘEŠENO (verze
x.y.z)" per bod a konzument workaroundy odstraní (stejný postup jako po
2026-06-23).
