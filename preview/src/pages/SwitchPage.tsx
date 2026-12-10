import React, { useState } from 'react';
import { Switch } from '../../../src';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable, VariantShowcase } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

const controls: PlaygroundControl[] = [
  { type: 'select', prop: 'size', label: 'Velikost', options: ['sm', 'md', 'lg'], defaultValue: 'md' },
  { type: 'text', prop: 'label', label: 'Label', defaultValue: 'Noční režim' },
  { type: 'boolean', prop: 'disabled', label: 'Disabled', defaultValue: false },
];

const propDefs: PropDef[] = [
  { name: 'checked', type: 'boolean', defaultValue: 'false', description: 'Stav přepínače.' },
  { name: 'onChange', type: '(checked: boolean) => void', description: 'Callback při změně.' },
  { name: 'label', type: 'string', description: 'Textový popisek.' },
  { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Zakáže interakci.' },
  { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: 'Velikostní preset.' },
  { name: 'aria-label', type: 'string', description: 'Přístupný název bez viditelného popisku (matice přepínačů).' },
  { name: 'aria-labelledby', type: 'string', description: 'ID prvku s přístupným názvem.' },
  { name: 'id', type: 'string', description: 'ID inputu, na které odkazuje label.' },
  { name: '...rest', type: 'InputHTMLAttributes<HTMLInputElement>', description: 'Nativní atributy inputu (name, value, data-*) procházejí na input.' },
];

const SwitchDemo: React.FC<{ size: string; label: string; disabled: boolean }> = (props) => {
  const [checked, setChecked] = useState(false);
  return <Switch checked={checked} onChange={setChecked} size={props.size as any} label={props.label} disabled={props.disabled} />;
};

const MatrixDemo: React.FC = () => {
  const types = ['Nové úkoly', 'Komentáře'];
  const channels = ['E-mail', 'Push'];
  const [state, setState] = useState<Record<string, boolean>>({ 'Nové úkoly|E-mail': true, 'Komentáře|Push': true });
  return (
    <table style={{ borderCollapse: 'collapse', fontSize: 13 }}>
      <thead>
        <tr>
          <th style={{ textAlign: 'left', padding: '4px 12px 4px 0', opacity: 0.6, fontWeight: 500 }}>Typ</th>
          {channels.map((c) => <th key={c} style={{ padding: '4px 12px', opacity: 0.6, fontWeight: 500 }}>{c}</th>)}
        </tr>
      </thead>
      <tbody>
        {types.map((t) => (
          <tr key={t}>
            <td style={{ padding: '6px 12px 6px 0' }}>{t}</td>
            {channels.map((c) => {
              const key = `${t}|${c}`;
              return (
                <td key={c} style={{ padding: '6px 12px', textAlign: 'center' }}>
                  <Switch size="sm" aria-label={`${t}: ${c}`} name={key} checked={!!state[key]} onChange={(v) => setState((s) => ({ ...s, [key]: v }))} />
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export const SwitchPage: React.FC = () => (
  <PageLayout>
    <H1>Switch</H1>
    <Paragraph large>Přepínač zapnuto/vypnuto s plynulou animací posunu.</Paragraph>

    <Playground controls={controls} render={(props) => <SwitchDemo {...props as any} />} />

    <H2>Varianty</H2>
    <VariantShowcase label="Velikosti">
      <Switch size="sm" label="Small" checked />
      <Switch size="md" label="Medium" checked />
      <Switch size="lg" label="Large" checked />
    </VariantShowcase>

    <H2>Bez viditelného popisku</H2>
    <Paragraph>V matici přepínačů dodá přístupný název <code>aria-label</code>; nativní atributy jako <code>name</code> jdou přímo na input.</Paragraph>
    <VariantShowcase label="aria-label + name">
      <MatrixDemo />
    </VariantShowcase>

    <H2>Props</H2>
    <PropsTable props={propDefs} />
  </PageLayout>
);
