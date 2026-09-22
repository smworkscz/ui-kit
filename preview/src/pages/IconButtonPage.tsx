import React, { useState } from 'react';
import { IconButton } from '../../../src';
import { Trash, PencilSimple, DotsThree, Heart, TextB, TextItalic, TextUnderline } from '@phosphor-icons/react';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable, VariantShowcase } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

const controls: PlaygroundControl[] = [
  { type: 'select', prop: 'variant', label: 'Varianta', options: ['default', 'ghost', 'outline', 'danger'], defaultValue: 'default' },
  { type: 'select', prop: 'size', label: 'Velikost', options: ['xs', 'sm', 'md', 'lg'], defaultValue: 'md' },
  { type: 'boolean', prop: 'loading', label: 'Loading', defaultValue: false },
  { type: 'boolean', prop: 'disabled', label: 'Disabled', defaultValue: false },
  { type: 'boolean', prop: 'active', label: 'Active', defaultValue: false },
];

const propDefs: PropDef[] = [
  { name: 'icon', type: 'ReactNode', required: true, description: 'Ikona zobrazená uvnitř tlačítka.' },
  { name: 'label', type: 'string', required: true, description: 'Přístupný popis pro screen readery (aria-label).' },
  { name: 'variant', type: "'default' | 'ghost' | 'outline' | 'danger'", defaultValue: "'default'", description: 'Vizuální styl tlačítka.' },
  { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", defaultValue: "'md'", description: 'Velikostní preset.' },
  { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Zakáže interakci s tlačítkem.' },
  { name: 'loading', type: 'boolean', defaultValue: 'false', description: 'Zobrazí spinner a zakáže interakci.' },
  { name: 'active', type: 'boolean', defaultValue: 'false', description: 'Sepnutý stav (toggle v toolbaru). Zvýrazní pozadí a nastaví aria-pressed.' },
  { name: 'tooltip', type: 'string', description: 'Text tooltipu při hoveru.' },
  { name: 'type', type: "'button' | 'submit' | 'reset'", defaultValue: "'button'", description: 'Typ nativního tlačítka.' },
  { name: 'ref', type: 'Ref<HTMLButtonElement>', description: 'Forwardovaný ref na <button> (použitelný jako trigger Tooltipu / Popoveru).' },
  { name: '...rest', type: 'ButtonHTMLAttributes', description: 'Nativní atributy (title, form, tabIndex, onKeyDown, aria-*, data-*) prochází na <button>.' },
];

const ToolbarDemo: React.FC = () => {
  const [fmt, setFmt] = useState({ bold: true, italic: false, underline: false });
  const toggle = (k: keyof typeof fmt) => setFmt((f) => ({ ...f, [k]: !f[k] }));
  return (
    <div style={{ display: 'flex', gap: 4, padding: 4, border: '1px solid rgba(128,128,128,0.25)', borderRadius: 8 }}>
      <IconButton icon={<TextB size={16} weight="bold" />} label="Tučně" size="sm" active={fmt.bold} onClick={() => toggle('bold')} data-testid="fmt-bold" />
      <IconButton icon={<TextItalic size={16} weight="bold" />} label="Kurzíva" size="sm" active={fmt.italic} onClick={() => toggle('italic')} />
      <IconButton icon={<TextUnderline size={16} weight="bold" />} label="Podtržení" size="sm" active={fmt.underline} onClick={() => toggle('underline')} />
    </div>
  );
};

export const IconButtonPage: React.FC = () => (
  <PageLayout>
    <H1>IconButton</H1>
    <Paragraph large>
      Tlačítko pouze s ikonou pro kompaktní akce v toolbarech, tabulkách a dalších místech.
      Vyžaduje přístupný label pro screen readery.
    </Paragraph>

    <Playground
      controls={controls}
      render={(props) => (
        <IconButton
          icon={<PencilSimple size={16} weight="bold" />}
          label="Upravit"
          variant={props.variant}
          size={props.size}
          loading={props.loading}
          disabled={props.disabled}
          active={props.active}
        />
      )}
    />

    <H2>Varianty</H2>
    <VariantShowcase label="Vizuální styly">
      <IconButton icon={<PencilSimple size={16} weight="bold" />} label="Upravit" variant="default" />
      <IconButton icon={<PencilSimple size={16} weight="bold" />} label="Upravit" variant="ghost" />
      <IconButton icon={<PencilSimple size={16} weight="bold" />} label="Upravit" variant="outline" />
      <IconButton icon={<Trash size={16} weight="bold" />} label="Smazat" variant="danger" />
    </VariantShowcase>

    <VariantShowcase label="Velikosti">
      <IconButton icon={<Heart size={16} weight="bold" />} label="Oblíbené" size="xs" />
      <IconButton icon={<Heart size={16} weight="bold" />} label="Oblíbené" size="sm" />
      <IconButton icon={<Heart size={16} weight="bold" />} label="Oblíbené" size="md" />
      <IconButton icon={<Heart size={16} weight="bold" />} label="Oblíbené" size="lg" />
    </VariantShowcase>

    <VariantShowcase label="Toggle v toolbaru - active + aria-pressed">
      <ToolbarDemo />
    </VariantShowcase>

    <VariantShowcase label="Příklady použití">
      <IconButton icon={<Trash size={16} weight="bold" />} label="Smazat" variant="danger" />
      <IconButton icon={<PencilSimple size={16} weight="bold" />} label="Upravit" variant="ghost" />
      <IconButton icon={<DotsThree size={16} weight="bold" />} label="Více akcí" variant="outline" />
      <IconButton icon={<Heart size={16} weight="bold" />} label="Oblíbené" />
    </VariantShowcase>

    <H2>Props</H2>
    <PropsTable props={propDefs} />
  </PageLayout>
);
