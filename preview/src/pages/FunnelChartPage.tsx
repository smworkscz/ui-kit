import React from 'react';
import { FunnelChart } from '../../../src';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable, VariantShowcase } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

const stages = [
  { label: 'Návštěvy', value: 5000 },
  { label: 'Registrace', value: 1800 },
  { label: 'Zkušební verze', value: 900 },
  { label: 'Platba', value: 310 },
];

const controls: PlaygroundControl[] = [
  { type: 'boolean', prop: 'showConversion', label: 'Konverze', defaultValue: true },
  { type: 'boolean', prop: 'showValues', label: 'Hodnoty', defaultValue: true },
  { type: 'boolean', prop: 'showTooltip', label: 'Tooltip', defaultValue: true },
  { type: 'boolean', prop: 'animate', label: 'Animace', defaultValue: true },
];

const propDefs: PropDef[] = [
  { name: 'stages', type: 'FunnelStage[]', required: true, description: 'Fáze od nejširší shora: { label, value, color? }.' },
  { name: 'stageHeight', type: 'number', defaultValue: '44', description: 'Výška jedné fáze v px.' },
  { name: 'gap', type: 'number', defaultValue: '22', description: 'Svislá mezera mezi fázemi (nese popisek konverze).' },
  { name: 'showConversion', type: 'boolean', defaultValue: 'true', description: 'Konverze v % vůči předchozí fázi.' },
  { name: 'showValues', type: 'boolean', defaultValue: 'true', description: 'Popisek a hodnota uvnitř fáze.' },
  { name: 'showTooltip', type: 'boolean', defaultValue: 'true', description: 'Tooltip na hover (hodnota, podíl z první fáze, konverze).' },
  { name: 'stageRadius', type: 'number', defaultValue: '6', description: 'Zaoblení fází.' },
  { name: 'width', type: 'number', description: 'Explicitní šířka. Bez ní responzivní.' },
  { name: 'animate', type: 'boolean', defaultValue: 'true', description: 'Grow-in animace.' },
  { name: 'valueFormat', type: '(value: number) => string', description: 'Formátování hodnot.' },
  { name: 'onStageClick', type: '(info: { label, index, value }) => void', description: 'Callback při kliknutí na fázi.' },
  { name: 'ariaLabel', type: 'string', description: 'Přístupný popisek grafu.' },
  { name: 'style', type: 'CSSProperties', description: 'Další inline styly pro obal.' },
  { name: 'className', type: 'string', description: 'Dodatečná CSS třída.' },
];

export const FunnelChartPage: React.FC = () => (
  <PageLayout>
    <H1>FunnelChart</H1>
    <Paragraph large>
      Trychtýř v čistém SVG: fáze s šířkou úměrnou hodnotě, vycentrované, s konverzí v procentech mezi
      sousedními fázemi. Responzivní na šířku kontejneru.
    </Paragraph>

    <Playground
      controls={controls}
      render={(p) => (
        <div style={{ width: 500, maxWidth: '100%' }}>
          <FunnelChart stages={stages} showConversion={p.showConversion} showValues={p.showValues} showTooltip={p.showTooltip} animate={p.animate} />
        </div>
      )}
    />

    <H2>Vlastní barvy</H2>
    <VariantShowcase label="color u fáze">
      <div style={{ width: 460, maxWidth: '100%' }}>
        <FunnelChart
          stages={[
            { label: 'Poptávky', value: 120, color: '#2D7FF9' },
            { label: 'Nabídky', value: 70, color: '#F5A623' },
            { label: 'Zakázky', value: 28, color: '#00A205' },
          ]}
        />
      </div>
    </VariantShowcase>

    <H2>Props</H2>
    <PropsTable props={propDefs} />
  </PageLayout>
);
