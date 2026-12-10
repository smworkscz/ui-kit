import React, { useState } from 'react';
import { Textarea } from '../../../src';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable, VariantShowcase } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

const controls: PlaygroundControl[] = [
  { type: 'select', prop: 'size', label: 'Velikost', options: ['xs', 'sm', 'md', 'lg'], defaultValue: 'md' },
  { type: 'select', prop: 'resize', label: 'Resize', options: ['none', 'vertical', 'both'], defaultValue: 'vertical' },
  { type: 'select', prop: 'variant', label: 'Varianta', options: ['default', 'inline'], defaultValue: 'default' },
  { type: 'text', prop: 'label', label: 'Label', defaultValue: 'Popis' },
  { type: 'boolean', prop: 'autoHeight', label: 'Auto height', defaultValue: false },
  { type: 'boolean', prop: 'disabled', label: 'Disabled', defaultValue: false },
  { type: 'boolean', prop: 'error', label: 'Chyba', defaultValue: false },
];

const propDefs: PropDef[] = [
  { name: 'label', type: 'string', description: 'Popisek nad polem.' },
  { name: 'error', type: 'boolean | string', description: 'Chybový stav (červený okraj). Řetězec se zobrazí jako chybová zpráva pod polem.' },
  { name: 'helperText', type: 'string', description: 'Pomocný text pod polem.' },
  { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", defaultValue: "'md'", description: 'Velikostní preset. Písmo 12 / 13 / 14 / 16 px, minimální výška xs 28 / sm 32 / md 36 / lg 40 px (platí pro rows={1}, víceřádkové pole roste podle rows).' },
  { name: 'inputStyle', type: 'CSSProperties', description: 'Inline styly pro nativní <textarea> element.' },
  { name: 'style', type: 'CSSProperties', description: 'Inline styly pro obalový element.' },
  { name: 'className', type: 'string', description: 'CSS třída obalového elementu.' },
  { name: 'ref', type: 'Ref<HTMLTextAreaElement>', description: 'Ref na nativní <textarea> element.' },
  { name: '...rest', type: 'TextareaHTMLAttributes<HTMLTextAreaElement>', description: 'Ostatní nativní atributy (aria-*, data-*, value, onChange, placeholder, ...) se předají nativnímu <textarea>.' },
  { name: 'rows', type: 'number', defaultValue: '4', description: 'Počet viditelných řádků.' },
  { name: 'maxLength', type: 'number', description: 'Maximální počet znaků s počítadlem.' },
  { name: 'resize', type: "'none' | 'vertical' | 'both'", defaultValue: "'vertical'", description: 'Režim změny velikosti.' },
  { name: 'autoHeight', type: 'boolean', defaultValue: 'false', description: 'Automatická výška — pole se přizpůsobí obsahu.' },
  { name: 'minRows', type: 'number', defaultValue: '1', description: 'Minimální počet řádků (s autoHeight).' },
  { name: 'maxRows', type: 'number', description: 'Maximální počet řádků (s autoHeight). Po dosažení se scrolluje.' },
  { name: 'variant', type: "'default' | 'inline'", defaultValue: "'default'", description: 'inline = bez pozadí a rámečku v klidu, rámeček až na hover / focus (editace v buňce). Fokus inline varianty používá primary barvu a focus ring. Doporučeno s autoHeight.' },
  { name: 'onCommit', type: '(value: string) => void', description: 'Voláno na blur a Ctrl/Cmd+Enter, jen pokud se hodnota od získání fokusu změnila.' },
  { name: 'loading', type: 'boolean', defaultValue: 'false', description: 'Pole pouze pro čtení se sníženou opacitou.' },
  { name: 'required', type: 'boolean', description: 'Hvězdička u popisku.' },
  { name: 'fullWidth', type: 'boolean', defaultValue: 'false', description: 'Plná šířka.' },
  { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Zakáže vstup.' },
];

const TextareaDemo: React.FC<{ size: string; resize: string; variant: string; label: string; autoHeight: boolean; disabled: boolean; error: boolean }> = (props) => {
  const [value, setValue] = useState('');
  return (
    <div style={{ width: 320 }}>
      <Textarea
        size={props.size as any}
        variant={props.variant as any}
        label={props.label}
        resize={props.resize as any}
        autoHeight={props.autoHeight}
        minRows={props.autoHeight ? 2 : undefined}
        maxRows={props.autoHeight ? 8 : undefined}
        disabled={props.disabled}
        error={props.error ? 'Pole je povinné' : false}
        placeholder="Napište popis..."
        maxLength={200}
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
    </div>
  );
};

const InlineDemo: React.FC = () => {
  const [note, setNote] = useState('Poznámka k týdnu: dokončit boulder B3, rozplánovat B4.');
  const [saved, setSaved] = useState<string | null>(null);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: 360 }}>
      <Textarea variant="inline" autoHeight fullWidth value={note} onChange={(e) => setNote(e.target.value)} onCommit={setSaved} aria-label="Poznámka" />
      <span style={{ fontSize: 12, opacity: 0.6 }}>onCommit: {saved ?? 'zatím nic (blur nebo Ctrl+Enter po změně)'}</span>
    </div>
  );
};

export const TextareaPage: React.FC = () => (
  <PageLayout>
    <H1>Textarea</H1>
    <Paragraph large>Víceřádkový textový vstup s počítadlem znaků a nastavitelnou velikostí.</Paragraph>

    <Playground controls={controls} render={(props) => <TextareaDemo {...props as any} />} />

    <H2>Inline varianta (editace v buňce)</H2>
    <VariantShowcase label="variant=&quot;inline&quot; + autoHeight + onCommit">
      <InlineDemo />
    </VariantShowcase>

    <H2>Props</H2>
    <PropsTable props={propDefs} />
  </PageLayout>
);
