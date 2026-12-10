import React, { useEffect, useRef, useState } from 'react';
import { Combobox, Input } from '../../../src';
import type { ComboboxOption } from '../../../src';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable, VariantShowcase, CodeBlock } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

const demoOptions: ComboboxOption[] = [
  { value: 'cz', label: 'Česko' },
  { value: 'sk', label: 'Slovensko' },
  { value: 'de', label: 'Německo' },
  { value: 'at', label: 'Rakousko' },
  { value: 'pl', label: 'Polsko' },
  { value: 'hu', label: 'Maďarsko' },
];

const controls: PlaygroundControl[] = [
  { type: 'select', prop: 'size', label: 'Velikost', options: ['xs', 'sm', 'md', 'lg'], defaultValue: 'md' },
  { type: 'text', prop: 'helperText', label: 'Helper text', defaultValue: '' },
  { type: 'boolean', prop: 'multiple', label: 'Multiple', defaultValue: false },
  { type: 'boolean', prop: 'clearable', label: 'Clearable', defaultValue: false },
  { type: 'boolean', prop: 'allowCustom', label: 'Allow custom', defaultValue: false },
  { type: 'boolean', prop: 'fullWidth', label: 'Full width', defaultValue: false },
];

const propDefs: PropDef[] = [
  { name: 'options', type: 'ComboboxOption<V>[]', description: 'Položky k výběru: { value, label?, ...libovolná další pole pro renderOption / filterOption }. Hodnoty string nebo number.', required: true },
  { name: 'value', type: 'V | null (multiple: V[])', description: 'Aktuální vybraná hodnota. V se odvodí z options.', required: true },
  { name: 'onChange', type: '(value: V) => void', description: 'Při výběru. S clearable: (value: V | null), s multiple: (value: V[]).', required: true },
  { name: 'onInputChange', type: "(input: string, reason: 'input' | 'select' | 'reset' | 'clear') => void", description: "Při každé změně textu v poli. reason: 'input' = psaní, 'select' = dosazení popisku po výběru, 'reset' = blur / outside-click / změna value zvenku, 'clear' = tlačítko vymazání. Pro server-side search typicky jen 'input'." },
  { name: 'filterOption', type: 'boolean | (input, option) => boolean', defaultValue: 'true', description: 'Klientský filtr. false = žádný (server-side), funkce = vlastní. Uplatní se až po prvním stisku klávesy od otevření; předvyplněný text vybrané položky filtr není.' },
  { name: 'placeholder', type: 'string', defaultValue: "'Hledat…'", description: 'Zástupný text zobrazený při prázdném poli.' },
  { name: 'label', type: 'string', description: 'Popisek zobrazený nad polem.' },
  { name: 'helperText', type: 'string', description: 'Nápověda pod polem jako u Input. Nezobrazí se při aktivní chybové zprávě.' },
  { name: 'error', type: 'boolean | string', description: 'Chybový stav nebo chybová zpráva.' },
  { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Zakáže celou komponentu.' },
  { name: 'loading', type: 'boolean', defaultValue: 'false', description: 'Zobrazí spinner místo ikony vyhledávání. Pole zůstává editovatelné.' },
  { name: 'multiple', type: 'boolean', defaultValue: 'false', description: 'Umožní vybrat více položek najednou. Tagy mají odebírací button; Backspace v prázdném poli odebere poslední tag. Tagy se při přetečení posouvají vodorovně uvnitř pevné výšky.' },
  { name: 'clearable', type: 'boolean', defaultValue: 'false', description: 'Zobrazí tlačítko pro vymazání výběru (skutečné button, dostupné z klávesnice).' },
  { name: 'allowCustom', type: 'boolean', defaultValue: 'false', description: 'Povolí uživateli zadat vlastní hodnotu mimo seznam.' },
  { name: 'onCreate', type: '(value: string) => void', description: 'Callback volaný při vytvoření vlastní hodnoty (Enter při allowCustom).' },
  { name: 'renderOption', type: '(option, highlighted) => ReactNode', description: 'Vlastní renderování položky v seznamu.' },
  { name: 'notFoundContent', type: 'ReactNode | ((close) => ReactNode)', defaultValue: "'Žádné výsledky'", description: 'Obsah zobrazený když žádné výsledky neodpovídají.' },
  { name: 'footer', type: 'ReactNode | ((close) => ReactNode)', description: 'Obsah pod seznamem. Funkce dostane close() pro zavření dropdownu.' },
  { name: 'onOpenChange', type: '(open: boolean) => void', description: 'Voláno při otevření/zavření dropdownu.' },
  { name: 'onSelect', type: '(value, option) => void', description: 'Voláno při výběru položky.' },
  { name: 'onDeselect', type: '(value, option) => void', description: 'Voláno při odebrání položky (multiple).' },
  { name: 'onClear', type: '() => void', description: 'Voláno při vymazání výběru.' },
  { name: 'onFocus', type: '(event) => void', description: 'Voláno při focus.' },
  { name: 'onBlur', type: '(event) => void', description: 'Voláno při blur.' },
  { name: 'ref', type: 'Ref<HTMLInputElement>', description: 'Forwardovaný ref na nativní input.' },
  { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", defaultValue: "'md'", description: 'Velikostní preset. Pevná výška pole 28 / 32 / 36 / 40 px, písmo 12 / 13 / 14 / 16 px.' },
  { name: 'fullWidth', type: 'boolean', defaultValue: 'false', description: 'Roztáhne pole na celou šířku rodiče (jako Input). Rozbalený seznam má šířku pole.' },
  { name: 'id', type: 'string', description: 'id nativního inputu. Automaticky generováno.' },
  { name: 'style', type: 'CSSProperties', description: 'Inline styly pro obalový element.' },
  { name: 'className', type: 'string', description: 'CSS třída.' },
  { name: 'aria-*, data-*, title, role…', type: 'HTMLAttributes<HTMLDivElement>', description: 'Ostatní HTML atributy se propouštějí na obalový element. Bez label se aria-label přenese i na input.' },
];

const ComboboxDemo: React.FC<{ size: any; multiple: boolean; clearable: boolean; allowCustom: boolean; fullWidth: boolean; helperText: string }> = ({
  size,
  multiple,
  clearable,
  allowCustom,
  fullWidth,
  helperText,
}) => {
  const [value, setValue] = useState<string>('');
  const [multiValue, setMultiValue] = useState<string[]>([]);
  return (
    <Combobox
      options={demoOptions}
      value={(multiple ? multiValue : value) as any}
      onChange={(multiple ? setMultiValue : setValue) as any}
      multiple={multiple as any}
      clearable={clearable as any}
      size={size}
      allowCustom={allowCustom}
      fullWidth={fullWidth}
      placeholder="Vyberte zemi…"
      label="Země"
      helperText={helperText || undefined}
      style={fullWidth ? undefined : { width: 300 }}
    />
  );
};

const SizesDemo: React.FC = () => {
  const [v, setV] = useState<string | null>(null);
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12, flexWrap: 'wrap' }}>
      {(['xs', 'sm', 'md', 'lg'] as const).map((s) => (
        <Combobox key={s} size={s} label={`Combobox ${s}`} options={demoOptions} value={v} onChange={setV} placeholder="Hledat…" style={{ width: 170 }} />
      ))}
    </div>
  );
};

const HelperDemo: React.FC = () => {
  const [v, setV] = useState<string | null>(null);
  return (
    <Combobox label="Země" helperText="Začněte psát název" options={demoOptions} value={v} onChange={setV} style={{ width: 280 }} />
  );
};

const KeyboardDemo: React.FC = () => {
  const [single, setSingle] = useState<string | null>('cz');
  const [multi, setMulti] = useState<string[]>(['cz', 'sk', 'de', 'at']);
  const [log, setLog] = useState<string[]>([]);
  const push = (v: string, r: string) => setLog((l) => [`${r}: "${v}"`, ...l].slice(0, 4));
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12, flexWrap: 'wrap' }}>
        <Combobox label="Clearable" options={demoOptions} value={single} onChange={setSingle} clearable onInputChange={push} style={{ width: 240 }} />
        <Combobox label="Multiple + clearable" multiple clearable options={demoOptions} value={multi} onChange={setMulti} style={{ width: 280 }} />
      </div>
      <span style={{ fontSize: 12, opacity: 0.6 }}>onInputChange (reason): {log.join(' | ') || '-'}</span>
    </div>
  );
};

const BasicDemo: React.FC = () => {
  const [val, setVal] = useState('');
  return (
    <Combobox
      options={demoOptions}
      value={val}
      onChange={setVal}
      placeholder="Hledat zemi…"
      label="Základní"
      style={{ width: 240 }}
    />
  );
};

const CustomDemo: React.FC = () => {
  const [val, setVal] = useState('');
  return (
    <Combobox
      options={demoOptions}
      value={val}
      onChange={setVal}
      allowCustom
      placeholder="Zadejte nebo vyberte…"
      label="Vlastní hodnoty"
      style={{ width: 240 }}
    />
  );
};

const MultiDemo: React.FC = () => {
  const [val, setVal] = useState<string[]>([]);
  return (
    <Combobox
      multiple
      options={demoOptions}
      value={val}
      onChange={setVal}
      placeholder="Vyberte země…"
      label="Vícenásobný výběr"
      style={{ width: 300 }}
    />
  );
};

// Simulace server-side hledání: výsledky se hledají podle kódu i klienta, ne jen podle labelu
const OP_CODES = [
  { value: 'OP-26-216', label: 'OP-26-216', name: 'BPM projekt Klínovka', client: 'Lesy ČR' },
  { value: 'OP-26-201', label: 'OP-26-201', name: 'Web relaunch', client: 'Alza' },
  { value: 'OP-26-190', label: 'OP-26-190', name: 'Intranet', client: 'Lesy ČR' },
  { value: 'OP-25-088', label: 'OP-25-088', name: 'Mobilní aplikace', client: 'ČSOB' },
];

const ServerSearchDemo: React.FC = () => {
  const [value, setValue] = useState<string | null>('OP-26-216');
  const [options, setOptions] = useState(OP_CODES);
  const [loading, setLoading] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const search = (q: string) => {
    setLoading(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      const needle = q.toLowerCase();
      setOptions(OP_CODES.filter((o) => !needle || o.name.toLowerCase().includes(needle) || o.client.toLowerCase().includes(needle) || o.value.toLowerCase().includes(needle)));
      setLoading(false);
    }, 400);
  };

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <Combobox
        options={options}
        value={value}
        onChange={setValue}
        onInputChange={search}
        filterOption={false}
        loading={loading}
        clearable
        placeholder="Kód, název zakázky nebo klient"
        label="OP kód"
        style={{ width: 340 }}
        renderOption={(o) => (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span style={{ fontWeight: 500 }}>{o.value}</span>
            <span style={{ fontSize: 12, opacity: 0.6 }}>{String(o.name)} / {String(o.client)}</span>
          </div>
        )}
      />
      <span style={{ fontSize: 12, opacity: 0.6 }}>Zkuste napsat "lesy" - filtr je na serveru, kit výsledky nezahazuje. Po otevření se ukáže celý seznam, ne jen vybraná položka.</span>
    </div>
  );
};

const FullWidthDemo: React.FC = () => {
  const [name, setName] = useState('');
  const [dept, setDept] = useState<string | null>(null);
  const [dept2, setDept2] = useState<string | null>(null);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: 400, maxWidth: '100%' }}>
      <Input fullWidth label="Název" placeholder="Název procesu" value={name} onChange={(e) => setName(e.target.value)} />
      <Combobox fullWidth className="combobox-fullwidth-demo" label="Oddělení (fullWidth)" options={demoOptions} value={dept} onChange={setDept} placeholder="Vyberte…" />
      <Combobox label="Oddělení (bez fullWidth)" options={demoOptions} value={dept2} onChange={setDept2} placeholder="Vyberte…" />
    </div>
  );
};

const CustomFilterDemo: React.FC = () => {
  const [value, setValue] = useState<string | null>(null);
  return (
    <Combobox
      options={OP_CODES}
      value={value}
      onChange={setValue}
      filterOption={(input, o) => `${o.value} ${o.name} ${o.client}`.toLowerCase().includes(input.toLowerCase())}
      placeholder="Hledat i podle klienta"
      label="Vlastní filterOption"
      style={{ width: 300 }}
    />
  );
};

export const ComboboxPage: React.FC = () => (
  <PageLayout>
    <H1>Combobox</H1>
    <Paragraph large>
      Kombinované vyhledávací pole se seznamem položek. Uživatel zadává text pro filtrování,
      podporuje navigaci klávesami a volitelně povoluje vlastní hodnoty mimo seznam.
    </Paragraph>

    <Playground
      controls={controls}
      render={(props) => (
        <ComboboxDemo
          size={props.size}
          multiple={props.multiple as boolean}
          clearable={props.clearable as boolean}
          allowCustom={props.allowCustom as boolean}
          fullWidth={props.fullWidth as boolean}
          helperText={props.helperText as string}
        />
      )}
    />

    <H2>Varianty</H2>
    <VariantShowcase label="Základní výběr">
      <BasicDemo />
    </VariantShowcase>

    <VariantShowcase label="S vlastními hodnotami">
      <CustomDemo />
    </VariantShowcase>

    <VariantShowcase label="Vícenásobný výběr">
      <MultiDemo />
    </VariantShowcase>

    <H2>Velikosti</H2>
    <VariantShowcase label="size xs / sm / md / lg - výška 28 / 32 / 36 / 40 px, tagy v multiple se vejdou do pevné výšky">
      <SizesDemo />
    </VariantShowcase>

    <H2>Helper text</H2>
    <VariantShowcase label="helperText pod polem (při error ho nahradí chybová zpráva)">
      <HelperDemo />
    </VariantShowcase>

    <H2>Ovládání klávesnicí</H2>
    <Paragraph>
      Křížek vymazání a křížek na tagu jsou skutečná tlačítka (<code>type="button"</code>, <code>aria-label</code>, focus ring) dostupná Tabem.
      Backspace v prázdném poli odebere poslední tag. Klik na zavřené pole s fokusem seznam otevře.
    </Paragraph>
    <VariantShowcase label="Tab na tagy a vymazání; onInputChange hlásí reason">
      <KeyboardDemo />
    </VariantShowcase>

    <H2>Na celou šířku</H2>
    <Paragraph>
      Kořen je <code>inline-flex</code>, takže ve sloupci nebo v modalu se pole smrskne na šířku placeholderu.
      <code> fullWidth</code> ho roztáhne na šířku rodiče stejně jako u <code>Input</code>; rozbalený seznam drží šířku pole.
    </Paragraph>
    <VariantShowcase label="Sloupec 400 px: Input fullWidth, Combobox fullWidth, Combobox bez fullWidth">
      <FullWidthDemo />
    </VariantShowcase>

    <H2>Server-side vyhledávání</H2>
    <Paragraph>
      S <code>filterOption={'{false}'}</code> kit nefiltruje podle labelu a zobrazí přesně to, co přijde v <code>options</code>.
      <code> loading</code> jen zobrazí spinner, psát jde dál. Při otevření se filtr resetuje, takže předvyplněná hodnota nezúží seznam na jedinou položku.
    </Paragraph>
    <VariantShowcase label="filterOption={false} + onInputChange + loading + renderOption s vlastními poli">
      <ServerSearchDemo />
    </VariantShowcase>
    <CodeBlock>{`<Combobox
  options={results}            // { value, label, name, client } - extra pole jsou povolená
  value={op}
  onChange={setOp}
  onInputChange={searchOnServer}
  filterOption={false}
  loading={loading}
  renderOption={(o) => <>{o.value} - {o.name}</>}
/>`}</CodeBlock>
    <VariantShowcase label="Vlastní klientský filtr přes více polí">
      <CustomFilterDemo />
    </VariantShowcase>

    <H2>Props</H2>
    <PropsTable props={propDefs} />
  </PageLayout>
);
