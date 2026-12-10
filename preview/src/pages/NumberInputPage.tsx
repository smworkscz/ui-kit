import React, { useState } from 'react';
import { NumberInput } from '../../../src';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable, VariantShowcase } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

const controls: PlaygroundControl[] = [
  { type: 'select', prop: 'variant', label: 'Varianta', options: ['default', 'compact', 'inline'], defaultValue: 'default' },
  { type: 'select', prop: 'size', label: 'Velikost', options: ['xs', 'sm', 'md', 'lg'], defaultValue: 'md' },
  { type: 'text', prop: 'step', label: 'Krok', defaultValue: '1' },
  { type: 'boolean', prop: 'hasMin', label: 'Min (0)', defaultValue: false },
  { type: 'boolean', prop: 'hasMax', label: 'Max (100)', defaultValue: false },
  { type: 'boolean', prop: 'disabled', label: 'Disabled', defaultValue: false },
  { type: 'boolean', prop: 'allowEmpty', label: 'allowEmpty', defaultValue: false },
];

const propDefs: PropDef[] = [
  { name: 'value', type: 'number | null', description: 'Aktuální numerická hodnota. null = prázdné pole (jen s allowEmpty).', required: true },
  { name: 'onChange', type: '(value: number | null) => void', description: 'Callback volaný při změně hodnoty. Bez allowEmpty je typ (value: number) => void.', required: true },
  { name: 'allowEmpty', type: 'boolean', defaultValue: 'false', description: 'Povolí prázdné pole: vymazání zavolá onChange(null) a blur prázdné pole nenahradí hodnotou min.' },
  { name: 'min', type: 'number', description: 'Minimální povolená hodnota. Ořez až při opuštění pole, během psaní se propaguje jen hodnota v rozsahu.' },
  { name: 'max', type: 'number', description: 'Maximální povolená hodnota.' },
  { name: 'step', type: 'number', defaultValue: '1', description: 'Krok inkrementace / dekrementace (tlačítka i šipky na klávesnici).' },
  { name: 'variant', type: "'default' | 'compact' | 'inline'", defaultValue: "'default'", description: 'default = tlačítka po stranách, compact = šipky vpravo, inline = bez tlačítek a rámečku v klidu (editace v buňce).' },
  { name: 'label', type: 'string', description: 'Popisek zobrazený nad polem.' },
  { name: 'required', type: 'boolean', description: 'Hvězdička u popisku.' },
  { name: 'placeholder', type: 'string', description: 'Zástupný text prázdného pole.' },
  { name: 'error', type: 'boolean | string', description: 'Chybový stav nebo chybová zpráva.' },
  { name: 'helperText', type: 'string', description: 'Nápovědný text pod polem (stejně jako u Input).' },
  { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Zakáže celé pole včetně tlačítek.' },
  { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", defaultValue: "'md'", description: 'Velikostní preset. Pevná výška (border-box): xs 28 / sm 32 / md 36 / lg 40 px, písmo 12 / 13 / 14 / 16 px.' },
  { name: 'fullWidth', type: 'boolean', defaultValue: 'false', description: 'Roztáhne pole na celou šířku kontejneru.' },
  { name: 'prefix', type: 'string', description: 'Text zobrazený před hodnotou (např. měna).' },
  { name: 'suffix', type: 'string', description: 'Text zobrazený za hodnotou (např. jednotka).' },
  { name: 'onCommit', type: '(value: number | null) => void', description: 'Voláno na blur a Enter, jen pokud se hodnota od získání fokusu změnila.' },
  { name: 'id', type: 'string', description: 'id nativního inputu.' },
  { name: 'name', type: 'string', description: 'Atribut name nativního inputu.' },
  { name: 'style', type: 'CSSProperties', description: 'Inline styly pro obalový element.' },
  { name: 'className', type: 'string', description: 'CSS třída.' },
  { name: '...rest', type: 'InputHTMLAttributes', description: 'Ostatní nativní atributy (aria-*, data-*, onFocus, onBlur, onKeyDown, autoComplete, ...) se předají nativnímu <input>.' },
];

const NumberInputDemo: React.FC<{ variant: any; size: any; step: string; hasMin: boolean; hasMax: boolean; disabled: boolean; allowEmpty: boolean }> = ({
  variant,
  size,
  step,
  hasMin,
  hasMax,
  disabled,
  allowEmpty,
}) => {
  const [value, setValue] = useState<number | null>(5);
  return (
    <NumberInput
      value={value}
      onChange={setValue}
      allowEmpty={allowEmpty as any}
      variant={variant}
      size={size}
      step={Number(step) || 1}
      min={hasMin ? 0 : undefined}
      max={hasMax ? 100 : undefined}
      disabled={disabled}
      label="Množství"
      helperText={allowEmpty ? 'Pole může zůstat prázdné (null)' : undefined}
    />
  );
};

const AllowEmptyDemo: React.FC = () => {
  const [port, setPort] = useState<number | null>(null);
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 16, flexWrap: 'wrap' }}>
      <NumberInput
        value={port}
        onChange={setPort}
        allowEmpty
        min={1}
        max={65535}
        variant="compact"
        label="Port"
        placeholder="nevíme"
        helperText="Prázdné = doplní se později, tab přes pole ho nenastaví na 1"
        style={{ width: 220 }}
      />
      <span style={{ fontSize: 13, opacity: 0.7, paddingBottom: 26 }}>value: {port === null ? 'null' : port}</span>
    </div>
  );
};

const InlineDemo: React.FC = () => {
  const [hours, setHours] = useState(6.5);
  const [saved, setSaved] = useState<number | null>(null);
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <NumberInput value={hours} onChange={setHours} variant="inline" step={0.5} min={0} suffix="h" onCommit={(v) => setSaved(v)} style={{ width: 110 }} aria-label="Hodiny" />
      <span style={{ fontSize: 12, opacity: 0.6 }}>onCommit: {saved ?? '-'}</span>
    </div>
  );
};

const SizesDemo: React.FC = () => {
  const [x, setX] = useState(0);
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  const [c, setC] = useState(0);
  return (
    <>
      <NumberInput value={x} onChange={setX} size="xs" label="XSmall (28)" />
      <NumberInput value={a} onChange={setA} size="sm" label="Small (32)" />
      <NumberInput value={b} onChange={setB} size="md" label="Medium (36)" />
      <NumberInput value={c} onChange={setC} size="lg" label="Large (40)" />
    </>
  );
};

const CompactDemo: React.FC = () => {
  const [a, setA] = useState(1);
  const [b, setB] = useState(10);
  return (
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
      <NumberInput value={a} onChange={setA} variant="compact" label="Počet" style={{ width: 120 }} />
      <NumberInput value={b} onChange={setB} variant="compact" suffix="ks" label="Položky" style={{ width: 140 }} />
    </div>
  );
};

export const NumberInputPage: React.FC = () => (
  <PageLayout>
    <H1>NumberInput</H1>
    <Paragraph large>
      Numerické vstupní pole s tlačítky +/− pro inkrementaci a dekrementaci.
      Podporuje rozsah min/max, krok, prefix/suffix a podržení tlačítka pro plynulou změnu hodnoty.
    </Paragraph>

    <Playground
      controls={controls}
      render={(props) => (
        <NumberInputDemo
          variant={props.variant}
          size={props.size}
          step={props.step}
          hasMin={props.hasMin}
          hasMax={props.hasMax}
          disabled={props.disabled}
          allowEmpty={props.allowEmpty}
        />
      )}
    />

    <H2>Varianty</H2>
    <VariantShowcase label="Velikosti">
      <SizesDemo />
    </VariantShowcase>

    <VariantShowcase label="Kompaktní varianta">
      <CompactDemo />
    </VariantShowcase>

    <VariantShowcase label="Inline varianta (editace v buňce) + onCommit">
      <InlineDemo />
    </VariantShowcase>

    <H2>Prázdná hodnota</H2>
    <Paragraph>
      S <code>allowEmpty</code> je typ hodnoty <code>number | null</code>. Prázdné pole zůstane prázdné i po opuštění,
      hodnota mimo rozsah se ořízne až na blur.
    </Paragraph>
    <VariantShowcase label="allowEmpty + min={1} + helperText">
      <AllowEmptyDemo />
    </VariantShowcase>

    <H2>Props</H2>
    <PropsTable props={propDefs} />
  </PageLayout>
);
