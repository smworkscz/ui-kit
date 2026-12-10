import React from 'react';
import { PieChart, DonutChart } from '../../../src';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable, VariantShowcase } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

const data = [
  { label: 'Chrome', value: 64 },
  { label: 'Safari', value: 19 },
  { label: 'Firefox', value: 9 },
  { label: 'Edge', value: 5 },
  { label: 'Ostatní', value: 3 },
];

const controls: PlaygroundControl[] = [
  { type: 'boolean', prop: 'donut', label: 'Donut', defaultValue: false },
  { type: 'select', prop: 'legend', label: 'Legenda', options: ['right', 'bottom', 'none'], defaultValue: 'right' },
  { type: 'boolean', prop: 'showLabels', label: 'Procenta', defaultValue: false },
  { type: 'boolean', prop: 'animate', label: 'Animace', defaultValue: true },
];

const propDefs: PropDef[] = [
  { name: 'data', type: 'PieDatum[]', required: true, description: 'Položky: { label, value, color? }. value >= 0.' },
  { name: 'size', type: 'number', defaultValue: '220', description: 'Průměr v px.' },
  { name: 'innerRatio', type: 'number', defaultValue: '0 / 0.6', description: 'Vnitřní poloměr jako podíl vnějšího (0 = koláč, >0 = donut).' },
  { name: 'legend', type: "'right' | 'bottom' | 'none'", defaultValue: "'right'", description: 'Pozice legendy.' },
  { name: 'showLabels', type: 'boolean', defaultValue: 'false', description: 'Procenta přímo ve výsečích.' },
  { name: 'showTooltip', type: 'boolean', defaultValue: 'true', description: 'Tooltip na hover.' },
  { name: 'padAngle', type: 'number', defaultValue: '0', description: 'Mezera mezi výsečemi (stupně).' },
  { name: 'centerLabel', type: 'ReactNode', description: 'Obsah uprostřed donutu.' },
  { name: 'animate', type: 'boolean', defaultValue: 'true', description: 'Draw-in animace.' },
  { name: 'valueFormat', type: '(value: number) => string', defaultValue: 'toLocaleString', description: 'Formátování čísel v tooltipu a štítcích.' },
  { name: 'onSliceClick', type: '(info: { label: string; value: number; index: number; percent: number }) => void', description: 'Callback při kliknutí na výseč.' },
  { name: 'ariaLabel', type: 'string', description: 'Přístupný popisek grafu.' },
  { name: 'style', type: 'CSSProperties', description: 'Inline styly pro obal.' },
  { name: 'className', type: 'string', description: 'CSS třída pro obal.' },
];

const Demo: React.FC<Record<string, any>> = (p) => {
  const Comp = p.donut ? DonutChart : PieChart;
  return (
    <Comp
      data={data}
      legend={p.legend}
      showLabels={p.showLabels}
      animate={p.animate}
      centerLabel={p.donut ? <strong style={{ fontFamily: "'Zalando Sans Expanded', sans-serif", fontSize: 20 }}>100%</strong> : undefined}
    />
  );
};

export const PieChartPage: React.FC = () => (
  <PageLayout>
    <H1>PieChart / DonutChart</H1>
    <Paragraph large>
      Koláčový a prstencový graf v čistém SVG. Hover zvýraznění s vysunutím výseče, volitelné procenta,
      legenda vpravo / dole, donut s obsahem uprostřed a draw-in animace.
    </Paragraph>

    <Playground controls={controls} render={(props) => <Demo {...props} />} />

    <H2>Koláč</H2>
    <VariantShowcase label="PieChart s procenty">
      <PieChart data={data} showLabels />
    </VariantShowcase>

    <H2>Donut</H2>
    <VariantShowcase label="DonutChart s centerLabel">
      <DonutChart data={data} centerLabel={<div style={{ fontFamily: "'Zalando Sans Expanded', sans-serif" }}><div style={{ fontSize: 22, fontWeight: 700 }}>2,4k</div><div style={{ fontSize: 11, opacity: 0.6 }}>celkem</div></div>} />
    </VariantShowcase>

    <H2>Props</H2>
    <PropsTable props={propDefs} />
  </PageLayout>
);
