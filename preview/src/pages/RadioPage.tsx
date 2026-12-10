import React, { useState } from 'react';
import { RadioGroup, Radio } from '../../../src';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable, VariantShowcase } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

const demoOptions = [
  { value: 'email', label: 'E-mail' },
  { value: 'sms', label: 'SMS' },
  { value: 'push', label: 'Push notifikace' },
];

const controls: PlaygroundControl[] = [
  { type: 'select', prop: 'size', label: 'Velikost', options: ['sm', 'md', 'lg'], defaultValue: 'md' },
  { type: 'select', prop: 'direction', label: 'Směr', options: ['vertical', 'horizontal'], defaultValue: 'vertical' },
  { type: 'boolean', prop: 'error', label: 'Chyba', defaultValue: false },
];

const propDefs: PropDef[] = [
  { name: 'value', type: 'V', description: 'Aktuálně vybraná hodnota. Komponenta je generická, `V` se odvodí z `options`.' },
  { name: 'onChange', type: '(value: V) => void', description: 'Callback při změně.' },
  { name: 'options', type: 'RadioGroupOption<V>[]', required: true, description: 'Seznam voleb: { value: V, label, helperText?, disabled? }.' },
  { name: 'name', type: 'string', description: 'Atribut name pro všechny přepínače (FormData, šipky). Automaticky generováno.' },
  { name: 'label', type: 'string', description: 'Popisek skupiny.' },
  { name: 'direction', type: "'vertical' | 'horizontal'", defaultValue: "'vertical'", description: 'Rozložení položek.' },
  { name: 'error', type: 'boolean | string', description: 'Chybový stav.' },
  { name: 'helperText', type: 'string', description: 'Nápovědný text pod skupinou.' },
  { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: 'Velikost přepínačů.' },
  { name: 'className', type: 'string', description: 'Dodatečná CSS třída.' },
  { name: 'style', type: 'CSSProperties', description: 'Další inline styly.' },
];

const radioPropDefs: PropDef[] = [
  { name: 'value', type: 'string', required: true, description: 'Hodnota přepínače.' },
  { name: 'checked', type: 'boolean', defaultValue: 'false', description: 'Zda je vybrán.' },
  { name: 'onChange', type: '(value: string) => void', description: 'Callback při výběru.' },
  { name: 'label', type: 'string', description: 'Popisek.' },
  { name: 'helperText', type: 'string', description: 'Vysvětlivka tlumeně pod popiskem.' },
  { name: 'name', type: 'string', description: 'Spojuje přepínače do skupiny (šipky přepínají v rámci name).' },
  { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Zakáže přepínač.' },
  { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: 'Velikost.' },
  { name: 'className', type: 'string', description: 'Dodatečná CSS třída.' },
  { name: 'style', type: 'CSSProperties', description: 'Další inline styly.' },
  { name: '...rest', type: 'InputHTMLAttributes<HTMLInputElement>', description: 'Nativní atributy inputu (id, aria-*, data-*, ...) se předají dál.' },
];

const RadioDemo: React.FC<{ size: string; direction: string; error: boolean }> = (props) => {
  const [value, setValue] = useState<string>('');
  return (
    <RadioGroup
      options={demoOptions}
      value={value}
      onChange={setValue}
      size={props.size as any}
      direction={props.direction as any}
      label="Způsob notifikace"
      error={props.error ? 'Vyberte jednu z možností' : false}
    />
  );
};

const HelperTextDemo: React.FC = () => {
  const [value, setValue] = useState('login');
  return (
    <RadioGroup
      label="Ochrana domény"
      value={value}
      onChange={setValue}
      options={[
        { value: 'login', label: 'Přihlášení do SamHubu', helperText: 'Přístup mají jen přihlášení uživatelé, sdílený odkaz nefunguje.' },
        { value: 'token', label: 'Servisní token', helperText: 'Pro stroje a integrace, token se posílá v hlavičce požadavku.' },
        { value: 'none', label: 'Bez ochrany', helperText: 'Veřejně dostupné komukoli s adresou.', disabled: true },
      ]}
    />
  );
};

const StandaloneDemo: React.FC = () => {
  const [value, setValue] = useState('a');
  return (
    <div style={{ display: 'flex', gap: 16 }}>
      <Radio name="plan" value="a" label="Free" checked={value === 'a'} onChange={setValue} />
      <Radio name="plan" value="b" label="Pro" checked={value === 'b'} onChange={setValue} />
      <Radio name="plan" value="c" label="Enterprise" checked={value === 'c'} onChange={setValue} />
    </div>
  );
};

export const RadioPage: React.FC = () => (
  <PageLayout>
    <H1>Radio</H1>
    <Paragraph large>Přepínací tlačítko ve skupině pro výběr jedné z možností.</Paragraph>

    <Playground controls={controls} render={(props) => <RadioDemo {...props as any} />} />

    <H2>Vysvětlivka u volby</H2>
    <VariantShowcase label="helperText u jednotlivých voleb, šipky nahoru/dolů přepínají v rámci skupiny">
      <HelperTextDemo />
    </VariantShowcase>

    <H2>Samostatné Radio</H2>
    <VariantShowcase label="Stejný name spojuje přepínače do skupiny (šipky, FormData)">
      <StandaloneDemo />
    </VariantShowcase>

    <H2>Props (RadioGroup)</H2>
    <PropsTable props={propDefs} />

    <H2>Props (Radio)</H2>
    <PropsTable props={radioPropDefs} />
  </PageLayout>
);
