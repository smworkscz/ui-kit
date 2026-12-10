import React from 'react';
import { WidgetGrid } from '../../../src';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable, VariantShowcase, CodeBlock } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

const controls: PlaygroundControl[] = [
  { type: 'select', prop: 'columns', label: 'Sloupce', options: ['4', '6', '12'], defaultValue: '12' },
  { type: 'select', prop: 'gap', label: 'Mezera', options: ['8', '16', '24'], defaultValue: '16' },
  { type: 'select', prop: 'rowHeight', label: 'Výška řádku', options: ['auto', '80', '120'], defaultValue: 'auto' },
];

const propDefs: PropDef[] = [
  { name: 'columns', type: 'number', defaultValue: '12', description: 'Počet sloupců mřížky.' },
  { name: 'gap', type: 'number', defaultValue: '16', description: 'Mezera mezi widgety v px.' },
  { name: 'rowHeight', type: 'number', description: 'Minimální výška řádku v px (řádek může růst podle obsahu). Bez hodnoty se řádky přizpůsobí obsahu.' },
  { name: 'children', type: 'ReactNode', description: 'Widgety (WidgetGrid.Item / Widget).' },
  { name: 'style', type: 'CSSProperties', description: 'Inline styly kořene mřížky.' },
  { name: '...rest', type: 'HTMLAttributes<HTMLDivElement>', description: 'className, data-*, aria-* prochází na kořen mřížky.' },
];

const itemDefs: PropDef[] = [
  { name: 'colSpan', type: 'number | { base?, md?, lg? }', defaultValue: 'počet sloupců', description: 'Kolik sloupců widget zabere. Objekt se vyhodnocuje podle šířky mřížky (md od 640px, lg od 1024px); bez hodnoty zabere celý řádek.' },
  { name: 'rowSpan', type: 'number', defaultValue: '1', description: 'Kolik řádků widget zabere.' },
  { name: 'title', type: 'ReactNode', description: 'Nadpis v záhlaví widgetu.' },
  { name: 'subtitle', type: 'ReactNode', description: 'Podnadpis.' },
  { name: 'actions', type: 'ReactNode', description: 'Akce vpravo v záhlaví (odkaz, tlačítko, badge).' },
  { name: 'padding', type: "'none' | 'sm' | 'md' | 'lg'", defaultValue: "'md'", description: 'Odsazení obsahu.' },
  { name: 'bordered', type: 'boolean', defaultValue: 'true', description: 'Zobrazí rámeček.' },
  { name: 'children', type: 'ReactNode', description: 'Obsah widgetu.' },
  { name: '...rest', type: 'HTMLAttributes<HTMLDivElement>', description: 'Ostatní atributy prochází na obalový prvek buňky.' },
];

const Body: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ fontSize: 13, opacity: 0.7 }}>{children}</div>
);

export const WidgetGridPage: React.FC = () => (
  <PageLayout>
    <H1>WidgetGrid</H1>
    <Paragraph large>
      Mřížka widgetů pro dashboardy a přehledy. Widgety (WidgetGrid.Item) se roztahují přes
      sloupce a řádky, počet sloupců lze zadat responzivně podle šířky samotné mřížky.
    </Paragraph>

    <Playground
      controls={controls}
      render={(props) => {
        const columns = Number(props.columns);
        const half = Math.max(1, Math.floor(columns / 2));
        return (
          <div style={{ width: '100%' }}>
            <WidgetGrid
              columns={columns}
              gap={Number(props.gap)}
              rowHeight={props.rowHeight === 'auto' ? undefined : Number(props.rowHeight)}
            >
              <WidgetGrid.Item colSpan={half} title="Tržby"><Body>colSpan {half}</Body></WidgetGrid.Item>
              <WidgetGrid.Item colSpan={columns - half || 1} title="Objednávky"><Body>colSpan {columns - half || 1}</Body></WidgetGrid.Item>
              <WidgetGrid.Item colSpan={columns} title="Přehled" subtitle="Celý řádek"><Body>colSpan {columns}</Body></WidgetGrid.Item>
            </WidgetGrid>
          </div>
        );
      }}
    />

    <H2>Responzivní colSpan</H2>
    <VariantShowcase label="{ base: 12, md: 6, lg: 4 } - mění se podle šířky mřížky, ne okna">
      <div style={{ width: '100%' }}>
        <WidgetGrid>
          {['A', 'B', 'C'].map((x) => (
            <WidgetGrid.Item key={x} colSpan={{ base: 12, md: 6, lg: 4 }} title={`Widget ${x}`}>
              <Body>Šířka se přizpůsobí kontejneru</Body>
            </WidgetGrid.Item>
          ))}
        </WidgetGrid>
      </div>
    </VariantShowcase>

    <H2>Řádky a akce</H2>
    <VariantShowcase label="rowHeight 100 + rowSpan 2, actions v záhlaví">
      <div style={{ width: '100%' }}>
        <WidgetGrid rowHeight={100}>
          <WidgetGrid.Item colSpan={6} rowSpan={2} title="Vysoký widget" actions={<a href="#" style={{ fontSize: 13 }}>Vše</a>}>
            <Body>rowSpan 2</Body>
          </WidgetGrid.Item>
          <WidgetGrid.Item colSpan={6}><Body>Bez titulku</Body></WidgetGrid.Item>
          <WidgetGrid.Item colSpan={6}><Body>Druhá buňka</Body></WidgetGrid.Item>
        </WidgetGrid>
      </div>
    </VariantShowcase>

    <H2>Použití</H2>
    <CodeBlock language="tsx">{`<WidgetGrid>
  <WidgetGrid.Item colSpan={{ base: 12, lg: 6 }} title="Tržby">...</WidgetGrid.Item>
</WidgetGrid>`}</CodeBlock>

    <H2>Props WidgetGrid</H2>
    <PropsTable props={propDefs} />
    <H2>Props WidgetGrid.Item / Widget</H2>
    <PropsTable props={itemDefs} />
  </PageLayout>
);
