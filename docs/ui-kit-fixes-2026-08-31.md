# ui-kit — nálezy k opravě (2026-08-31)

Nálezy z importu `@smworks-cz/ui-kit` do Claude Design (`/design-sync`). Během importu se
každá komponenta renderovala v headless Chromiu a props se ověřovaly proti `dist/index.d.ts`,
takže rozdíly mezi dokumentací a skutečným API vyplavaly najevo.

**Nic z toho není opravené** — sync repozitář needitoval (jediná změna byla `category:`
frontmatter v `scripts/generate-llm-docs.mjs`). Tento soubor je průběžný seznam; status
přepněte na `Hotovo`, až se položka vyřeší.

## Souhrn

| # | Kde | Co je špatně | Dopad | Status |
|---|-----|--------------|-------|--------|
| 1 | `preview/public/llm/progress.md` | dokumentuje neexistující props | Vysoký — publikované LLM docs | Otevřeno |
| 2 | `preview/src/pages/CopyButtonPage.tsx:38` | `toast.success()` neexistuje, spadne | Vysoký — runtime chyba | Otevřeno |
| 3 | `preview/src/pages/MobileDataCardPage.tsx:22` | `Badge` dostává children místo `label` | Střední — prázdný badge | Otevřeno |
| 4 | `NavbarPage.tsx`, `MobileDataCardPage.tsx` | `Button variant="ghost"` neexistuje | Střední — 5× v docs | Otevřeno |
| 5 | `preview/src/pages/ImageCropperPage.tsx:6` | natvrdo remote unsplash URL | Nízký — offline nefunguje | Otevřeno |
| 6 | `preview/public/llm/fileupload.md` | `buttonLabel` chybí v dokumentaci | Nízký | Otevřeno |
| 7 | `package.json` | fonty nejsou v publikovaném balíčku | Střední — DX | Otevřeno |
| 8 | README / docs | chybí zmínka o globálním `font-family` | Střední — DX | Otevřeno |
| 9 | `src/components/Tabs/Tabs.tsx:158` | výběr dětí přes `displayName` | Nízký — křehké | Otevřeno |
| 10 | `src/components/Splitter/Splitter.tsx:13` | výchozí dělítko prakticky neviditelné | Nízký — UX | Otevřeno |
| 11 | `Select` / `Combobox` | řádek tagů scrolluje, nezalamuje | Nízký — UX | Otevřeno |
| 12 | `DataGrid` | chybí řízený výběr řádků | Nízký — feature gap | Otevřeno |
| 13 | `.gitignore:5` | `public/` ignoruje `preview/public/` | Střední — 16 docs mimo git | Otevřeno |

---

## A. Chyby v dokumentační aplikaci a publikovaných docs

### 1. `progress.md` dokumentuje props, které neexistují

`preview/public/llm/progress.md` (a `preview/src/pages/ProgressPage.tsx`) uvádí u
**ProgressBar** props `showValue`, `color` a `strokeWidth`. `ProgressBarProps` nemá ani jeden
z nich — skutečný prop je `label?: string | boolean` (`true` vykreslí „X %"). `showValue`
existuje pouze na `ProgressCircle`.

Tohle je nejzávažnější položka: `/llm/*.md` se publikuje na `ui.smworks.cz` právě pro
konzumaci jazykovými modely, takže LLM podle nich generuje kód proti neexistujícímu API.

Zdroj pravdy: `ProgressBarProps` v `dist/index.d.ts`.

### 2. `CopyButtonPage.tsx:38` spadne při kliknutí

```tsx
const toast = useToast();
// ...
onCopy={() => toast.success('Zkopírováno do schránky')}
```

`useToast()` vrací `{ toast, dismiss }`, kde `toast` je funkce
`(options: ToastOptions) => string`. Žádné `.success()` neexistuje → `TypeError` při kliknutí
na tlačítko v dokumentaci.

Správně:

```tsx
const { toast } = useToast();
onCopy={() => toast({ variant: 'success', title: 'Zkopírováno do schránky' })}
```

### 3. `MobileDataCardPage.tsx:22` — `Badge` bez `label`

```tsx
<Badge variant={val === 'active' ? 'success' : 'default'}>{text}</Badge>
```

`BadgeProps` (`src/components/Tag/Tag.tsx:48`) má povinný `label: string` a children
nepřijímá — badge se vykreslí prázdný. Správně `<Badge label={text} variant={...} />`.

### 4. `Button variant="ghost"` neexistuje

`ButtonProps.variant` je `primary | secondary | outline | danger | danger-outline`.
`ghost` patří `IconButton`u. Použito 3× v `NavbarPage.tsx` (ř. 57, 58, 79) a 2×
v `MobileDataCardPage.tsx`. Pro ikonové akce v navbaru je správná komponenta `IconButton`
s `variant="ghost"`.

### 5. `ImageCropperPage.tsx:6` závisí na síti

`DEMO_IMAGE` je natvrdo `https://images.unsplash.com/...`. Ukázka nefunguje offline ani
v prostředí bez sítě. Stačí malý lokální asset nebo data URI.

### 6. `FileUpload.buttonLabel` není zdokumentovaný

Prop existuje (`src/components/FileUpload/FileUpload.tsx:104`), ale
`preview/public/llm/fileupload.md` ho neuvádí. Doplnit do `components` pole
v `scripts/generate-llm-docs.mjs`.

---

## B. Balíček a DX

### 7. Fonty nejsou součástí publikovaného balíčku

`src/fonts/` obsahuje 15 TTF souborů Zalando Sans / Zalando Sans Expanded a `fonts.css`,
ale `tsup` bundluje jen `src/index.ts` a `package.json` má `files: ["dist"]`. Kdo si dá
`yarn add @smworks-cz/ui-kit`, fonty nedostane a celý kit renderuje ve fallbacku.

Možnosti: přidat `src/fonts` do `files` a exportovat `@smworks-cz/ui-kit/fonts.css`, nebo
v README explicitně napsat, že si fonty musí zajistit aplikace.

### 8. Chybí dokumentovaný požadavek na globální `font-family`

Komponenty si stylují vlastní text inline, ale `<body>` si kit nenastavuje. Bez
`body { font-family: 'Zalando Sans', sans-serif }` a
`h1-h6 { font-family: 'Zalando Sans Expanded', sans-serif }` renderuje veškerý text mimo
komponenty výchozím patkovým písmem prohlížeče (ověřeno — `Times New Roman`).

`preview/src/styles.css` to nastavuje, takže v dokumentaci to není vidět, ale konzumující
aplikace na to musí přijít sama. Patří to do README a do `design-system.md`.

### 13. `.gitignore` vylučuje `preview/public/`

Pravidlo `public/` na řádku 5 nemá lomítko na začátku, takže matchuje `preview/public/`
v jakékoli hloubce. Důsledek: 16 LLM docs novějších komponent není verzovaných —
`avatarstack`, `banner`, `barchart`, `formfield`, `formwizard`, `iconbutton`,
`imagecropper`, `linechart`, `mobiledatacard`, `phoneinput`, `piechart`, `sidebaritem`,
`sortablelist`, `sparkline`, `splitter`, `useconfirm`.

Web tím netrpí (`build:preview` spouští `generate:llm-docs`, takže se vygenerují při
buildu), ale v gitu chybí a `git add` je bez `-f` odmítne. Pokud bylo pravidlo mýšlené na
`public/` v rootu, opravit na `/public/`.

---

## C. Chování komponent (k zvážení, ne nutně chyby)

### 9. `Tabs` vybírá děti podle `displayName`

`Tabs.tsx:158` a `:163` filtrují children přes `child.type.displayName === 'Tab' | 'TabPanel'`.
Jakýkoli wrapper (`<div>`, `<>`, HOC, `React.memo`) způsobí, že dítě **tiše zmizí** — bez
chyby a bez varování. Zvážit `Tabs` řízený polem `items` (jako `RadioGroup`), nebo alespoň
`console.warn` při nerozpoznaném dítěti.

### 10. Výchozí dělítko `Splitter`u je prakticky neviditelné

`dividerBg` je `rgba(0,0,0,0.06)` (light) při šířce 4px — na bílém pozadí bez odlišených
panelů uživatel neuvidí, že jde o tažitelný předěl. Až hover/active je viditelný
(`#FC4F00`). Zvážit kontrastnější klidový stav nebo úchopové tečky.

### 11. Řádek tagů v `Select` / `Combobox` scrolluje místo zalomení

`Select.tsx:737` a `Combobox.tsx:707` mají `flexWrap: 'nowrap'` + `overflowX: 'auto'`
s `scrollbarWidth: 'none'`. Při více vybraných položkách v úzkém poli nejsou další tagy
vidět a chybí jakýkoli vizuální náznak, že se dá scrollovat.

### 12. `DataGrid` nemá řízený výběr

`MobileDataCard` podporuje `selectedIds`, `DataGrid` drží výběr jen v interním stavu. Pro
hromadné akce nad tabulkou (což je typický důvod, proč výběr existuje) to znamená, že rodič
se k vybraným řádkům nedostane.

---

## Poznámka k typům

Emitovaný `SortableList.d.ts` v design bundlu ztrácí generiku (`ComponentType<SortableListProps>`
místo `SortableListProps<T>`). **Není to chyba repozitáře** — publikovaný `dist/index.d.ts`
typuje `SortableList<T>` správně; jde o omezení konvertoru u generik. Uvedeno jen pro pořádek.
