import React, { useState } from 'react';
import { Tabs, Tab, TabPanel } from '../../../src';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

const controls: PlaygroundControl[] = [
  { type: 'select', prop: 'variant', label: 'Varianta', options: ['underline', 'pills'], defaultValue: 'underline' },
  { type: 'select', prop: 'size', label: 'Velikost', options: ['xs', 'sm', 'md', 'lg'], defaultValue: 'md' },
  { type: 'boolean', prop: 'fullWidth', label: 'Full width', defaultValue: false },
];

const propDefs: PropDef[] = [
  { name: 'value', type: 'V extends string', required: true, description: 'Aktivní záložka.' },
  { name: 'onChange', type: '(value: V) => void', required: true, description: 'Callback při přepnutí.' },
  { name: 'children', type: 'ReactNode', required: true, description: 'Komponenty Tab a TabPanel.' },
  { name: 'variant', type: "'underline' | 'pills'", defaultValue: "'underline'", description: 'Vizuální styl záložek.' },
  { name: 'fullWidth', type: 'boolean', defaultValue: 'false', description: 'Roztáhne záložky na plnou šířku.' },
  { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", defaultValue: "'md'", description: 'Velikostní preset, pevná výška záložky 28 / 32 / 36 / 40 px.' },
  { name: 'className', type: 'string', description: 'Dodatečná CSS třída.' },
  { name: 'style', type: 'CSSProperties', description: 'Další inline styly.' },
  { name: 'ref', type: 'Ref<HTMLDivElement>', description: 'Ref na kořenový element.' },
  { name: '...rest', type: 'HTMLAttributes<HTMLDivElement>', description: 'HTML atributy (`aria-*`, `data-*`, `id`, ...) se předávají na kořenový element.' },
];

const tabPropDefs: PropDef[] = [
  { name: 'value', type: 'string', required: true, description: 'Unikátní hodnota záložky.' },
  { name: 'label', type: 'string', required: true, description: 'Text záložky.' },
  { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Zakáže záložku.' },
  { name: 'icon', type: 'ReactNode', description: 'Ikona zobrazená před textem.' },
];

const tabPanelPropDefs: PropDef[] = [
  { name: 'value', type: 'string', required: true, description: 'Hodnota odpovídající záložce, panel se zobrazí, když je aktivní.' },
  { name: 'children', type: 'ReactNode', required: true, description: 'Obsah panelu.' },
];

const TabsPlayground: React.FC<{ variant: string; size: string; fullWidth: boolean }> = (props) => {
  const [tab, setTab] = useState('tab1');
  return (
    <div style={{ width: '100%', maxWidth: 420 }}>
      <Tabs value={tab} onChange={setTab} variant={props.variant as any} size={props.size as any} fullWidth={props.fullWidth}>
        <Tab value="tab1" label="Přehled" />
        <Tab value="tab2" label="Nastavení" />
        <Tab value="tab3" label="Aktivita" />
        <TabPanel value="tab1">Obsah záložky Přehled.</TabPanel>
        <TabPanel value="tab2">Obsah záložky Nastavení.</TabPanel>
        <TabPanel value="tab3">Obsah záložky Aktivita.</TabPanel>
      </Tabs>
    </div>
  );
};

export const TabsPage: React.FC = () => (
  <PageLayout>
    <H1>Tabs</H1>
    <Paragraph large>Záložkové přepínání obsahu s variantami underline a pills.</Paragraph>

    <Playground
      controls={controls}
      render={(props) => <TabsPlayground variant={props.variant} size={props.size} fullWidth={props.fullWidth} />}
    />

    <H2>Props</H2>
    <PropsTable props={propDefs} />

    <H2>Tab</H2>
    <PropsTable props={tabPropDefs} />

    <H2>TabPanel</H2>
    <PropsTable props={tabPanelPropDefs} />
  </PageLayout>
);
