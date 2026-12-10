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
  { name: 'series', type: 'BarSeries[]', required: true, description: 'Série { name, data: number[], color? } zarovnané s categories. color je string (celá série) nebo funkce (value, index, category) => string pro barvu každého sloupce zvlášť.' },
  { name: 'categories', type: 'string[]', required: true, description: 'Popisky kategorií.' },
  { name: 'height', type: 'number', defaultValue: '260', description: 'Výška grafu v px.' },
  { name: 'width', type: 'number', description: 'Pevná šířka v px. Bez ní se graf přizpůsobí kontejneru.' },
  { name: 'orientation', type: "'vertical' | 'horizontal'", defaultValue: "'vertical'", description: 'Směr sloupců.' },
  { name: 'stacked', type: 'boolean', defaultValue: 'false', description: 'Skládané série místo seskupených vedle sebe.' },
  { name: 'showGrid', type: 'boolean', defaultValue: 'true', description: 'Mřížka na hodnotové ose.' },
  { name: 'showCategoryAxis', type: 'boolean', defaultValue: 'true', description: 'Popisky kategorií.' },
  { name: 'showValueAxis', type: 'boolean', defaultValue: 'true', description: 'Popisky hodnotové osy.' },
  { name: 'showTooltip', type: 'boolean', defaultValue: 'true', description: 'Tooltip při najetí myší.' },
  { name: 'showValues', type: 'boolean', defaultValue: 'false', description: 'Zobrazí hodnotu nad každým sloupcem.' },
  { name: 'legend', type: "'top' | 'bottom' | 'none'", defaultValue: "'top' pro více sérií, jinak 'none'", description: 'Pozice legendy.' },
  { name: 'valueDomain', type: '[number, number]', description: 'Pevný rozsah hodnotové osy. Bez něj se použije automatický rozsah včetně 0.' },
  { name: 'valueTickCount', type: 'number', defaultValue: '5', description: 'Přibližný počet popisků hodnotové osy.' },
  { name: 'barRadius', type: 'number', defaultValue: '4', description: 'Zaoblení rohů sloupců.' },
  { name: 'maxBarSize', type: 'number', description: 'Maximální tloušťka sloupce (skupiny) v px.' },
  { name: 'animate', type: 'boolean', defaultValue: 'true', description: 'Animace růstu sloupců při načtení.' },
  { name: 'valueFormat', type: '(value: number) => string', defaultValue: 'toLocaleString', description: 'Formátování čísel na ose a v tooltipu.' },
  { name: 'margin', type: '{ top?, right?, bottom?, left? }', description: 'Okraje plochy grafu v px.' },
  { name: 'onBarClick', type: '(info: { category, categoryIndex, series, value }) => void', description: 'Callback při kliknutí na sloupec.' },
  { name: 'ariaLabel', type: 'string', description: 'Přístupný popisek grafu.' },
  { name: 'style', type: 'CSSProperties', description: 'Další inline styly pro obal.' },
  { name: 'className', type: 'string', description: 'Dodatečná CSS třída pro obal.' },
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

    <H2>Barva po sloupcích</H2>
    <VariantShowcase label="color jako funkce (value, index, category)">
      <div style={{ width: 460, maxWidth: '100%' }}>
        <BarChart
          categories={categories}
          series={[{ name: 'Plnění plánu', data: [120, 60, 150, 90], color: (v) => (v >= 100 ? '#00A205' : '#EF3838') }]}
          showValues
        />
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
