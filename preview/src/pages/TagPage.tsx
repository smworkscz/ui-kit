import React from 'react';
import { Tag, Badge } from '../../../src';
import { Check, Clock, Lock, Warning } from '@phosphor-icons/react';
import { PageLayout, H1, H2, Paragraph, PropsTable, VariantShowcase, Playground, InfoBox, CodeBlock } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

const tagPropDefs: PropDef[] = [
  { name: 'label', type: 'string', required: true, description: 'Text tagu.' },
  { name: 'onRemove', type: '() => void', description: 'Callback odebrání (zobrazí x).' },
  { name: '...rest', type: 'HTMLAttributes<HTMLDivElement>', description: 'aria-*, data-*, title a další atributy prochází na kořen.' },
  { name: 'style', type: 'CSSProperties', description: 'Inline styly kořene.' },
  { name: 'className', type: 'string', description: 'CSS třída kořene.' },
];

const badgeControls: PlaygroundControl[] = [
  { type: 'text', prop: 'label', label: 'Text', defaultValue: 'Schváleno' },
  { type: 'select', prop: 'variant', label: 'Varianta', options: ['default', 'brand', 'neutral', 'success', 'info', 'warning', 'danger'], defaultValue: 'default' },
  { type: 'select', prop: 'size', label: 'Velikost', options: ['md', 'sm'], defaultValue: 'md' },
  { type: 'boolean', prop: 'uppercase', label: 'Verzálky', defaultValue: true },
  { type: 'boolean', prop: 'icon', label: 'S ikonou', defaultValue: false },
  { type: 'boolean', prop: 'dot', label: 'S tečkou', defaultValue: false },
];

const badgePropDefs: PropDef[] = [
  { name: 'label', type: 'string', required: true, description: 'Text badge (výchozí verzálky, viz uppercase).' },
  { name: 'variant', type: "'default' | 'brand' | 'neutral' | 'success' | 'info' | 'warning' | 'danger'", defaultValue: "'default'", description: 'ZASTARALÉ: default = alias brand (oranžová), ne neutrální; pro šedou použijte neutral. brand = oranžová pro zvýraznění, ne pro stav. neutral = tlumená šedá pro tiché stavy.' },
  { name: 'size', type: "'sm' | 'md'", defaultValue: "'md'", description: 'sm = kompaktní do hustých tabulek (9px písmo).' },
  { name: 'uppercase', type: 'boolean', defaultValue: 'true', description: 'Převádět text na verzálky.' },
  { name: 'icon', type: 'ReactNode', description: 'Ikona vlevo před textem (Phosphor 10-12px).' },
  { name: 'dot', type: 'boolean', defaultValue: 'false', description: 'Barevná tečka před textem (barva textu badge).' },
  { name: 'color', type: 'string | ThemedColor', description: 'Vlastní barva pozadí; ThemedColor = { light, dark } se přepne podle motivu. Přepíše variant.' },
  { name: 'textColor', type: 'string | ThemedColor', description: 'Vlastní barva textu. Výchozí podle varianty.' },
  { name: '...rest', type: 'HTMLAttributes<HTMLDivElement>', description: 'title, data-*, aria-* a další atributy prochází na kořen.' },
];

export const TagPage: React.FC = () => (
  <PageLayout>
    <H1>Tag / Badge</H1>
    <Paragraph large>Malé štítky pro kategorizaci a stavové badge pro označení stavu.</Paragraph>

    <H2>Tag</H2>
    <VariantShowcase label="Základní">
      <Tag label="React" />
      <Tag label="TypeScript" />
      <Tag label="Design" />
    </VariantShowcase>
    <VariantShowcase label="S odebráním">
      <Tag label="React" onRemove={() => {}} />
      <Tag label="TypeScript" onRemove={() => {}} />
    </VariantShowcase>

    <H2>Badge</H2>
    <Playground
      controls={badgeControls}
      render={(props) => (
        <Badge
          label={props.label}
          variant={props.variant}
          size={props.size}
          uppercase={props.uppercase}
          dot={props.dot}
          icon={props.icon ? <Check size={10} weight="bold" /> : undefined}
        />
      )}
    />

    <InfoBox>
      Značková oranžová (<code>default</code> / <code>brand</code>) patří zvýraznění, ne stavu. Tichý stav
      („interní", „archiv", „brzy") použije <code>neutral</code>. Stav nikdy nekódujte jen barvou - přidejte
      <code> icon</code> nebo <code>dot</code>.
    </InfoBox>
    <InfoBox>
      <strong>Zastaralé:</strong> <code>variant="default"</code> je jen alias <code>brand</code> (oranžová), nikoli
      neutrální. Pro šedou použijte <code>neutral</code>. Výchozí hodnota se zatím nemění (změna až ve verzi 2.0).
    </InfoBox>

    <VariantShowcase label="Varianty">
      <Badge label="Novinka" />
      <Badge label="Brand" variant="brand" />
      <Badge label="Interní" variant="neutral" />
      <Badge label="Schváleno" variant="success" />
      <Badge label="Info" variant="info" />
      <Badge label="Čeká" variant="warning" />
      <Badge label="Zamítnuto" variant="danger" />
    </VariantShowcase>
    <VariantShowcase label="Ikona a tečka - barva, ikona i slovo">
      <Badge label="Schváleno" variant="success" icon={<Check size={10} weight="bold" />} />
      <Badge label="Čeká" variant="warning" icon={<Clock size={10} weight="bold" />} />
      <Badge label="Chyba" variant="danger" icon={<Warning size={10} weight="bold" />} />
      <Badge label="Brzy" variant="neutral" icon={<Lock size={10} weight="bold" />} />
      <Badge label="Online" variant="success" dot />
      <Badge label="Offline" variant="neutral" dot />
    </VariantShowcase>
    <VariantShowcase label="Velikosti">
      <Badge label="Medium" variant="info" />
      <Badge label="Small" variant="info" size="sm" />
      <Badge label="Small s ikonou" variant="success" size="sm" icon={<Check size={9} weight="bold" />} />
    </VariantShowcase>
    <VariantShowcase label="Bez verzálek">
      <Badge label="Vždy" variant="success" uppercase={false} />
      <Badge label="v1.7.0" variant="neutral" uppercase={false} />
    </VariantShowcase>
    <VariantShowcase label="Vlastní barva s protějškem pro tmavý režim">
      <Badge label="Typ A" color={{ light: '#DDF3E1', dark: 'rgba(30,122,42,0.4)' }} textColor={{ light: '#1a1a1a', dark: '#ffffff' }} uppercase={false} />
      <Badge label="Typ B" color={{ light: '#E3ECFF', dark: 'rgba(45,127,249,0.35)' }} textColor={{ light: '#1a1a1a', dark: '#ffffff' }} uppercase={false} />
      <Badge label="CSS var" color="var(--my-badge, #9C27B0)" />
    </VariantShowcase>
    <CodeBlock>{`<Badge label="Schváleno" variant="success" icon={<CheckIcon size={10} />} />
<Badge label="Interní" variant="neutral" dot />
<Badge label="Typ A" size="sm" uppercase={false}
  color={{ light: '#DDF3E1', dark: 'rgba(30,122,42,0.4)' }}
  textColor={{ light: '#1a1a1a', dark: '#ffffff' }} />`}</CodeBlock>

    <H2>Tag Props</H2>
    <PropsTable props={tagPropDefs} />
    <H2>Badge Props</H2>
    <PropsTable props={badgePropDefs} />
  </PageLayout>
);
