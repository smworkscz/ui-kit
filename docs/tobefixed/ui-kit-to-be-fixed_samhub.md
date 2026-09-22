# @smworks-cz/ui-kit — k opravě

Chyby nalezené při práci na SamHubu. Týkají se samotného kitu, ne aplikace,
takže se projeví i v Projektovníku a Toolboxu.

Verze, na které to bylo naměřeno: **1.6.0**

---

## 1. `SidebarItem` — `disabled` položka svítí víc než aktivní

**Závažnost:** vizuální, ale obrací význam. Neaktivní položka vypadá jako
nejdůležitější věc v menu.

### Projev

Položka s propem `disabled` se nezešedne — naopak je **výraznější** než položky,
na které se dá kliknout.

Naměřeno v tmavém motivu:

| Položka | `color` |
|---|---|
| `disabled` položka | `rgb(255, 255, 255)` |
| běžná klikatelná položka | `rgba(255, 255, 255, 0.7)` |

Platí to v obou motivech.

### Příčina

Kit skládá barvu neaktivní položky připojením hexadecimální průhlednosti
k hodnotě z palety:

```js
`${palette.text}66`
```

Paleta ale drží hodnoty v `rgba()`, ne v hexu. Vznikne tedy

```
"rgba(255,255,255,0.7)66"
```

což není platná CSS hodnota. Prohlížeč celou deklaraci zahodí a prvek zdědí
plnou barvu textu. Ten hexadecimální suffix by fungoval jen na hex hodnotách.

### Návrh opravy

Nepřipojovat průhlednost k řetězci. Buď držet paletu v hexu, nebo použít
`color-mix(in srgb, var(--barva) 40%, transparent)`, případně skládat `rgba()`
z komponent.

### Obchází se v SamHubu

`resources/js/Components/AppSidebarNav.tsx` — vlastní `opacity: 0.45` na položce.
Prop `disabled` je tam ponechaný, protože blokuje i klávesnici, což samotné
`pointer-events` neumí. **Po opravě v kitu ten workaround zrušit**, jinak
se ztlumí dvakrát.

---

## 2. `Input` — přepínač viditelnosti hesla není dostupný z klávesnice

**Závažnost:** přístupnost. Uživatel, který nepoužívá myš, si nemůže ověřit,
co napsal do pole s heslem.

### Projev

Přepínač je vykreslený jako

```html
<span role="button" tabindex="-1">
```

`tabindex="-1"` ho vyřazuje z pořadí procházení klávesnicí. Myší funguje,
tabulátorem se na něj nedá dostat.

### Návrh opravy

Skutečný `<button type="button">`, nebo alespoň `tabindex="0"` s obsluhou
Enter a Mezerníku a viditelným stavem při zaměření.

### Obchází se v SamHubu

**Nedá se.** Je to uvnitř komponenty a aplikace na to nedosáhne.

---

## 3. `Badge` nemá prop pro ikonu

**Závažnost:** mezera, ne chyba. Nic se nerozbije, jen se to musí obcházet.

### Projev

`Badge` přijímá jen `label` a `variant`. V SamHubu má ale podle
`docs/ui-spec.md` sekce 6.1 platit pravidlo, že **žádný stav se nekóduje jen
barvou** — vždy barva, ikona a slovo. Bez ikony to pravidlo nejde dodržet
komponentou samotnou.

### Návrh

Volitelný `icon?: ReactNode`, vykreslený před popiskem, stejně jako to má
`Button`.

### Obchází se v SamHubu

`resources/js/status.tsx` — vlastní obal, který vykreslí ikonu vedle `Badge`.
Až kit `icon` dostane, obal zmizí.

---

## 4. `Card` — `header` zahodí `title` a nadpis sdílí odsazení s tělem

**Závažnost:** drobnost, ale hledá se dlouho — a jsou to tři pasti v jedné
komponentě, na které se naráží pokaždé, když má karta v hlavičce něco víc
než text.

### Projev

Záhlaví se skládá jako

```js
header ?? (title || subtitle ? <div style={{ padding }}>…</div> : null)
```

a z toho plynou tři věci:

1. **Vlastní `header` nahradí celý odsazený obal**, takže jeho obsah lícuje
   s okrajem karty — odsazení si musí dodat sám.
2. **`header` potichu zahodí `title` i `subtitle`.** V typech to napsané je
   („přepíše"), ale karta s oběma propy vykreslí jen `header` a nic
   nevaruje. Kdo chce titulek plus odkaz vpravo, musí titulek přepsat ručně
   a trefit písmo kitu.
3. **Při `padding="none"` ztrácí odsazení i samotný `title`** — nadpis
   používá stejnou mapu odsazení jako tělo (`none` → `0`), takže se přilepí
   k okraji. Karta kolem tabulky bez odsazení proto nemůže `title` použít
   vůbec.

### Návrh

Odsazení nadpisu oddělit od odsazení těla — `padding` se týká obsahu, ne
záhlaví. A pro nejčastější případ (titulek + akce vpravo) buď slot
`headerActions`, nebo `header` jako doplněk k `title`, ne jeho náhradu.

### Obchází se v SamHubu

Doplněné odsazení 20 px, což je hodnota, kterou kit používá pro `padding md`.
Je to okomentované, ať to nikdo nesmaže jako zbytečné.
`resources/js/Components/TableCard.tsx` a `RecentChanges.tsx` si skládají celou
hlavičku samy (titulek písmem kitu, akce vpravo, vlastní `p-5`) právě kvůli
bodům 2 a 3. Po opravě v kitu se vrátí k `title`.

---

## 5. `RadioGroup` nemá u jednotlivé volby vysvětlivku

**Závažnost:** mezera. Nutí skládat komponentu ručně z jednotlivých `Radio`.

### Projev

`RadioGroupOption` má jen `value`, `label` a `disabled`. Chybí `helperText`
u konkrétní volby.

Naráží to na princip z `docs/ui-spec.md` sekce 3 bod 5 — vysvětlení patří
k poli, ne do dokumentace jinde. U výběru ochrany domény je rozdíl mezi
„Přihlášení do SamHubu" a „Servisní token" bez vysvětlivky nečitelný.

### Návrh

Volitelný `helperText?: string` u `RadioGroupOption`, vykreslený pod popiskem
tlumeně — stejně jako to má `Input`.

### Obchází se v SamHubu

Editor domény skládá výběr z jednotlivých `Radio` a popisek vykresluje sám.

---

## 6. `Toast` nemá variantu `warning`

**Závažnost:** nekonzistence. `Alert`, `Banner` i `Notification` ji mají,
`Toast` jen `info`, `success` a `error`.

### Projev

Stav mezi „v pořádku" a „chyba" se nedá zobrazit. Konkrétní případ ze SamHubu:
doména se uložila, ale nasazení do routeru selhalo, protože je nedosažitelný.
Není to úspěch ani chyba — uloženo je, jen to zatím není venku. Musí se to
říct slovem v titulku, protože barva na to nemá tvar.

### Návrh

Doplnit `'warning'` do `ToastVariant`, ať se to shoduje se zbytkem kitu.

---

## 7. `Badge variant="default"` není neutrální, je značkově oranžová

**Závažnost:** past v pojmenování. Nic nespadne, jen to vypadá obráceně,
než člověk čeká — a čeká to podle názvu.

### Projev

`variant="default"` vykreslí `rgba(246, 84, 14, 0.8)`, tedy značkovou oranžovou.
Název svádí k opaku: „default" se čte jako „nic zvláštního".

Důsledky, na které jsme narazili v SamHubu, byly všechny stejného druhu —
**nejtišší stav vypadal jako nejdůležitější**:

- stav `Interní` (bezpečný výchozí) svítil jako zvýrazněný
- zamčená volba s odznakem `Brzy` v průvodci vypadala jako doporučená
- běžné akce v auditu by rozsvítily celý výpis, takže by z něj nic nevyčnívalo

Naráží to na `docs/ui-spec.md` sekce 3 bod 2: značková barva patří značce
a primárním akcím, **nikdy stavu**.

### Návrh

Buď `default` udělat opravdu neutrální a značkovou variantu pojmenovat
`brand`, nebo název změnit tak, aby nelhal. První varianta je lepší — ta
současná se použije omylem právě proto, že se jmenuje „default".

### Obchází se v SamHubu

`resources/js/status.tsx` exportuje `NeutralBadge`, který barvu přebíjí šedou
podle motivu. Po opravě v kitu zmizí.

---

## 8. `Spotlight`: Enter bez předchozí šipky nic neudělá

**Závažnost:** funkční mezera. Nejčastější gesto v hledání — napsat a stisknout
Enter — skončí tichem. Nic nespadne, jen se nic nestane, takže to vypadá jako
chyba aplikace, ne kitu.

### Projev

Zvýrazněná položka se drží v indexu, který začíná na `-1` a nikdy se sám
neposune na první výsledek, ani když výsledky dorazí. Obsluha Enter je
`m >= 0 && m < S.length && S[m].onSelect()`, takže s `-1` neudělá nic.
Uživatel musí nejdřív stisknout šipku dolů, což u vyhledávacího okna nikdo
nečeká — v každém jiném nástroji (Spotlight v macOS, Raycast, ⌘K ve Vercelu)
Enter otevře první výsledek.

### Návrh

Při změně `results` nastavit zvýrazněný index na `0`, když je seznam neprázdný
a nic není zvýrazněné. Šipky pak fungují dál stejně, jen se startuje od první
položky místo od „ničeho".

### Obchází se v SamHubu

`resources/js/Components/SearchSpotlight.tsx` obaluje `Spotlight` divem
s `onKeyDownCapture`: když přijde Enter a v dialogu není žádná položka
s `aria-selected="true"`, vybere se první. Když člověk šipkami něco zvýraznil,
nechá se to na kitu. Po opravě v kitu obal zmizí.

---

## 9. `Spotlight` nemá `role="dialog"`

**Závažnost:** přístupnost. Čtečka obrazovky nepozná, že se otevřelo modální
okno, a nezavře kontext stránky pod ním.

### Projev

Kořenový prvek okna je obyčejný `div` bez `role` a bez `aria-modal`. Položky
`role="option"` uvnitř tak visí ve vzduchu — chybí jim nadřazený `listbox`
i dialog, ke kterému patří. Naráží to na `docs/ui-spec.md` sekci 9: viditelný
stav pro klávesnici a správná role na všem, co jde ovládat.

### Návrh

Kořen `role="dialog"` s `aria-modal="true"` a `aria-label` z placeholderu,
seznam výsledků `role="listbox"`.

### Obchází se v SamHubu

Neobchází se — role kořenového prvku se z venku nastavit nedá. Čeká na kit.

---

## 10. `EmptyState` — `size` nezmění velikost ikony, presety ji mají natvrdo 48 px

**Závažnost:** vizuální. `size="sm"` má být kompaktní stav do karty; místo
toho v ní sedí ikona velká jako u `md` a titulek pod ní vypadá jako podpis.

### Projev

Tabulka velikostí v kitu `iconSize` má (`sm` 32, `md` 48, `lg` 64), ale
při vykreslení se nepoužije — ikona se vloží tak, jak přišla:

```js
icon = props.icon ?? preset?.icon   // a dál jen children: icon
```

Presety (`no-data`, `no-results`, `no-permission`, `error`, `coming-soon`)
mají ikonu vytvořenou se `size: 48` napevno. Výsledek: `size="sm"` zmenší
odsazení a písmo, ikona zůstane 48 px. Vlastní `icon` se taky nepřeškáluje.

### Návrh

`React.cloneElement(icon, { size: iconSize })` pro ikony z Phosphoru, nebo
ikonu obalit boxem `width/height: iconSize` a nechat `svg` na 100 %. Presety
pak bez pevné velikosti.

### Obchází se v SamHubu

Vlastní `icon` s explicitní velikostí vedle `preset` — preset dodá titulek
a popis, ikona přijde v té velikosti, jakou stav potřebuje. Kde se to zatím
nedělá, sedí v malém stavu 48 px ikona.

---

## 11. `Breadcrumb` — odkazy jsou vlastní `<a>`, router se nedá podstrčit

**Závažnost:** funkční. V aplikaci na Inertii udělá každý klik na drobeček
celý reload stránky — ztratí se stav, sidebar zabliká, a je to jediné místo
v aplikaci, kde se to děje, takže to vypadá jako chyba.

### Projev

Položka se vykreslí jako

```js
jsx("a", { href: item.href ?? "#", onClick: item.onClick, ... })
```

Není žádná možnost dodat vlastní komponentu odkazu (`as`, `linkComponent`,
render prop), jak to bývá u kitů, které počítají s klientským routerem.
`onClick` sice existuje, ale bez `preventDefault` a `router.visit()` v každé
položce zvlášť neudělá nic — to je opakovaný kód na každé stránce, a kdo na to
zapomene, má reload. Položka bez `href` navíc dostane `href="#"`, které skáče
na začátek stránky.

### Návrh

`linkComponent?: React.ElementType` (výchozí `'a'`), kterým se vykreslí každá
položka s `href`. Totéž omezení má `Link`, ale ten se obalí jednou na jednom
místě.

### Obchází se v SamHubu

Neobchází — `Breadcrumb` se nepoužívá. Drobečky byly zrušeny i z jiného
důvodu (topbar a sidebar už říkají totéž, `docs/ui-spec.md` sekce 4);
podstránky mají `resources/js/Components/BackLink.tsx`, kit `Link`
s `ArrowLeftIcon`, který navigaci předá Inertii v jednom `onClick`.

---

## 12. `ConfirmDialog` — `description` je jen řetězec, seznam položek do něj nejde

**Závažnost:** mezera. Hromadná destruktivní akce se nedá potvrdit tak, aby
bylo vidět, na co přesně dopadne.

### Projev

`ConfirmDialogProps.description` i `ConfirmOptions.description` jsou `string`.
Potvrzení hromadného stažení domén z internetu potřebuje vypsat, které to
jsou — jako seznam, mono, s počtem. Do řetězce se to dá jen slepit čárkami,
což se u pěti domén nedá přečíst. Naráží to na `docs/ui-spec.md` sekce 3
bod 4: druhý krok pojmenuje důsledek, a důsledek hromadné akce je ten seznam.

### Návrh

`description?: React.ReactNode`. Nic víc — `Modal` uvnitř to už umí.

### Obchází se v SamHubu

Hromadné stažení na Veřejných doménách (`resources/js/pages/PublicUrls.tsx`)
používá `Modal` s vlastním obsahem a `Button variant="danger"`. Akce nad
jednou položkou zůstávají u `useConfirm()`.

---

## 13. `Table` / `DataGrid` — chybí bezrámová varianta

**Závažnost:** vizuální, ale všude. Tabulka v kartě má dva rámy — rám karty
a rám tabulky — a dvě poloprůhledná pozadí nad sebou, která se sečtou do
jiného odstínu, než má okolí.

### Projev

`Table` i `DataGrid` si kreslí vlastní `border`, `borderRadius` a pozadí
a nemají na to prop. `Card` má `bordered`, tabulky nic. Jakmile tabulka
potřebuje titulek nebo akce v hlavičce — a to je většina —, skončí v `Card`
a orámuje se dvakrát.

### Návrh

`bordered?: boolean` (výchozí `true`) na `Table` i `DataGrid`, stejně jako
u `Card`. Při `false` bez rámu, bez zaoblení a s průhledným pozadím — tedy
podoba, která sedí do karty.

### Obchází se v SamHubu

`resources/js/Components/TableCard.tsx` exportuje `flushTable`, inline styl
`{ border: 'none', borderRadius: 0, backgroundColor: 'transparent' }`, který
se tabulce předá přes `style`. Pravidlo, kdy tabulka kartu vůbec dostane, je
v `docs/ui-spec.md` 6.7. Po přidání propu nahradit `bordered={false}`.

## 14. `useTheme` vrací při prvním vykreslení vždycky `light`

**Závažnost:** střední — na tmavém podkladu je to viditelné bliknutí.

**Projev:** hook začíná `useState("light")` a skutečnou hodnotu zjistí až
v `useEffect`. Každá komponenta kitu se proto na jeden snímek vykreslí ve
světlém motivu, i když má dokument `data-theme="dark"` od začátku. Na běžné
obrazovce to zanikne, na tmavém pozadí probleskne bílá plocha.

**Návrh:** číst hodnotu už v inicializátoru `useState` (na serveru se
`typeof window` ošetří jako dnes), efekt nechat jen pro `MutationObserver`
a `matchMedia`.

**Obchází se v SamHubu:** přihlašovací obrazovka
(`resources/js/pages/auth/Login.tsx`) má vlastní kartu místo `Card` z kitu,
protože právě u ní přes půl obrazovky by to bylo vidět. Vstupy a tlačítka
uvnitř kit používají dál — na tmavé kartě je jejich bliknutí nepostřehnutelné.

## `NumberInput` nemá `helperText`

`Input` ho má, `NumberInput` ne — takže dvojice polí vedle sebe vypadá
nesourodě: u jednoho je nápověda pod polem ve stylu kitu, u druhého se musí
dopsat vlastní odstavec. Není to jen kosmetika: nápověda u čísla je často
potřebnější než u textu, protože z popisku „Port" se nepozná, který port
z několika se myslí.

**Obchází se** vlastním `<p className="m-0 mt-1.5 text-[13px] text-tlumeny">`
pod polem, zabaleným s ním do `<div>`. Vzor je v
`resources/js/pages/projects/ServiceCreate.tsx`.

Nalezeno 4. 9. 2026.

## `Tooltip` s `content={undefined}` bublinu stejně zobrazí

A vezme do ní text odjinud ze stránky. U tlačítka „Postavit“ se takhle
ukazovalo „nikdy“ — hodnota z tabulky nad ním. Vypadá to jako chyba
v aplikaci, protože ta bublina obsahuje něco, co s tlačítkem nesouvisí.

Je to zrádnější, než se zdá: podmíněná nápověda je běžný vzor (u nás
z ui-spec sekce 3, bod 6 — tlačítko se neschovává, jen zešedne s důvodem),
takže `content={muze ? undefined : 'proč ne'}` člověk napíše automaticky
a chyba se projeví jen v tom stavu, kdy je nápověda zbytečná.

**Obchází se** podmíněným OBALENÍM místo podmíněného obsahu:
`resources/js/Components/Reason.tsx`. Když důvod není, vrátí se dítě samo
a žádný `Tooltip` nevznikne.

Nalezeno 4. 9. 2026.

## 15. `NumberInput` — při opuštění pole ořízne hodnotu na `min`

### Projev

`NumberInput` s `min={1}` a hodnotou `0` („nevíme, doplň“) při `onBlur`
zavolá `onChange(1)`. Stačí tabem projít přes pole a z „nevíme“ je port 1,
který projde validací a založí aplikaci tam, kde nic neposlouchá. Stalo se
6. 9. 2026 u portu uvnitř kontejneru na Nová aplikace.

### Návrh opravy

Ořezávat jen při explicitní hodnotě mimo rozsah, ne při prázdném poli;
nebo prop `allowEmpty`, při kterém prázdné pole zůstane prázdné a `onChange`
dostane `null`.

### Obchází se v SamHubu

Port u kontejneru je textový `Input` s `inputMode="numeric"`
(`PortInput` v `resources/js/pages/projects/ServiceCreate.tsx`); nula se
ukazuje jako prázdné pole a formulář se bez portu neodešle. `NumberInput`
zůstává jen u služby, která už běží, kde je jednička stejný nesmysl jako
nula a výchozí hodnota je 3000.


## 16. `Button` — ikona jako potomek se vykreslí nad text; `secondary` je k nerozeznání od textu

### Projev

`<Button><PlusIcon /> Přidat</Button>` vykreslí ikonu na vlastním řádku nad
popiskem a tlačítko se rozpadne na dva řádky. Správně jde ikona přes prop
`icon`. A `variant="secondary"` je tak tlumené, že na kartě vypadá jako
obyčejný text — Daniel 8. 9. 2026 hledal tlačítko „Otevřít napojení",
které na stránce bylo.

### Návrh

Buď potomky s ikonou zarovnat do řádku, nebo v typech `children` omezit na
text. A `secondary` dát viditelný rám nebo pozadí — dnes není jasné, k čemu
je vedle `outline`.

### Obchází se v SamHubu

Ikona vždy přes `icon`; na jedinou akci karty `primary` nebo `outline`,
`secondary` se nepoužívá.

Nalezeno 8. 9. 2026.

## 17. `LineChart` — levý okraj ořízne popisky osy Y

### Projev

Řada v milisekundách („200 ms", „400 ms") se s výchozím okrajem ořízne na
„00 ms". Obrazovka Vstupní bod, 9. 9. 2026.

### Návrh

Levý okraj odvozovat od nejširšího popisku osy (změřit text), ne z konstanty.

### Obchází se v SamHubu

`margin={{ left: 64 }}` u grafu odezvy v `resources/js/pages/Ingress.tsx`.

Nalezeno 9. 9. 2026.

## 18. `Select` — rozbalený seznam je přesně tak široký jako pole a delší položky ořízne

### Projev

Filtr „Akce" v auditu nabízí věty („vydal pomocníkovi token na klon
repozitáře", „odebral uznání instalaci GitHub App"). V rozbaleném seznamu
z nich zbyde „vydal pomocníkovi token na…", u kratšího pole i „zaregi…" —
tedy přesně ta část, podle které se položky od sebe liší, zmizí. Daniel
21. 9. 2026.

### Příčina

Dvě věci naráz, obojí v `dist/index.js`:

1. Seznam se vykresluje portálem se `width` z `getBoundingClientRect()`
   spouštěcího pole. Portál tedy sice neořízne rodič s `overflow: hidden`,
   ale šířku si vynutí sám — a v řádkovém filtru je pole úzké.
2. Řádek položky má `overflow: hidden; text-overflow: ellipsis;
   white-space: nowrap`, takže se text nezalomí, ale utne.

Dohromady to znamená, že u delších popisků není jak seznam přečíst: širší
ho neudělá nic kromě rozšíření samotného pole, což je v řádkovém filtru
nežádoucí.

### Návrh

Seznam nechat růst do obsahu (`min-width` ze šířky pole, `max-width`
z okna) a položce dovolit zalomení na dva řádky, místo utnutí. Případně
aspoň `title` na řádku, ať se dá dočíst najetím myši.

### Obchází se v SamHubu

Vlastním `renderOption`, který vykreslí popisek se `whiteSpace: 'normal'`.
Pozor: `renderOption` nahrazuje **celý** obsah řádku včetně fajfky
u vybrané položky — tu si musí náhrada vykreslit sama.

Nalezeno 21. 9. 2026.
