import React from 'react';
import { Heatmap } from '../../../src';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable, VariantShowcase } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

const rows = ['Po', 'Út', 'St', 'Čt', 'Pá'];
const columns = ['8h', '10h', '12h', '14h', '16h', '18h'];
const data = [
  [2, 8, 14, 9, 6, 1],
  [3, 10, 17, 12, 8, 2],
  [1, 7, 12, 10, 9, 3],
  [4, 11, 19, 15, 10, 2],
  [2, 6, 9, 7, 4, 0],
];

const controls: PlaygroundControl[] = [
  { type: 'boolean', prop: 'showValues', label: 'Hodnoty v buňkách', defaultValue: true },
  { type: 'boolean', prop: 'showTooltip', label: 'Tooltip', defaultValue: true },
  { type: 'boolean', prop: 'animate', label: 'Animace', defaultValue: true },
  { type: 'select', prop: 'color', label: 'Barva', options: ['#FC4F00', '#2D7FF9', '#00A205'], defaultValue: '#FC4F00' },
];

const propDefs: PropDef[] = [
  { name: 'data', type: '(number | null | undefined)[][]', required: true, description: 'Matice hodnot data[řádek][sloupec]. null nebo undefined vykreslí prázdnou buňku.' },
  { name: 'rows', type: 'string[]', required: true, description: 'Popisky řádků (levá osa).' },
  { name: 'columns', type: 'string[]', required: true, description: 'Popisky sloupců (horní osa).' },
  { name: 'color', type: 'string', defaultValue: "'#FC4F00'", description: 'Základní barva sekvenční škály (nízká hodnota průhledná, vysoká plná).' },
  { name: 'domain', type: '[number, number]', description: 'Pevný rozsah hodnot. Výchozí je min / max dat.' },
  { name: 'cellHeight', type: 'number', defaultValue: '32', description: 'Výška řádku v px.' },
  { name: 'gap', type: 'number', defaultValue: '3', description: 'Mezera mezi buňkami v px.' },
  { name: 'cellRadius', type: 'number', defaultValue: '4', description: 'Zaoblení buněk.' },
  { name: 'showValues', type: 'boolean', defaultValue: 'false', description: 'Hodnota uvnitř buňky.' },
  { name: 'showTooltip', type: 'boolean', defaultValue: 'true', description: 'Tooltip na hover. Každá buňka má navíc title.' },
  { name: 'width', type: 'number', description: 'Explicitní šířka. Bez ní responzivní.' },
  { name: 'animate', type: 'boolean', defaultValue: 'true', description: 'Fade-in animace.' },
  { name: 'valueFormat', type: '(value: number) => string', description: 'Formátování hodnot.' },
  { name: 'valueLabel', type: 'string', defaultValue: "'Hodnota'", description: 'Popisek hodnoty v tooltipu.' },
  { name: 'onCellClick', type: '(info: { row, rowIndex, column, columnIndex, value }) => void', description: 'Callback při kliknutí na buňku. value je number | null.' },
  { name: 'ariaLabel', type: 'string', description: 'Přístupný popisek grafu.' },
  { name: 'style', type: 'CSSProperties', description: 'Další inline styly pro obal.' },
  { name: 'className', type: 'string', description: 'Dodatečná CSS třída.' },
];

export const HeatmapPage: React.FC = () => (
  <PageLayout>
    <H1>Heatmap</H1>
    <Paragraph large>
      Teplotní mapa v čistém SVG: mřížka řádků a sloupců se sekvenční barevnou škálou z jedné barvy,
      popisky os a tooltip u každé buňky. Responzivní na šířku kontejneru.
    </Paragraph>

    <Playground
      controls={controls}
      render={(p) => (
        <div style={{ width: 540, maxWidth: '100%' }}>
          <Heatmap rows={rows} columns={columns} data={data} showValues={p.showValues} showTooltip={p.showTooltip} animate={p.animate} color={p.color} valueLabel="Návštěv" />
        </div>
      )}
    />

    <H2>Pevný rozsah a prázdné buňky</H2>
    <VariantShowcase label="domain=[0, 40], null buňky">
      <div style={{ width: 460, maxWidth: '100%' }}>
        <Heatmap
          rows={['Tým A', 'Tým B']}
          columns={['Led', 'Úno', 'Bře', 'Dub']}
          data={[[10, 20, null, 35], [5, null, 15, 40]]}
          domain={[0, 40]}
          showValues
        />
      </div>
    </VariantShowcase>

    <H2>Props</H2>
    <PropsTable props={propDefs} />
  </PageLayout>
);
