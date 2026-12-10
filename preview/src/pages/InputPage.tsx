import React, { useState } from 'react';
import { Input } from '../../../src';
import { MagnifyingGlass, EnvelopeSimple, Lock } from '@phosphor-icons/react';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable, VariantShowcase } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

const controls: PlaygroundControl[] = [
  { type: 'select', prop: 'size', label: 'Velikost', options: ['xs', 'sm', 'md', 'lg'], defaultValue: 'md' },
  { type: 'select', prop: 'variant', label: 'Varianta', options: ['default', 'inline'], defaultValue: 'default' },
  { type: 'text', prop: 'label', label: 'Label', defaultValue: 'E-mail' },
  { type: 'text', prop: 'placeholder', label: 'Placeholder', defaultValue: 'vas@email.cz' },
  { type: 'boolean', prop: 'error', label: 'Chyba', defaultValue: false },
  { type: 'boolean', prop: 'loading', label: 'Loading', defaultValue: false },
  { type: 'boolean', prop: 'clearable', label: 'Clearable', defaultValue: false },
  { type: 'boolean', prop: 'disabled', label: 'Disabled', defaultValue: false },
  { type: 'boolean', prop: 'icon', label: 'S ikonou', defaultValue: false },
];

const propDefs: PropDef[] = [
  { name: 'label', type: 'string', description: 'Popisek nad vstupním polem.' },
  { name: 'icon', type: 'ReactNode', description: 'Ikona uvnitř pole.' },
  { name: 'iconPosition', type: "'left' | 'right'", defaultValue: "'left'", description: 'Pozice ikony.' },
  { name: 'error', type: 'boolean | string', defaultValue: 'false', description: 'Chybový stav. String zobrazí chybovou zprávu.' },
  { name: 'helperText', type: 'string', description: 'Pomocný text pod polem.' },
  { name: 'loading', type: 'boolean', defaultValue: 'false', description: 'Zobrazí spinner a pole je read-only.' },
  { name: 'clearable', type: 'boolean', defaultValue: 'false', description: 'Zobrazí tlačítko pro vymazání obsahu.' },
  { name: 'passwordToggle', type: 'boolean', description: 'Zobrazí přepínač viditelnosti hesla. Auto pro type="password".' },
  { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", defaultValue: "'md'", description: 'Velikostní preset. Pevná výška (border-box): xs 28 / sm 32 / md 36 / lg 40 px, písmo 12 / 13 / 14 / 16 px. Varianta inline má výšku podle obsahu.' },
  { name: 'variant', type: "'default' | 'inline'", defaultValue: "'default'", description: 'inline = bez pozadí a rámečku v klidu, rámeček až na hover / focus (editace v buňce).' },
  { name: 'onCommit', type: '(value: string) => void', description: 'Voláno na blur a Enter, jen pokud se hodnota od získání fokusu změnila (click-to-edit).' },
  { name: 'fullWidth', type: 'boolean', defaultValue: 'false', description: 'Roztáhne na celou šířku.' },
  { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Zakáže vstup.' },
  { name: 'inputStyle', type: 'CSSProperties', description: 'Inline styly pro nativní <input> element.' },
  { name: 'style', type: 'CSSProperties', description: 'Inline styly pro obalový <div>.' },
  { name: 'className', type: 'string', description: 'CSS třída obalového <div>.' },
  { name: '...rest', type: 'InputHTMLAttributes', description: 'Ostatní nativní atributy (aria-*, data-*, value, onChange, placeholder, type, ...) se předají nativnímu <input>.' },
];

const InputDemo: React.FC<{ size: string; variant: string; label: string; placeholder: string; error: boolean; loading: boolean; clearable: boolean; disabled: boolean; icon: boolean }> = (props) => {
  const [value, setValue] = useState('');
  return (
    <div style={{ width: 280 }}>
      <Input
        size={props.size as any}
        variant={props.variant as any}
        label={props.label}
        placeholder={props.placeholder}
        error={props.error ? 'Toto pole je povinné' : false}
        loading={props.loading}
        clearable={props.clearable}
        disabled={props.disabled}
        icon={props.icon ? <EnvelopeSimple size={16} /> : undefined}
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
    </div>
  );
};

const InlineCommitDemo: React.FC = () => {
  const [name, setName] = useState('Klínovka - BPM projekt');
  const [saved, setSaved] = useState<string | null>(null);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: 320 }}>
      <Input
        variant="inline"
        fullWidth
        value={name}
        onChange={(e) => setName(e.target.value)}
        onCommit={(v) => setSaved(v)}
        aria-label="Název projektu"
      />
      <span style={{ fontSize: 12, opacity: 0.6 }}>onCommit: {saved ?? 'zatím nic (blur nebo Enter po změně)'}</span>
    </div>
  );
};

export const InputPage: React.FC = () => (
  <PageLayout>
    <H1>Input</H1>
    <Paragraph large>Textový vstup s podporou ikon, loading stavu, validace a mazání obsahu. Automatický toggle viditelnosti pro hesla.</Paragraph>

    <Playground controls={controls} render={(props) => <InputDemo {...props as any} />} />

    <H2>Varianty</H2>
    <VariantShowcase label="Velikosti">
      <Input size="xs" placeholder="XSmall (28)" />
      <Input size="sm" placeholder="Small (32)" />
      <Input size="md" placeholder="Medium (36)" />
      <Input size="lg" placeholder="Large (40)" />
    </VariantShowcase>
    <VariantShowcase label="S ikonou">
      <Input icon={<MagnifyingGlass size={16} />} placeholder="Hledat..." />
      <Input icon={<Lock size={16} />} type="password" placeholder="Heslo" />
    </VariantShowcase>
    <VariantShowcase label="Stavy">
      <Input placeholder="Výchozí" />
      <Input error="Chyba" placeholder="S chybou" />
      <Input loading placeholder="Načítání" />
      <Input disabled placeholder="Zakázáno" />
    </VariantShowcase>
    <VariantShowcase label="Heslo - přepínač viditelnosti je tlačítko dostupné tabulátorem">
      <Input type="password" label="Heslo" placeholder="Zadejte heslo" />
      <Input type="password" label="Bez přepínače" passwordToggle={false} placeholder="Zadejte heslo" />
    </VariantShowcase>

    <H2>Inline varianta (click-to-edit)</H2>
    <Paragraph>
      V klidu vypadá jako text, rámeček se objeví na hover a focus. <code>onCommit</code> se volá až po dopsání (blur nebo Enter), ne na každý stisk.
      Placeholder má v obou motivech barvu z tokenu.
    </Paragraph>
    <VariantShowcase label="variant=&quot;inline&quot; + onCommit">
      <InlineCommitDemo />
    </VariantShowcase>

    <H2>Props</H2>
    <PropsTable props={propDefs} />
  </PageLayout>
);
