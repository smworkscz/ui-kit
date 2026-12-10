import React, { useState } from 'react';
import { IconButton } from '../../../src';
import { Trash, PencilSimple, DotsThree, Heart, TextB, TextItalic, TextUnderline } from '@phosphor-icons/react';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable, VariantShowcase, InfoBox, CodeBlock } from './shared';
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
  { name: 'variant', type: "'default' | 'ghost' | 'outline' | 'danger'", defaultValue: "'default'", description: 'Vizuální styl tlačítka. Mapuje se na Button: default na secondary, ghost na ghost, outline na outline, danger na danger-ghost.' },
  { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", defaultValue: "'md'", description: 'Velikostní preset, výška 28 / 32 / 36 / 40 px (stejná škála jako Button).' },
  { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Zakáže interakci s tlačítkem.' },
  { name: 'loading', type: 'boolean', defaultValue: 'false', description: 'Zobrazí spinner a zakáže interakci.' },
  { name: 'active', type: 'boolean', defaultValue: 'false', description: 'Sepnutý stav (toggle v toolbaru). Zvýrazní pozadí a nastaví aria-pressed.' },
  { name: 'tooltip', type: 'ReactNode', description: 'Obsah tooltipu při hoveru.' },
  { name: 'type', type: "'button' | 'submit' | 'reset'", defaultValue: "'button'", description: 'Typ nativního tlačítka.' },
  { name: 'onClick', type: '(e: MouseEvent<HTMLButtonElement>) => void', description: 'Handler kliknutí.' },
  { name: 'className', type: 'string', description: 'Dodatečná CSS třída.' },
  { name: 'style', type: 'CSSProperties', description: 'Dodatečné inline styly.' },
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
    <InfoBox>
      <strong>Deprecated.</strong> IconButton je ve verzi 1.8 tenký obal nad <code>Button</code>
      a bude odstraněn ve verzi 2.0. V dev režimu vypíše jednorázové <code>console.warn</code>.
      Používejte <code>{'<Button variant="ghost" icon={...} aria-label="..." />'}</code>.
    </InfoBox>
    <Paragraph large>
      Tlačítko pouze s ikonou. Vyžaduje přístupný label pro screen readery.
    </Paragraph>

    <H2>Migrace na Button</H2>
    <PropsTable
      props={[
        { name: 'variant="default"', type: 'variant="secondary"', description: 'Tónované pozadí.' },
        { name: 'variant="ghost"', type: 'variant="ghost"', description: 'Průhledné, pozadí až na hover.' },
        { name: 'variant="outline"', type: 'variant="outline"', description: 'Beze změny.' },
        { name: 'variant="danger"', type: 'variant="danger-ghost"', description: 'Průhledné s červenou ikonou.' },
        { name: 'label', type: 'aria-label', description: 'Povinné u Button bez children.' },
        { name: 'size="xs"', type: 'size="xs"', description: 'Nově 28 px (dříve 24 px).' },
        { name: 'active, tooltip, loading, disabled, ref', type: 'stejné', description: 'Button je podporuje přímo.' },
      ]}
    />
    <CodeBlock language="tsx">{`// před
<IconButton icon={<Trash />} label="Smazat" variant="danger" onClick={remove} />

// po
<Button variant="danger-ghost" icon={<Trash />} aria-label="Smazat" onClick={remove} />`}</CodeBlock>
    <Paragraph>Hledání v kódu: <code>grep -rn "IconButton" resources/ src/</code></Paragraph>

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
