import React from 'react';
import { AccessDenied, Button } from '../../../src';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable, VariantShowcase } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

const controls: PlaygroundControl[] = [
  { type: 'select', prop: 'variant', label: 'Varianta', options: ['info', 'success', 'warning', 'error'], defaultValue: 'warning' },
  { type: 'boolean', prop: 'action', label: 'Akce', defaultValue: false },
  { type: 'text', prop: 'title', label: 'Nadpis', defaultValue: 'Sem nemáte přístup' },
];

const propDefs: PropDef[] = [
  { name: 'title', type: 'string', defaultValue: "'Sem nemáte přístup'", description: 'Nadpis rámečku.' },
  { name: 'description', type: 'ReactNode', defaultValue: "'Pro zobrazení tohoto obsahu nemáte dostatečná oprávnění.'", description: 'Popis pod nadpisem.' },
  { name: 'action', type: 'ReactNode', description: 'Akce pod popisem, typicky Button (např. Požádat o přístup).' },
  { name: 'icon', type: 'ReactNode', description: 'Vlastní ikona. Bez ní se použije výchozí ikona varianty.' },
  { name: 'variant', type: "'info' | 'success' | 'warning' | 'error'", defaultValue: "'warning'", description: 'Varianta Alertu.' },
  { name: 'style', type: 'CSSProperties', description: 'Další inline styly pro kořenový element.' },
  { name: 'className', type: 'string', description: 'Dodatečná CSS třída.' },
];

export const AccessDeniedPage: React.FC = () => (
  <PageLayout>
    <H1>AccessDenied</H1>
    <Paragraph large>
      Rámeček "Sem nemáte přístup" postavený nad Alertem. České výchozí texty, volitelná akce pod popisem.
    </Paragraph>

    <Playground
      controls={controls}
      render={(props) => (
        <div style={{ maxWidth: 520 }}>
          <AccessDenied
            variant={props.variant}
            title={props.title}
            action={props.action ? <Button size="sm" variant="outline">Požádat o přístup</Button> : undefined}
          />
        </div>
      )}
    />

    <H2>Varianty</H2>
    <VariantShowcase label="Výchozí">
      <div style={{ maxWidth: 520, width: '100%' }}><AccessDenied /></div>
    </VariantShowcase>
    <VariantShowcase label="Vlastní popis a akce">
      <div style={{ maxWidth: 520, width: '100%' }}>
        <AccessDenied
          description="Přehled je dostupný jen administrátorům."
          action={<Button size="sm" variant="outline">Požádat o přístup</Button>}
        />
      </div>
    </VariantShowcase>
    <VariantShowcase label="variant='error'">
      <div style={{ maxWidth: 520, width: '100%' }}><AccessDenied variant="error" /></div>
    </VariantShowcase>

    <H2>Props</H2>
    <PropsTable props={propDefs} />
  </PageLayout>
);
