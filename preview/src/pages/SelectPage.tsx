import React, { useRef, useState } from 'react';
import { Select, Input, Button } from '../../../src';
import type { SelectOption } from '../../../src';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable, VariantShowcase, CodeBlock } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

const demoOptions = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
  { value: 'angular', label: 'Angular' },
  { value: 'svelte', label: 'Svelte' },
  { value: 'solid', label: 'SolidJS' },
];

const colorOptions = [
  { value: 'red', label: 'Červená', color: '#EF3838' },
  { value: 'green', label: 'Zelená', color: '#00A205' },
  { value: 'blue', label: 'Modrá', color: '#3B82F6' },
  { value: 'orange', label: 'Oranžová', color: '#FC4F00' },
  { value: 'purple', label: 'Fialová', color: '#8B5CF6' },
];

const SelectDemo: React.FC<{ size: string; searchable: boolean; clearable: boolean; multiple: boolean; disabled: boolean; loading: boolean; error: boolean; label: string; creatable: boolean; chipDisplay: string }> = (props) => {
  const [value, setValue] = useState<string | string[] | null>(null);
  return (
    <div style={{ width: 280 }}>
      <Select
        options={demoOptions}
        value={value as any}
        onChange={setValue as any}
        size={props.size as any}
        searchable={props.searchable}
        clearable={props.clearable as any}
        multiple={props.multiple as any}
        disabled={props.disabled}
        loading={props.loading}
        error={props.error ? 'Vyberte alespoň jednu položku' : false}
        label={props.label || undefined}
        placeholder="Vyberte framework..."
        creatable={props.creatable}
        chipDisplay={props.chipDisplay as 'inline' | 'count'}
      />
    </div>
  );
};

const controls: PlaygroundControl[] = [
  { type: 'select', prop: 'size', label: 'Velikost', options: ['xs', 'sm', 'md', 'lg'], defaultValue: 'md' },
  { type: 'text', prop: 'label', label: 'Label', defaultValue: 'Framework' },
  { type: 'boolean', prop: 'searchable', label: 'Searchable', defaultValue: false },
  { type: 'boolean', prop: 'clearable', label: 'Clearable', defaultValue: false },
  { type: 'boolean', prop: 'multiple', label: 'Multiple', defaultValue: false },
  { type: 'boolean', prop: 'disabled', label: 'Disabled', defaultValue: false },
  { type: 'boolean', prop: 'loading', label: 'Loading', defaultValue: false },
  { type: 'boolean', prop: 'error', label: 'Chyba', defaultValue: false },
  { type: 'boolean', prop: 'creatable', label: 'Creatable', defaultValue: false },
  { type: 'select', prop: 'chipDisplay', label: 'Chip display', options: ['inline', 'count'], defaultValue: 'inline' },
];

const propDefs: PropDef[] = [
  { name: 'label', type: 'string', description: 'Popisek zobrazený nad selectem.' },
  { name: 'required', type: 'boolean', description: 'Hvězdička u popisku.' },
  { name: 'options', type: '(SelectOption<V> | { label: string; options: SelectOption<V>[] })[]', required: true, description: 'Položky pro výběr; objekt s options = skupina (optgroup). Hodnoty string nebo number.' },
  { name: 'value', type: 'V | null (multiple: V[])', description: 'Aktuální hodnota. V se odvodí z options.' },
  { name: 'onChange', type: '(value: V) => void', description: 'Při změně výběru. S clearable: (value: V | null), s multiple: (value: V[]).' },
  { name: 'multiple', type: 'boolean', defaultValue: 'false', description: 'Povolí vícenásobný výběr.' },
  { name: 'searchable', type: 'boolean', defaultValue: 'false', description: 'Zobrazí vyhledávací pole v dropdown.' },
  { name: 'clearable', type: 'boolean', defaultValue: 'false', description: 'Zobrazí tlačítko pro vymazání výběru (onChange pak může dostat null).' },
  { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Zakáže interakci.' },
  { name: 'loading', type: 'boolean', defaultValue: 'false', description: 'Zobrazí spinner místo šipky.' },
  { name: 'error', type: 'boolean | string', description: 'Chybový stav nebo zpráva.' },
  { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", defaultValue: "'md'", description: 'Velikostní preset shodný s Input / DatePicker / Combobox. Pevná výška pole 28 / 32 / 36 / 40 px, písmo 12 / 13 / 14 / 16 px.' },
  { name: 'placeholder', type: 'string', defaultValue: "'Vyberte…'", description: 'Zástupný text.' },
  { name: 'maxDropdownHeight', type: 'number', defaultValue: '240', description: 'Maximální výška dropdown v px.' },
  { name: 'onOpenChange', type: '(open: boolean) => void', description: 'Voláno při otevření / zavření dropdownu.' },
  { name: 'id', type: 'string', description: 'id triggeru pro label htmlFor. Automaticky generováno.' },
  { name: 'ref', type: 'Ref<HTMLDivElement>', description: 'Forwardovaný ref na trigger: ref.current.focus().' },
  { name: 'onSearch', type: '(query: string) => Promise<SelectOption[]>', description: 'Async server-side vyhledávání.' },
  { name: 'creatable', type: 'boolean', defaultValue: 'false', description: 'Povolí uživateli vytvořit novou hodnotu.' },
  { name: 'onCreateOption', type: '(label: string) => void', description: 'Callback při vytvoření nové hodnoty.' },
  { name: 'chipDisplay', type: "'inline' | 'count'", defaultValue: "'inline'", description: 'Způsob zobrazení vybraných v multiple režimu.' },
  { name: 'renderOption', type: '(option, selected) => ReactNode', description: 'Vlastní renderování položky v seznamu.' },
  { name: 'renderValue', type: '(option) => ReactNode', description: 'Vlastní renderování vybrané hodnoty.' },
  { name: 'style', type: 'CSSProperties', description: 'Inline styly pro kořenový obal.' },
  { name: 'className', type: 'string', description: 'CSS třída kořenového obalu.' },
  { name: 'aria-*, data-*, title, role…', type: 'HTMLAttributes<HTMLDivElement>', description: 'Ostatní HTML atributy se propouštějí na kořenový obal. S label má trigger aria-labelledby na popisek; bez label se použije aria-label.' },
];

const monthOptions = [
  { label: 'Jaro', options: [{ value: 3, label: 'Březen' }, { value: 4, label: 'Duben' }, { value: 5, label: 'Květen' }] },
  { label: 'Léto', options: [{ value: 6, label: 'Červen' }, { value: 7, label: 'Červenec' }, { value: 8, label: 'Srpen' }] },
  { label: 'Podzim', options: [{ value: 9, label: 'Září' }, { value: 10, label: 'Říjen' }, { value: 11, label: 'Listopad' }] },
];

const GroupsDemo: React.FC = () => {
  const [month, setMonth] = useState<number | null>(6);
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 16 }}>
      <div style={{ width: 240 }}>
        <Select label="Měsíc" options={monthOptions} value={month} onChange={setMonth} clearable searchable />
      </div>
      <span style={{ fontSize: 13, opacity: 0.7, paddingBottom: 10 }}>value: {month === null ? 'null' : `${month} (${typeof month})`}</span>
    </div>
  );
};

const actionOptions = [
  { value: 'token', label: 'vydal pomocníkovi token na klon repozitáře' },
  { value: 'revoke', label: 'odebral uznání instalaci GitHub App' },
  { value: 'register', label: 'zaregistroval novou doménu do routeru' },
  { value: 'deploy', label: 'nasadil verzi do produkčního prostředí' },
];

const LongLabelsDemo: React.FC = () => {
  const [v, setV] = useState<string | null>(null);
  return (
    <div style={{ width: 180 }}>
      <Select label="Akce" placeholder="Filtr akce" options={actionOptions} value={v} onChange={setV} clearable />
    </div>
  );
};

const SizesDemo: React.FC = () => {
  const [x, setX] = useState<string | null>(null);
  const [a, setA] = useState<string | null>(null);
  const [b, setB] = useState<string | null>(null);
  const [c, setC] = useState<string | null>(null);
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12, flexWrap: 'wrap' }}>
      <Input size="sm" label="Input sm" placeholder="Hledat" />
      <div style={{ width: 160 }}><Select size="xs" label="Select xs" options={demoOptions} value={x} onChange={setX} /></div>
      <div style={{ width: 160 }}><Select size="sm" label="Select sm" options={demoOptions} value={a} onChange={setA} /></div>
      <div style={{ width: 160 }}><Select size="md" label="Select md" options={demoOptions} value={b} onChange={setB} /></div>
      <div style={{ width: 160 }}><Select size="lg" label="Select lg" options={demoOptions} value={c} onChange={setC} /></div>
    </div>
  );
};

const KeyboardDemo: React.FC = () => {
  const [single, setSingle] = useState<string | null>('vue');
  const [multi, setMulti] = useState<string[]>(['react', 'svelte']);
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12, flexWrap: 'wrap' }}>
      <div style={{ width: 240 }}><Select label="Clearable" options={demoOptions} value={single} onChange={setSingle} clearable /></div>
      <div style={{ width: 280 }}><Select label="Multiple" options={demoOptions} value={multi} onChange={setMulti} multiple clearable /></div>
    </div>
  );
};

const RefDemo: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [v, setV] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12 }}>
      <div style={{ width: 200 }}>
        <Select ref={ref} label="Framework" options={demoOptions} value={v} onChange={setV} onOpenChange={setOpen} />
      </div>
      <Button variant="outline" onClick={() => ref.current?.focus()}>Fokus přes ref</Button>
      <span style={{ fontSize: 13, opacity: 0.7, paddingBottom: 10 }}>onOpenChange: {String(open)}</span>
    </div>
  );
};

export const SelectPage: React.FC = () => (
  <PageLayout>
    <H1>Select</H1>
    <Paragraph large>Výběr ze seznamu hodnot s podporou vyhledávání, vícenásobného výběru a klávesové navigace.</Paragraph>

    <Playground
      controls={controls}
      render={(props) => (
        <SelectDemo size={props.size} label={props.label} searchable={props.searchable as boolean} clearable={props.clearable as boolean} multiple={props.multiple as boolean} disabled={props.disabled as boolean} loading={props.loading as boolean} error={props.error as boolean} creatable={props.creatable as boolean} chipDisplay={props.chipDisplay as string} />
      )}
    />

    <H2>Varianty</H2>
    <VariantShowcase label="Základní">
      <Select options={demoOptions} placeholder="Výchozí" />
    </VariantShowcase>
    <VariantShowcase label="S vyhledáváním">
      <Select options={demoOptions} searchable placeholder="Hledat..." />
    </VariantShowcase>

    <H2>Velikosti</H2>
    <VariantShowcase label="size xs / sm / md / lg - výška 28 / 32 / 36 / 40 px, stejná jako Input se stejným size">
      <SizesDemo />
    </VariantShowcase>

    <H2>Skupiny a číselné hodnoty</H2>
    <Paragraph>
      Položky lze seskupit objektem <code>{'{ label, options }'}</code>. Hodnoty mohou být <code>number</code>,
      typ <code>onChange</code> se odvodí z <code>options</code> a z <code>multiple</code> / <code>clearable</code>.
    </Paragraph>
    <VariantShowcase label="Optgroupy + value: number | null">
      <GroupsDemo />
    </VariantShowcase>
    <CodeBlock>{`<Select
  options={[
    { label: 'Jaro', options: [{ value: 3, label: 'Březen' }, { value: 4, label: 'Duben' }] },
    { label: 'Léto', options: [{ value: 6, label: 'Červen' }] },
  ]}
  value={month}                 // number | null
  onChange={setMonth}           // (value: number | null) => void  (clearable)
  clearable
/>`}</CodeBlock>

    <H2>Dlouhé popisky</H2>
    <Paragraph>Seznam roste do obsahu (min. šířka = šířka pole, max. = viewport) a dlouhé popisky se zalamují místo utnutí.</Paragraph>
    <VariantShowcase label="Úzké pole v řádkovém filtru">
      <LongLabelsDemo />
    </VariantShowcase>

    <H2>Ovládání klávesnicí</H2>
    <Paragraph>
      Křížek vymazání i křížek na tagu jsou skutečná tlačítka (<code>type="button"</code>, <code>aria-label</code>, focus ring):
      dostanete se na ně Tabem a aktivujete Enterem / mezerníkem. Trigger má <code>aria-labelledby</code> na viditelný <code>label</code>.
    </Paragraph>
    <VariantShowcase label="Tab na trigger, pak na křížky tagů a na vymazání">
      <KeyboardDemo />
    </VariantShowcase>

    <H2>Ref a stav dropdownu</H2>
    <VariantShowcase label="forwardRef na trigger + onOpenChange">
      <RefDemo />
    </VariantShowcase>

    <H2>Creatable</H2>
    <VariantShowcase label="Uživatel může vytvořit vlastní hodnotu - searchable + multiple + creatable">
      <div style={{ width: 320 }}>
        <Select options={demoOptions} searchable multiple creatable placeholder="Vyberte nebo vytvořte..." />
      </div>
    </VariantShowcase>

    <H2>Custom renderOption</H2>
    <VariantShowcase label="Vlastní renderování položky - barevná tečka + label (renderOption nahrazuje celý řádek včetně fajfky)">
      <div style={{ width: 320 }}>
        <Select
          options={colorOptions}
          placeholder="Vyberte barvu..."
          renderOption={(option: SelectOption) => (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: (option as any).color, flexShrink: 0 }} />
              <span>{option.label}</span>
            </div>
          )}
        />
      </div>
    </VariantShowcase>

    <H2>Props</H2>
    <PropsTable props={propDefs} />
  </PageLayout>
);
