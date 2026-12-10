import React from 'react';
import { Button, useToast } from '../../../src';
import { PageLayout, H1, H2, Paragraph, PropsTable, VariantShowcase } from './shared';
import type { PropDef } from './shared';

const propDefs: PropDef[] = [
  { name: 'variant', type: "'info' | 'success' | 'warning' | 'error'", defaultValue: "'info'", description: 'Typ notifikace. warning = stav mezi úspěchem a chybou (uloženo, ale nenasazeno).' },
  { name: 'title', type: 'string', required: true, description: 'Nadpis notifikace.' },
  { name: 'content', type: 'ReactNode', description: 'Volitelný popis pod nadpisem (text nebo ReactNode).' },
  { name: 'icon', type: 'ReactNode', description: 'Vlastní ikona.' },
  { name: 'duration', type: 'number', defaultValue: '4000', description: 'Auto-zavření v ms (0 = trvale).' },
];

const providerPropDefs: PropDef[] = [
  { name: 'children', type: 'ReactNode', required: true, description: 'Aplikace, nad kterou se notifikace zobrazují.' },
  { name: 'position', type: "'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'", defaultValue: "'bottom-right'", description: 'Pozice notifikací.' },
  { name: 'toastWidth', type: 'number', defaultValue: '340', description: 'Šířka notifikace v px.' },
  { name: 'maxToasts', type: 'number', defaultValue: '5', description: 'Maximální počet viditelných.' },
  { name: 'duration', type: 'number', defaultValue: '4000', description: 'Globální výchozí doba trvání v ms. Přepíše se per-toast hodnotou.' },
  { name: 'gap', type: 'number', defaultValue: '8', description: 'Vertikální mezera mezi rozbalenými toasty v px.' },
  { name: 'offset', type: 'number', defaultValue: '16', description: 'Vzdálenost od okraje obrazovky v px.' },
];

const ToastDemo: React.FC = () => {
  const { toast } = useToast();
  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      <Button size="sm" onClick={() => toast({ variant: 'info', title: 'Informace', content: 'Toto je informační zpráva.' })}>Info</Button>
      <Button size="sm" onClick={() => toast({ variant: 'success', title: 'Úspěch', content: 'Operace dokončena.' })}>Success</Button>
      <Button size="sm" onClick={() => toast({ variant: 'warning', title: 'Uloženo, ale nenasazeno', content: 'Router je nedosažitelný, změna se nasadí později.' })}>Warning</Button>
      <Button size="sm" onClick={() => toast({ variant: 'error', title: 'Chyba', content: 'Nastala neočekávaná chyba.' })}>Error</Button>
      <Button size="sm" variant="outline" onClick={() => toast({ variant: 'success', title: 'Jen nadpis bez popisku' })}>Bez popisku</Button>
    </div>
  );
};

export const ToastPage: React.FC = () => (
  <PageLayout>
    <H1>Toast</H1>
    <Paragraph large>Notifikační zprávy s auto-dismiss a stack animací. Vyžaduje ToasterProvider. Toasty leží ve vlastní vrstvě (--sm-ui-z-toast) nad všemi overlayi kitu.</Paragraph>

    <H2>Ukázka</H2>
    <ToastDemo />

    <H2>ToastOptions Props</H2>
    <PropsTable props={propDefs} />
    <H2>ToasterProvider Props</H2>
    <PropsTable props={providerPropDefs} />
  </PageLayout>
);
