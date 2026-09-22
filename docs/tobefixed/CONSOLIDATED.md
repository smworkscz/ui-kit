# Konsolidovany seznam oprav UI kitu (2026-09-22)

Sloucene feedbacky z Projektovniku (P), Toolboxu (T) a SamHubu (S). Auditovana verze kitu: 1.6.0,
opravy jsou v pracovni kopii pro dalsi verzi (navrh release notes: `docs/release-notes-1.7.0.md`).
Stav: `[x]` hotovo, `[ ]` otevrene, `[-]` zamerne vynechano (viz poznamka).

## Overeni

- `npx tsc --noEmit` na knihovne i preview: bez chyb (starsi chyby v CopyButtonPage, MobileDataCardPage,
  NavbarPage, ProgressPage a Sidebar.tsx jsou opravene take).
- `yarn build` (tsup) a `vite build` preview prochazi.
- SSR test: vsechny komponenty se vykresli pres `renderToString` v cistem Node bez `window` / `matchMedia`
  a bez varovani Reactu.
- `scripts/smoke-preview.mjs` (`yarn test:preview`) overuje overlay stack v prohlizeci (Select / Popover /
  ConfirmDialog v Modalu a Draweru, poradi Escape, focus trap, barva placeholderu, Enter ve Spotlightu).
  Bezi proti `yarn preview` (57/57), bez roota staci rozbalit `libnspr4`, `libnss3`, `libasound2`
  do `LD_LIBRARY_PATH` (postup v hlavicce skriptu a v README).
- Toast: novy kompaktni vzhled (barevny ramecek podle varianty, bez leveho pruhu), `content` volitelny,
  oprava sbaleneho stacku pri ruzne vysokych toastech (overeno screenshoty v obou tematech).

## Zmeny vychoziho chovani (viz release notes, sekce Notes)

- `Button variant="secondary"` ma jemne tonovane pozadi (S-16).
- Toasty lezi v nove vrstve `--sm-ui-z-toast` (100050) nad vsemi overlayi kitu.
- Blokovy Checkbox je jen za prop `block` (vychozi inline-flex beze zmeny); Textarea vynechava prazdny
  spodni radek jen u `variant="inline"`, vychozi varianta beze zmeny.
- `Select` / `Combobox` / `NumberInput` maji typovane `onChange` (misto `any`); boolean promenna
  v `multiple` / `clearable` / `allowEmpty` potrebuje cast nebo diskriminovany zapis.

## A. Overlay infrastruktura (cross-cutting)

- [x] A1 Overlay stack: Escape zavira jen nejvyssi overlay (P-K1, T-2.3)
- [x] A2 Outside-click ignoruje kliky do portalu potomku (Select v Popoveru / Sheetu) (P-A4, P-G3)
- [x] A3 Vrstveni: vnoreny overlay dostane z-index nad rodicem, popovery uvnitr overlayu nad nim (T-2.1)
- [x] A4 `useOverlayState()` hook - je otevreny kit overlay (P-K3)
- [x] A5 Z-index tokeny: CSS promenne + JS konstanta `Z_INDEX`, dokumentace v README a DESIGN_SYSTEM (P-K4, T-2.4)
- [x] A6 Modal: focus trap filtruje skryte (display:none) elementy (P-E3)
- [x] A7 Drawer / Sheet: focus trap + vraceni fokusu na trigger (T-13)
- [x] A8 `prefers-reduced-motion`: globalni respekt v overlay animacich (T-13)
- [-] A9 Modal `pointer-events` na body (P-K2) - kit body pointer-events nevypina; overeno v kodu, jen `overflow: hidden`. Nic k oprave.

## B. Popover

- [x] B1 Collision detection: flip + shift + clamp, mereni az po layoutu (P-A1, P-B1)
- [x] B2 Controlled `open` / `defaultOpen` / `onOpenChange` (P-A2, T-5)
- [x] B3 `align: 'start' | 'center' | 'end'`, `offset` (P-A3, T-5)
- [x] B4 `disablePadding` / `padding` (P-A3)
- [x] B5 `closeOnClickInside` + `content` jako funkce `(close) => ReactNode` (T-5)
- [x] B6 Trigger onClick se sklada, ne prepisuje (P-C2)

## C. DropdownMenu

- [x] C1 `position` rozsireno o `top-left` / `top-right` + autoFlip (P-C1, T-5)
- [x] C2 Controlled `open` / `defaultOpen` / `onOpenChange` (T-5)
- [x] C3 ReactNode `label` dostane stejny padding jako string (P-C3)
- [x] C4 `shortcut` jako ReactNode (P-C3)
- [x] C5 Trigger onClick se sklada (P-C2) - trigger je obalen divem, vlastni onClick na triggeru zustane funkcni

## D. Combobox

- [x] D1 `filterOption?: boolean | (input, option) => boolean` (P-D1)
- [x] D2 `ComboboxOption` dovoluje extra pole (`[key: string]: unknown`) (P-D1)
- [x] D3 Filtr se resetuje pri otevreni; text vybrane option se nepovazuje za filtr (P-D2)
- [x] D4 `loading` nedela input readOnly (P-D3)
- [x] D5 `onInputChange` se vola i kdyz kit sam zmeni text inputu (P-D4)
- [x] D6 Genericke typy `value` / `onChange` svazane s `multiple`, hodnoty `string | number` (T-7)

## E. Select

- [x] E1 `size: 'sm' | 'md' | 'lg'` (P-G1)
- [x] E2 Optgroupy: `options` prijima `{ label, options: [] }` (P-G2)
- [x] E3 `forwardRef` + `focus()` (P-G4)
- [x] E4 `onOpenChange` (P-G4)
- [x] E5 Genericke typy `value` / `onChange` svazane s `multiple`, hodnoty `string | number` (T-7)
- [x] E6 Dropdown roste do obsahu (`minWidth` = sirka pole, `maxWidth` = viewport), polozky se zalamuji (S-18)

## F. Modal / ConfirmDialog

- [x] F1 Modal: `disableBodyPadding`, `bodyClassName`, `bodyStyle` (P-E1)
- [x] F2 Modal: `fullscreenBelow: 'sm' | 'md' | 'lg'` (P-E2)
- [x] F3 ConfirmDialog: `zIndex`, `closeOnOverlay`, `closeOnEscape`, `dismissable` (T-2.2)
- [x] F4 ConfirmDialog: `description` ReactNode (S-12)
- [x] F5 ConfirmDialog / ConfirmOptions: `content` slot + `confirmDisabled` (P-E4)
- [x] F6 Modal bez title a bez close nema prazdny header (P-E5) - overeno, header se nerenderuje

## G. Formularove prvky

- [x] G1 Input / Textarea: `::placeholder` barva z tokenu, scopovane na kit tridu (T-1)
- [x] G2 Input: prepinac hesla je `<button>` dostupny z klavesnice (S-2)
- [x] G3 Input: clear ikona v ramci pole (P-H) - overeno, ikona je uvnitr wrapperu pole, ne absolutne; nic k oprave
- [x] G4 Input / Textarea / NumberInput: `variant: 'inline'` + `onCommit` (T-14)
- [x] G5 NumberInput: `helperText` (S)
- [x] G6 NumberInput: `allowEmpty` + `value: number | null`, blur neoreze prazdne pole (S-15, P-H)
- [x] G7 Switch: `aria-label`, `aria-labelledby`, `name`, `value`, `id`, `...rest` na input (P-F, T-11)
- [x] G8 Checkbox: totez + prop `block` (root `display: flex; width: fit-content`), vychozi inline-flex zustava (P-H, T-11)
- [x] G9 Radio: `name`, `id`, `...rest`; RadioGroup nastavi `name` a sipky prepinaji (T-11)
- [x] G10 RadioGroupOption: `helperText` (S-5)
- [x] G11 Slider: `onChangeEnd` (P-H)
- [x] G12 FileUpload: `maxSize` odmitne jen vadny soubor, `onReject`, dedupe v `multiple` (P-H)
- [x] G13 Button: `fullWidth` nevynucuje `flexShrink: 0` (T-3)
- [x] G14 Button: ikona jako potomek se zarovna do radku; `secondary` ma viditelny ram (S-16)
- [x] G15 IconButton: `active` (+ `aria-pressed`), `forwardRef`, `...rest` (P-H, T-12)
- [x] G16 Link: `variant: 'primary' | 'muted'` (P-H)

## H. Zobrazeni dat

- [x] H1 Badge: `icon`, `size`, `uppercase`, `color: { light, dark }`, `dot`, `variant: 'neutral'` (S-3, S-7, T-9)
- [x] H2 Card: `header` doplnuje `title`, `headerActions` slot, padding hlavicky nezavisly na `padding="none"` (S-4)
- [x] H3 Table / DataGrid: `bordered` (S-13)
- [x] H4 EmptyState: `size` skaluje ikonu vcetne presetu (S-10)
- [x] H5 Accordion: ReactNode `title`, `extra`, `icon`, controlled `value` / `onChange`, `id` (T-8)
- [x] H6 Accordion: vyska po animaci `auto`, v jsdom rovnou `auto` (T-10)
- [x] H7 Timeline: ReactNode `title` / `description`, `content`, `meta`, `variant: 'section'` (T-8)
- [x] H8 Calendar: `size: 'sm' | 'md'` (P-B2)
- [x] H9 Tooltip: `content` undefined / null / '' nevykresli bublinu (S)
- [x] H10 Tooltip: cursor mode clampuje obe hrany (P-H) - overeno v kodu, clamp je pro obe osy
- [x] H11 LineChart: levy okraj odvozeny z nejsirsiho popisku osy Y (S-17)

## I. Navigace

- [x] I1 SidebarItem: oprava `${palette.text}66` na rgba (disabled svitil) (S-1)
- [x] I2 SidebarItem: `size`, `href` / `as`, `aria-label` v collapsed, tooltip, flyout skupiny v collapsed (P-H, T-6)
- [x] I3 AppSidebar: `variant: 'floating'`, `collapsible` tlacitko (P-H)
- [x] I4 Drawer: `variant: 'floating'` (P-H)
- [x] I5 Breadcrumb: `linkComponent`, polozka bez `href` nedostane `href="#"` (S-11)
- [x] I6 Spotlight: Enter vybere prvni vysledek bez predchozi sipky (S-8)
- [x] I7 Spotlight: `role="dialog"` + `aria-modal` + `aria-label` (S-9)
- [x] I8 Toast: varianta `warning` (P-H, S-6)

## J. Hooky / tokeny / DX

- [x] J1 useTheme: guard na `matchMedia` (jsdom / SSR) (T-4)
- [x] J2 useTheme: spravna hodnota uz pri prvnim renderu (S-14)
- [x] J3 Tokeny: exportovany `tokens` objekt (paleta, glass, radius, z-index, typografie labelu) (P-L)
- [x] J4 `FieldLabel` komponenta (P-L)
- [x] J5 `data-*` / `aria-*` spread na root leaf komponent (P-K5, T-12)
- [x] J6 Tooltip / Popover obali i komponentu bez refu (fallback wrapper) (T-12)
- [x] J7 LLM docs: doplnit chybejici props (datepicker, fileupload, modal, drawer, avatar, numberinput, confirmdialog, combobox) + vsechno nove (P-M)
- [-] J8 Tailwind preset (P-L) - mimo rozsah tohoto kola; kit nema Tailwind zavislost
- [-] J9 Generovat docs z d.ts (P-M) - mimo rozsah; docs rucne doplneny
- [-] J10 Architektura stylu (T-15) - poznamka, ne ukol

## K. Toolbox handoff 2026-09-23 (UK-020, UK-021, poslany v chatu)

- [x] K1 DragList: `size: 'sm' | 'md'` (hustota radku; tokeny per size na jednom miste, `md` = dosavadni vzhled,
  chovani drag & drop beze zmeny) (T-UK-020)
- [x] K2 Combobox: `fullWidth` jako u Inputu (koren `display: flex; width: 100%`, dropdown drzi sirku pole);
  `style` / `className` kit mel uz v 1.6.0 (T-UK-021)
- [x] K3 DragList: `onExpandedChange(id, expanded, items)` - pokud je zadano, rozbaleni/sbaleni (chevron i auto-expand
  pri dragu) jde pres nej misto `onReorder`; bez propu beze zmeny (volitelna cast handoffu, schvaleno)
