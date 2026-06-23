import React from 'react';
import { BarChart } from '../../../src';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable, VariantShowcase } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

const categories = ['Q1', 'Q2', 'Q3', 'Q4'];
const twoSeries = [
  { name: 'Web', data: [120, 200, 150, 280] },
  { name: 'App', data: [80, 120, 190, 160] },
];

const controls: PlaygroundControl[] = [
  { type: 'select', prop: 'orientation', label: 'Orientace', options: ['vertical', 'horizontal'], defaultValue: 'vertical' },
  { type: 'boolean', prop: 'stacked', label: 'Stacked', defaultValue: false },
  { type: 'boolean', prop: 'showGrid', label: 'Mřížka', defaultValue: true },
  { type: 'boolean', prop: 'animate', label: 'Animace', defaultValue: true },
];

const propDefs: PropDef[] = [
  { name: 'series', type: 'ChartSeries[]', required: true, description: 'Pole sérií: { name, data: number[], color? } zarovnané s categories.' },
  { name: 'categories', type: 'string[]', required: true, description: 'Popisky kategorií.' },
  { name: 'height', type: 'number', defaultValue: '260', description: 'Výška grafu v px.' },
  { name: 'width', type: 'number', description: 'Explicitní šířka. Bez ní responzivní.' },
  { name: 'orientation', type: "'vertical' | 'horizontal'", defaultValue: "'vertical'", description: 'Směr sloupců.' },
  { name: 'stacked', type: 'boolean', defaultValue: 'false', description: 'Skládané místo seskupených sérií.' },
  { name: 'showGrid', type: 'boolean', defaultValue: 'true', description: 'Mřížka na hodnotové ose.' },
  { name: 'showCategoryAxis / showValueAxis', type: 'boolean', defaultValue: 'true', description: 'Popisky os.' },
  { name: 'showTooltip', type: 'boolean', defaultValue: 'true', description: 'Tooltip na hover.' },
  { name: 'showValues', type: 'boolean', defaultValue: 'false', description: 'Hodnota nad sloupcem (jen 1 série, ne stacked).' },
  { name: 'legend', type: "'top' | 'bottom' | 'none'", description: "Pozice legendy. Default 'top' při >1 sérii." },
  { name: 'valueDomain', type: '[number, number]', description: 'Pevný rozsah hodnotové osy.' },
  { name: 'barRadius', type: 'number', defaultValue: '4', description: 'Zaoblení rohů sloupců.' },
  { name: 'maxBarSize', type: 'number', description: 'Max tloušťka sloupce (skupiny) v px.' },
  { name: 'animate', type: 'boolean', defaultValue: 'true', description: 'Grow-in animace.' },
  { name: 'valueFormat', type: '(value: number) => string', description: 'Formátování čísel.' },
  { name: 'onBarClick', type: '(info) => void', description: 'Callback při kliknutí na kategorii.' },
];

const Demo: React.FC<Record<string, any>> = (p) => (
  <div style={{ width: 540, maxWidth: '100%' }}>
    <BarChart
      categories={categories}
      series={twoSeries}
      orientation={p.orientation}
      stacked={p.stacked}
      showGrid={p.showGrid}
      animate={p.animate}
    />
  </div>
);

export const BarChartPage: React.FC = () => (
  <PageLayout>
    <H1>BarChart</H1>
    <Paragraph large>
      Sloupcový graf v čistém SVG. Vertikální i horizontální orientace, seskupené i skládané série,
      hover tooltip, legenda a grow-in animace. Responzivní na šířku kontejneru.
    </Paragraph>

    <Playground controls={controls} render={(props) => <Demo {...props} />} />

    <H2>Jedna série s hodnotami</H2>
    <VariantShowcase label="showValues">
      <div style={{ width: 460, maxWidth: '100%' }}>
        <BarChart categories={categories} series={[{ name: 'Tržby', data: [120, 200, 150, 280] }]} showValues />
      </div>
    </VariantShowcase>

    <H2>Horizontální</H2>
    <VariantShowcase label="orientation='horizontal'">
      <div style={{ width: 460, maxWidth: '100%' }}>
        <BarChart orientation="horizontal" categories={['Praha', 'Brno', 'Ostrava', 'Plzeň']} series={[{ name: 'Počet', data: [320, 210, 150, 90] }]} />
      </div>
    </VariantShowcase>

    <H2>Stacked</H2>
    <VariantShowcase label="stacked s legendou">
      <div style={{ width: 540, maxWidth: '100%' }}>
        <BarChart stacked categories={categories} series={twoSeries} />
      </div>
    </VariantShowcase>

    <H2>Props</H2>
    <PropsTable props={propDefs} />
  </PageLayout>
);
