import React from 'react';
import { LineChart, AreaChart } from '../../../src';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable, VariantShowcase } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

const categories = ['Po', 'Út', 'St', 'Čt', 'Pá', 'So', 'Ne'];
const twoSeries = [
  { name: 'Návštěvy', data: [120, 200, 150, 80, 170, 210, 190] },
  { name: 'Konverze', data: [20, 40, 35, 20, 45, 60, 50] },
];

const controls: PlaygroundControl[] = [
  { type: 'boolean', prop: 'area', label: 'Plocha (area)', defaultValue: false },
  { type: 'select', prop: 'curve', label: 'Křivka', options: ['smooth', 'linear'], defaultValue: 'smooth' },
  { type: 'boolean', prop: 'showDots', label: 'Body', defaultValue: true },
  { type: 'boolean', prop: 'showGrid', label: 'Mřížka', defaultValue: true },
  { type: 'boolean', prop: 'animate', label: 'Animace', defaultValue: true },
];

const propDefs: PropDef[] = [
  { name: 'series', type: 'ChartSeries[]', required: true, description: 'Pole sérií: { name, data: number[], color? } zarovnané s categories.' },
  { name: 'categories', type: 'string[]', required: true, description: 'Popisky osy X.' },
  { name: 'height', type: 'number', defaultValue: '260', description: 'Výška grafu v px.' },
  { name: 'width', type: 'number', description: 'Explicitní šířka. Bez ní graf vyplní kontejner (responzivní).' },
  { name: 'area', type: 'boolean', defaultValue: 'false', description: 'Výplň pod čarou (AreaChart nastavuje true).' },
  { name: 'curve', type: "'smooth' | 'linear'", defaultValue: "'smooth'", description: 'Interpolace čáry.' },
  { name: 'showDots', type: 'boolean', defaultValue: 'true', description: 'Body na čáře.' },
  { name: 'showGrid', type: 'boolean', defaultValue: 'true', description: 'Vodorovná mřížka.' },
  { name: 'showXAxis / showYAxis', type: 'boolean', defaultValue: 'true', description: 'Popisky os.' },
  { name: 'showTooltip', type: 'boolean', defaultValue: 'true', description: 'Tooltip na hover s crosshairem.' },
  { name: 'legend', type: "'top' | 'bottom' | 'none'", description: "Pozice legendy. Default 'top' při >1 sérii." },
  { name: 'yDomain', type: '[number, number]', description: 'Pevný rozsah osy Y. Jinak auto (včetně 0).' },
  { name: 'strokeWidth', type: 'number', defaultValue: '2', description: 'Tloušťka čáry.' },
  { name: 'fillOpacity', type: 'number', defaultValue: '0.15', description: 'Průhlednost výplně (area).' },
  { name: 'animate', type: 'boolean', defaultValue: 'true', description: 'Draw-in animace při mountu.' },
  { name: 'valueFormat', type: '(value: number) => string', description: 'Formátování čísel os/tooltipu.' },
  { name: 'margin', type: '{ top, right, bottom, left }', description: 'Okraje plochy grafu. Levý okraj se jinak odvodí od nejširšího popisku osy Y.' },
  { name: 'yTickCount', type: 'number', defaultValue: '5', description: 'Přibližný počet popisků osy Y.' },
  { name: 'onPointClick', type: '(info: { category, categoryIndex, series, value }) => void', description: 'Callback při kliknutí na bod.' },
  { name: 'ariaLabel', type: 'string', description: 'Přístupný popisek grafu.' },
  { name: 'style', type: 'CSSProperties', description: 'Další inline styly pro obal.' },
  { name: 'className', type: 'string', description: 'Dodatečná CSS třída pro obal.' },
];

const Demo: React.FC<Record<string, any>> = (p) => (
  <div style={{ width: 540, maxWidth: '100%' }}>
    <LineChart
      categories={categories}
      series={twoSeries}
      area={p.area}
      curve={p.curve}
      showDots={p.showDots}
      showGrid={p.showGrid}
      animate={p.animate}
    />
  </div>
);

export const LineChartPage: React.FC = () => (
  <PageLayout>
    <H1>LineChart / AreaChart</H1>
    <Paragraph large>
      Čárový a plošný graf v čistém SVG, bez závislostí. Více sérií, hladká i linear křivka, hover tooltip
      s crosshairem, legenda a draw-in animace. Responzivní na šířku kontejneru.
    </Paragraph>

    <Playground controls={controls} render={(props) => <Demo {...props} />} />

    <H2>Jedna série</H2>
    <VariantShowcase label="LineChart">
      <div style={{ width: 460, maxWidth: '100%' }}>
        <LineChart categories={categories} series={[{ name: 'Návštěvy', data: [120, 200, 150, 80, 170, 210, 190] }]} />
      </div>
    </VariantShowcase>

    <H2>Area</H2>
    <VariantShowcase label="AreaChart s výplní">
      <div style={{ width: 460, maxWidth: '100%' }}>
        <AreaChart categories={categories} series={[{ name: 'Tržby', data: [40, 55, 50, 70, 90, 85, 110], color: '#00A205' }]} />
      </div>
    </VariantShowcase>

    <H2>Široké popisky osy Y</H2>
    <VariantShowcase label="valueFormat s jednotkou - levý okraj se spočítá z nejširšího popisku, nic se neořízne">
      <div style={{ width: 460, maxWidth: '100%' }}>
        <LineChart
          categories={['00:00', '04:00', '08:00', '12:00', '16:00', '20:00']}
          series={[{ name: 'Odezva', data: [180, 220, 1250, 860, 640, 410] }]}
          valueFormat={(v) => `${v} ms`}
        />
      </div>
    </VariantShowcase>

    <H2>Více sérií</H2>
    <VariantShowcase label="Multi-series s legendou">
      <div style={{ width: 540, maxWidth: '100%' }}>
        <LineChart categories={categories} series={twoSeries} />
      </div>
    </VariantShowcase>

    <H2>Props</H2>
    <PropsTable props={propDefs} />
  </PageLayout>
);
