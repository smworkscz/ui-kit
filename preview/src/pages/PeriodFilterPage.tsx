import React, { useState } from 'react';
import { PeriodFilter, resolvePeriod } from '../../../src';
import type { PeriodValue } from '../../../src';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable, VariantShowcase } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

const controls: PlaygroundControl[] = [
  { type: 'select', prop: 'size', label: 'Velikost', options: ['xs', 'sm', 'md', 'lg'], defaultValue: 'md' },
  { type: 'boolean', prop: 'disabled', label: 'Disabled', defaultValue: false },
];

const propDefs: PropDef[] = [
  { name: 'value', type: 'PeriodValue', required: true, description: '{ kind: year | quarter | month | custom, year?, quarter?, month?, from?, to? }.' },
  { name: 'onChange', type: '(value: PeriodValue) => void', required: true, description: 'Voláno při změně režimu nebo hodnoty.' },
  { name: 'years', type: 'number[] | { from: number; to: number }', defaultValue: 'posledních 6 let', description: 'Nabízené roky: seznam, nebo rozsah.' },
  { name: 'kinds', type: 'PeriodKind[]', defaultValue: "['year', 'quarter', 'month', 'custom']", description: 'Zobrazené režimy v pořadí.' },
  { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", defaultValue: "'md'", description: 'Velikost všech prvků.' },
  { name: 'labels', type: 'Partial<PeriodFilterLabels>', description: 'Přepsání textů (year, quarter, month, custom, quarterOption, months, rangePlaceholder). Výchozí jsou české.' },
  { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Zakáže všechny prvky.' },
  { name: 'style', type: 'CSSProperties', description: 'Další inline styly pro kořenový element.' },
  { name: 'className', type: 'string', description: 'Dodatečná CSS třída.' },
];

const fmt = (d: Date) => d.toLocaleDateString('cs-CZ');

const Stateful: React.FC<{ initial: PeriodValue; [k: string]: any }> = ({ initial, ...rest }) => {
  const [value, setValue] = useState<PeriodValue>(initial);
  const { from, to } = resolvePeriod(value);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <PeriodFilter value={value} onChange={setValue} {...rest} />
      <span style={{ fontSize: 13, opacity: 0.7 }}>{fmt(from)} - {fmt(to)}</span>
    </div>
  );
};

export const PeriodFilterPage: React.FC = () => (
  <PageLayout>
    <H1>PeriodFilter</H1>
    <Paragraph large>
      Jeden filtr období: rok, kvartál, měsíc nebo vlastní rozsah. Skládá SegmentedControl, Select a DatePicker.
      Hodnotu převedete na datumy funkcí resolvePeriod.
    </Paragraph>

    <Playground
      controls={controls}
      render={(props) => (
        <Stateful initial={{ kind: 'year', year: new Date().getFullYear() }} size={props.size} disabled={props.disabled} />
      )}
    />

    <H2>Varianty</H2>
    <VariantShowcase label="Kvartál">
      <Stateful initial={{ kind: 'quarter', year: new Date().getFullYear(), quarter: 1 }} />
    </VariantShowcase>
    <VariantShowcase label="Jen rok a měsíc (kinds), roky 2022 - 2026">
      <Stateful initial={{ kind: 'month', year: 2026, month: 3 }} kinds={['year', 'month']} years={{ from: 2022, to: 2026 }} />
    </VariantShowcase>
    <VariantShowcase label="Vlastní rozsah">
      <Stateful initial={{ kind: 'custom' }} />
    </VariantShowcase>

    <H2>Props</H2>
    <PropsTable props={propDefs} />
  </PageLayout>
);
