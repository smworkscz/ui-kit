import React from 'react';
import { Timeline, Badge, Button } from '../../../src';
import { CheckCircle, Package, Truck, MapPin } from '@phosphor-icons/react';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable, VariantShowcase } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

const controls: PlaygroundControl[] = [
  { type: 'select', prop: 'orientation', label: 'Orientace', options: ['vertical', 'horizontal'], defaultValue: 'vertical' },
  { type: 'select', prop: 'dotVariant', label: 'Tečka', options: ['tinted', 'filled', 'outline'], defaultValue: 'tinted' },
];

const propDefs: PropDef[] = [
  { name: 'items', type: 'TimelineItem[]', description: 'Položky časové osy.', required: true },
  { name: 'orientation', type: "'vertical' | 'horizontal'", defaultValue: "'vertical'", description: 'Orientace časové osy.' },
  { name: 'dotVariant', type: "'filled' | 'tinted' | 'outline'", defaultValue: "'tinted'", description: 'Vzhled tečky (položky bez icon): tinted = okraj + tónovaná výplň, filled = plná výplň, outline = jen okraj.' },
  { name: 'style', type: 'CSSProperties', description: 'Inline styly.' },
  { name: 'className', type: 'string', description: 'CSS třída.' },
];

const itemPropDefs: PropDef[] = [
  { name: 'title', type: 'ReactNode', description: 'Nadpis události (text nebo ReactNode, např. s Badge).', required: true },
  { name: 'description', type: 'ReactNode', description: 'Volitelný popis události.' },
  { name: 'date', type: 'string', description: 'Volitelný datum / časový údaj.' },
  { name: 'icon', type: 'ReactNode', description: 'Vlastní ikona místo výchozí tečky.' },
  { name: 'color', type: 'string', defaultValue: "'#FC4F00'", description: 'Barva tečky nebo pozadí ikony.' },
  { name: 'meta', type: 'ReactNode', description: 'Obsah vpravo od nadpisu (štítek, badge, počet). Vertikální osa.' },
  { name: 'content', type: 'ReactNode', description: 'Libovolný obsah pod popisem (tlačítka, seznam). Vertikální osa. Typografie jako tělo textu (14px, primární barva).' },
  { name: 'variant', type: "'dot' | 'section'", defaultValue: "'dot'", description: 'section = nadpis skupiny bez tečky, uvozuje blok položek.' },
];

const processItems = [
  { variant: 'section' as const, title: 'Fáze 1 - Příprava', meta: <Badge label="3 kroky" size="sm" variant="neutral" /> },
  { title: <>Analýza zadání <Badge label="Vždy" size="sm" variant="success" uppercase={false} /></>, description: 'Sběr požadavků a odhad rozsahu.', date: '1. den', color: '#00A205' },
  { title: 'Návrh řešení', description: 'Wireframy a technický návrh.', meta: <Badge label="Volitelné" size="sm" variant="neutral" uppercase={false} />, content: <Button size="sm" variant="outline">Otevřít šablonu</Button> },
  { title: 'Schválení', date: '3. den' },
  { variant: 'section' as const, title: 'Fáze 2 - Realizace', meta: <Badge label="5 kroků" size="sm" variant="neutral" /> },
  { title: 'Implementace', description: <>Vývoj podle návrhu, průběžné <strong>code review</strong>.</>, color: '#2196F3' },
  { title: 'Testování a nasazení', content: <ul style={{ margin: 0, paddingLeft: 18 }}><li>Smoke testy</li><li>Nasazení do produkce</li></ul> },
];

const demoItems = [
  { title: 'Objednávka vytvořena', date: '10:00', description: 'Objednávka byla úspěšně přijata do systému.' },
  { title: 'Platba potvrzena', date: '10:05', description: 'Platba kartou byla autorizována.', color: '#00A205' },
  { title: 'Připraveno k odeslání', date: '14:30' },
  { title: 'Odesláno', date: '16:00', description: 'Zásilka předána přepravci.' },
  { title: 'Doručeno', date: '18:45', color: '#2196F3' },
];

const iconItems = [
  { title: 'Objednávka potvrzena', date: '10:00', icon: <CheckCircle size={16} weight="fill" />, color: '#00A205' },
  { title: 'Zabaleno', date: '12:30', icon: <Package size={16} weight="fill" />, description: 'Zásilka byla zabalena a označena.' },
  { title: 'Na cestě', date: '14:00', icon: <Truck size={16} weight="fill" />, color: '#2196F3' },
  { title: 'Doručeno', date: '18:00', icon: <MapPin size={16} weight="fill" />, color: '#9C27B0', description: 'Zásilka byla úspěšně doručena.' },
];

export const TimelinePage: React.FC = () => (
  <PageLayout>
    <H1>Timeline</H1>
    <Paragraph large>
      Časová osa s tečkami nebo ikonami a obsahem. Podporuje vertikální i horizontální orientaci.
      Každá položka zobrazuje nadpis, volitelný popis a datum. Ikona nebo
      barevná tečka je propojená čárou.
    </Paragraph>

    <Playground
      controls={controls}
      render={(props) => (
        <Timeline
          items={demoItems}
          orientation={props.orientation}
          dotVariant={props.dotVariant}
          style={{ maxWidth: props.orientation === 'horizontal' ? 700 : 480 }}
        />
      )}
    />

    <H2>Varianty</H2>
    <VariantShowcase label="Vertikální časová osa">
      <Timeline
        items={demoItems}
        style={{ maxWidth: 480 }}
      />
    </VariantShowcase>

    <VariantShowcase label="Horizontální časová osa">
      <Timeline
        items={demoItems}
        orientation="horizontal"
        style={{ maxWidth: 700 }}
      />
    </VariantShowcase>

    <VariantShowcase label="S vlastními ikonami (vertikální)">
      <Timeline
        items={iconItems}
        style={{ maxWidth: 480 }}
      />
    </VariantShowcase>

    <VariantShowcase label="S vlastními ikonami (horizontální)">
      <Timeline
        items={iconItems}
        orientation="horizontal"
        style={{ maxWidth: 700 }}
      />
    </VariantShowcase>

    <H2>Vzhled tečky</H2>
    <VariantShowcase label="dotVariant: tinted (výchozí), filled, outline">
      <div style={{ display: 'flex', gap: 48, flexWrap: 'wrap' }}>
        {(['tinted', 'filled', 'outline'] as const).map((v) => (
          <Timeline key={v} dotVariant={v} items={demoItems.slice(0, 3)} style={{ width: 200 }} />
        ))}
      </div>
    </VariantShowcase>

    <H2>Procesní osa</H2>
    <VariantShowcase label="Sekce bez tečky, ReactNode nadpis s Badge, meta vpravo a content pod popisem">
      <Timeline items={processItems} style={{ maxWidth: 520 }} />
    </VariantShowcase>

    <H2>Props (Timeline)</H2>
    <PropsTable props={propDefs} />

    <H2>Props (TimelineItem)</H2>
    <PropsTable props={itemPropDefs} />
  </PageLayout>
);
