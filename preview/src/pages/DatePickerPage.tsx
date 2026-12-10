import React, { useState } from 'react';
import { DatePicker } from '../../../src';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable, VariantShowcase } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

const controls: PlaygroundControl[] = [
  { type: 'select', prop: 'mode', label: 'Režim', options: ['single', 'range'], defaultValue: 'single' },
  { type: 'select', prop: 'size', label: 'Velikost', options: ['xs', 'sm', 'md', 'lg'], defaultValue: 'md' },
  { type: 'boolean', prop: 'showTime', label: 'Čas', defaultValue: false },
  { type: 'boolean', prop: 'clearable', label: 'Clearable', defaultValue: false },
  { type: 'boolean', prop: 'disabled', label: 'Disabled', defaultValue: false },
  { type: 'boolean', prop: 'error', label: 'Chyba', defaultValue: false },
];

const propDefs: PropDef[] = [
  { name: 'mode', type: "'single' | 'range'", defaultValue: "'single'", description: 'Režim výběru data. Určuje typ `value` a `onChange`.' },
  { name: 'showTime', type: 'boolean', defaultValue: 'false', description: 'Přidá výběr času (hodiny a minuty). V `range` si konec rozsahu drží čas, nastavený před druhým klikem.' },
  { name: 'open', type: 'boolean', description: 'Řízené otevření popoveru (controlled).' },
  { name: 'defaultOpen', type: 'boolean', defaultValue: 'false', description: 'Výchozí stav otevření pro neřízené použití.' },
  { name: 'onOpenChange', type: '(open: boolean) => void', description: 'Voláno při požadavku na otevření / zavření popoveru.' },
  { name: 'value', type: 'Date | null | [Date | null, Date | null]', description: '`single`: `Date | null`. `range`: `[Date | null, Date | null]`.' },
  { name: 'onChange', type: '(value: Date | null) => void | (value: [Date | null, Date | null]) => void', description: 'Callback při změně, typovaný podle `mode`. U rozpracovaného `range` je konec `null`.' },
  { name: 'label', type: 'string', description: 'Popisek nad polem. Trigger na něj odkazuje přes `aria-labelledby`.' },
  { name: 'placeholder', type: 'string', description: 'Zástupný text při prázdné hodnotě.' },
  { name: 'error', type: 'boolean | string', description: 'Chybový stav; řetězec se zobrazí pod polem.' },
  { name: 'helperText', type: 'string', description: 'Nápovědný text pod polem.' },
  { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Zakáže interakci.' },
  { name: 'loading', type: 'boolean', defaultValue: 'false', description: 'Neinteraktivní stav se spinnerem.' },
  { name: 'clearable', type: 'boolean', defaultValue: 'false', description: 'Tlačítko vymazání (skutečný `button` dostupný z klávesnice).' },
  { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", defaultValue: "'md'", description: 'Velikostní preset, výška pole 28 / 32 / 36 / 40 px.' },
  { name: 'fullWidth', type: 'boolean', defaultValue: 'false', description: 'Roztáhne pole na celou šířku kontejneru.' },
  { name: 'required', type: 'boolean', description: 'Hvězdička u popisku.' },
  { name: 'minDate', type: 'Date', description: 'Minimální povolené datum.' },
  { name: 'maxDate', type: 'Date', description: 'Maximální povolené datum.' },
  { name: 'presets', type: "Array<{ label: string; value: Date | [Date, Date] }>", description: 'Předdefinované rychlé výběry data.' },
  { name: 'presetsLabel', type: 'string', defaultValue: "'Rychlý výběr'", description: 'Nadpis sekce presetů.' },
  { name: 'disabledDates', type: '(date: Date) => boolean', description: 'Funkce pro zakázání konkrétních dat v kalendáři.' },
  { name: 'firstDayOfWeek', type: 'number', defaultValue: '1', description: 'První den v týdnu (ISO: 1 = pondělí).' },
  { name: 'style', type: 'React.CSSProperties', description: 'Další inline styly kořenového obalu.' },
  { name: 'className', type: 'string', description: 'CSS třída kořenového obalu.' },
  { name: '...rest', type: 'HTMLAttributes<HTMLDivElement>', description: 'Ostatní atributy (aria-*, data-*, id) se předávají na kořenový element.' },
];

const DatePickerDemo: React.FC<{ mode: string; size: string; showTime: boolean; clearable: boolean; disabled: boolean; error: boolean }> = (props) => {
  const [value, setValue] = useState<any>(null);
  return (
    <div style={{ width: 280 }}>
      <DatePicker
        mode={props.mode as any}
        size={props.size as any}
        showTime={props.showTime}
        clearable={props.clearable}
        disabled={props.disabled}
        error={props.error ? 'Vyberte datum' : false}
        label="Datum"
        value={value}
        onChange={setValue}
      />
    </div>
  );
};

const RangeTimeDemo: React.FC = () => {
  const [value, setValue] = useState<[Date | null, Date | null]>([null, null]);
  return (
    <div style={{ width: 360 }}>
      <DatePicker mode="range" showTime clearable label="Období" value={value} onChange={setValue} />
    </div>
  );
};

export const DatePickerPage: React.FC = () => (
  <PageLayout>
    <H1>DatePicker</H1>
    <Paragraph large>Výběr data s kalendářem. Podporuje single i range režim a volitelný výběr času.</Paragraph>

    <Playground controls={controls} render={(props) => <DatePickerDemo {...props as any} />} />

    <H2>Velikosti</H2>
    <VariantShowcase label="xs / sm / md / lg (28 / 32 / 36 / 40 px)">
      <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end', flexWrap: 'wrap' }}>
        {(['xs', 'sm', 'md', 'lg'] as const).map((sz) => (
          <div key={sz} style={{ width: 200 }}>
            <DatePicker size={sz} label={sz} />
          </div>
        ))}
      </div>
    </VariantShowcase>

    <H2>Rozsah s časem</H2>
    <VariantShowcase label="range + showTime (konec rozsahu drží nastavený čas)">
      <RangeTimeDemo />
    </VariantShowcase>

    <H2>Date presets</H2>
    <VariantShowcase label="Rychlý výběr s předdefinovanými hodnotami">
      <div style={{ width: 280 }}>
        <DatePicker
          label="Období"
          mode="single"
          presets={[
            { label: 'Dnes', value: new Date() },
            { label: 'Včera', value: new Date(Date.now() - 86400000) },
            { label: 'Před týdnem', value: new Date(Date.now() - 7 * 86400000) },
          ]}
          presetsLabel="Rychlý výběr"
        />
      </div>
    </VariantShowcase>

    <H2>Props</H2>
    <PropsTable props={propDefs} />
  </PageLayout>
);
