import React, { useState } from 'react';
import { Checkbox, CheckboxGroup } from '../../../src';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable, VariantShowcase } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

const controls: PlaygroundControl[] = [
  { type: 'select', prop: 'size', label: 'Velikost', options: ['sm', 'md', 'lg'], defaultValue: 'md' },
  { type: 'text', prop: 'label', label: 'Label', defaultValue: 'Souhlasím s podmínkami' },
  { type: 'boolean', prop: 'disabled', label: 'Disabled', defaultValue: false },
  { type: 'boolean', prop: 'indeterminate', label: 'Indeterminate', defaultValue: false },
  { type: 'boolean', prop: 'error', label: 'Chyba', defaultValue: false },
  { type: 'boolean', prop: 'block', label: 'Block', defaultValue: false },
];

const propDefs: PropDef[] = [
  { name: 'checked', type: 'boolean', defaultValue: 'false', description: 'Stav zaškrtnutí.' },
  { name: 'onChange', type: '(checked: boolean) => void', description: 'Callback při změně.' },
  { name: 'label', type: 'string', description: 'Textový popisek.' },
  { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Zakáže interakci.' },
  { name: 'error', type: 'boolean | string', description: 'Chybový stav nebo zpráva.' },
  { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: 'Velikost checkboxu.' },
  { name: 'indeterminate', type: 'boolean', defaultValue: 'false', description: 'Neurčitý stav (čárka místo fajfky).' },
  { name: 'block', type: 'boolean', defaultValue: 'false', description: 'Blokové vykreslení (display: flex, width: fit-content). Checkboxy pod sebou se neslévají do řádku ani bez obalu.' },
  { name: 'aria-label', type: 'string', description: 'Přístupný název bez viditelného popisku.' },
  { name: 'aria-labelledby', type: 'string', description: 'ID prvku, který slouží jako přístupný název.' },
  { name: 'style', type: 'CSSProperties', description: 'Další inline styly pro obalový element.' },
  { name: 'className', type: 'string', description: 'Dodatečná CSS třída pro obalový element.' },
  { name: '...rest', type: 'InputHTMLAttributes<HTMLInputElement>', description: 'Nativní atributy inputu (name, value, id, required, data-*) prochází na input. FormData a label htmlFor fungují.' },
];

const groupPropDefs: PropDef[] = [
  { name: 'children', type: 'ReactNode', required: true, description: 'Komponenty Checkbox.' },
  { name: 'label', type: 'string', description: 'Popisek skupiny.' },
  { name: 'error', type: 'boolean | string', description: 'Chybový stav skupiny. Při řetězci se zobrazí chybová zpráva.' },
  { name: 'style', type: 'CSSProperties', description: 'Další inline styly.' },
  { name: 'className', type: 'string', description: 'Dodatečná CSS třída.' },
];

const CheckboxDemo: React.FC<{ size: string; label: string; disabled: boolean; indeterminate: boolean; error: boolean; block: boolean }> = (props) => {
  const [checked, setChecked] = useState(false);
  return (
    <Checkbox
      checked={checked}
      onChange={setChecked}
      size={props.size as any}
      label={props.label}
      disabled={props.disabled}
      indeterminate={props.indeterminate}
      block={props.block}
      error={props.error ? 'Toto pole je povinné' : false}
    />
  );
};

const FormDemo: React.FC = () => {
  const [agree, setAgree] = useState(false);
  const [news, setNews] = useState(true);
  const [result, setResult] = useState<string>('');
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        setResult(Array.from(fd.entries()).map(([k, v]) => `${k}=${v}`).join(', ') || '(nic)');
      }}
      style={{ display: 'flex', flexDirection: 'column', gap: 8 }}
    >
      <Checkbox name="agree" value="yes" label="Souhlasím s podmínkami" checked={agree} onChange={setAgree} />
      <Checkbox name="newsletter" value="yes" label="Chci dostávat novinky" checked={news} onChange={setNews} />
      <button type="submit" style={{ alignSelf: 'flex-start', fontSize: 13 }}>Odeslat (FormData)</button>
      {result && <span style={{ fontSize: 12, opacity: 0.6 }}>FormData: {result}</span>}
    </form>
  );
};

export const CheckboxPage: React.FC = () => (
  <PageLayout>
    <H1>Checkbox</H1>
    <Paragraph large>Zaškrtávací pole s podporou indeterminate stavu, chybových zpráv a různých velikostí.</Paragraph>

    <Playground controls={controls} render={(props) => <CheckboxDemo {...props as any} />} />

    <H2>Varianty</H2>
    <VariantShowcase label="Velikosti">
      <Checkbox size="sm" label="Small" checked />
      <Checkbox size="md" label="Medium" checked />
      <Checkbox size="lg" label="Large" checked />
    </VariantShowcase>
    <VariantShowcase label="Stavy">
      <Checkbox label="Výchozí" />
      <Checkbox label="Zaškrtnutý" checked />
      <Checkbox label="Neurčitý" indeterminate />
      <Checkbox label="Zakázaný" disabled />
    </VariantShowcase>
    <VariantShowcase label="block - pod sebou bez obalu (výchozí inline-flex by je slil do řádku)">
      <div>
        <Checkbox block label="Export včetně milníků" />
        <Checkbox block label="Export včetně závislostí" />
        <Checkbox block label="Export včetně poznámek" />
      </div>
    </VariantShowcase>

    <H2>V nativním formuláři</H2>
    <VariantShowcase label="name + value se dostanou do FormData">
      <FormDemo />
    </VariantShowcase>

    <H2>CheckboxGroup</H2>
    <VariantShowcase label="CheckboxGroup s popiskem a chybou">
      <CheckboxGroup label="Notifikace" error="Vyberte alespoň jednu možnost.">
        <Checkbox label="E-mail" checked />
        <Checkbox label="SMS" />
      </CheckboxGroup>
    </VariantShowcase>

    <H2>Props</H2>
    <PropsTable props={propDefs} />
    <H2>CheckboxGroup Props</H2>
    <PropsTable props={groupPropDefs} />
  </PageLayout>
);
