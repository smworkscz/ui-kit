import React from 'react';
import { Sparkline, Stat } from '../../../src';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable, VariantShowcase } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

const trend = [3, 7, 4, 9, 6, 11, 8, 13, 10, 15];

const controls: PlaygroundControl[] = [
  { type: 'select', prop: 'type', label: 'Typ', options: ['line', 'area', 'bar'], defaultValue: 'line' },
  { type: 'boolean', prop: 'showLastDot', label: 'Poslední bod', defaultValue: false },
  { type: 'boolean', prop: 'animate', label: 'Animace', defaultValue: true },
];

const propDefs: PropDef[] = [
  { name: 'data', type: 'number[]', required: true, description: 'Datové body.' },
  { name: 'width', type: 'number', defaultValue: '100', description: 'Šířka v px.' },
  { name: 'height', type: 'number', defaultValue: '32', description: 'Výška v px.' },
  { name: 'type', type: "'line' | 'area' | 'bar'", defaultValue: "'line'", description: 'Vizuální typ.' },
  { name: 'color', type: 'string', defaultValue: '#FC4F00', description: 'Barva čáry / sloupců / výplně.' },
  { name: 'curve', type: "'smooth' | 'linear'", defaultValue: "'smooth'", description: 'Interpolace (line/area).' },
  { name: 'strokeWidth', type: 'number', defaultValue: '1.5', description: 'Tloušťka čáry.' },
  { name: 'fillOpacity', type: 'number', defaultValue: '0.18', description: 'Průhlednost výplně (area).' },
  { name: 'showLastDot', type: 'boolean', defaultValue: 'false', description: 'Zvýrazní poslední bod tečkou.' },
  { name: 'animate', type: 'boolean', defaultValue: 'true', description: 'Draw-in animace.' },
  { name: 'ariaLabel', type: 'string', description: 'Přístupný popisek grafu.' },
  { name: 'style', type: 'CSSProperties', description: 'Další inline styly.' },
  { name: 'className', type: 'string', description: 'Dodatečná CSS třída.' },
];

const Demo: React.FC<Record<string, any>> = (p) => (
  <Sparkline data={trend} width={160} height={48} type={p.type} showLastDot={p.showLastDot} animate={p.animate} />
);

export const SparklinePage: React.FC = () => (
  <PageLayout>
    <H1>Sparkline</H1>
    <Paragraph large>
      Mini graf bez os a popisků pro vložení do karet, tabulek a řádků. Typy line, area a bar.
      Měřítko se přizpůsobuje datům.
    </Paragraph>

    <Playground controls={controls} render={(props) => <Demo {...props} />} />

    <H2>Typy</H2>
    <VariantShowcase label="line / area / bar">
      <Sparkline data={trend} />
      <Sparkline data={trend} type="area" color="#00A205" />
      <Sparkline data={trend} type="bar" color="#2D7FF9" />
    </VariantShowcase>

    <H2>V kontextu</H2>
    <VariantShowcase label="Vedle Stat karty">
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <Stat label="Tržby" value="€52,4k" change={8.2} trend="up" />
        <Sparkline data={trend} width={120} height={40} type="area" showLastDot />
      </div>
    </VariantShowcase>

    <H2>Props</H2>
    <PropsTable props={propDefs} />
  </PageLayout>
);
