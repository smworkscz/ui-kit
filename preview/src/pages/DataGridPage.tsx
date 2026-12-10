import React, { useState } from 'react';
import { DataGrid, Card } from '../../../src';
import type { DataGridColumn } from '../../../src';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable, VariantShowcase } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

const sampleColumns: DataGridColumn[] = [
  { key: 'name', header: 'Jméno', minWidth: 160, sortable: true },
  { key: 'email', header: 'E-mail', minWidth: 200 },
  { key: 'role', header: 'Role', align: 'center', sortable: true },
  { key: 'status', header: 'Stav', align: 'center' },
];

const sampleData = [
  { id: '1', name: 'Jan Novák', email: 'jan@example.com', role: 'Admin', status: 'Aktivní' },
  { id: '2', name: 'Eva Svobodová', email: 'eva@example.com', role: 'Editor', status: 'Aktivní' },
  { id: '3', name: 'Petr Černý', email: 'petr@example.com', role: 'Čtenář', status: 'Neaktivní' },
  { id: '4', name: 'Marie Králová', email: 'marie@example.com', role: 'Editor', status: 'Aktivní' },
  { id: '5', name: 'Tomáš Procházka', email: 'tomas@example.com', role: 'Admin', status: 'Aktivní' },
];

const controls: PlaygroundControl[] = [
  { type: 'boolean', prop: 'selectable', label: 'Selectable', defaultValue: true },
  { type: 'boolean', prop: 'stickyHeader', label: 'Sticky header', defaultValue: false },
  { type: 'boolean', prop: 'loading', label: 'Loading', defaultValue: false },
];

const propDefs: PropDef[] = [
  { name: 'columns', type: 'DataGridColumn<T>[]', description: 'Definice sloupců.', required: true },
  { name: 'data', type: 'T[]', description: 'Data k zobrazení. Typ řádku T se odvodí z data.', required: true },
  { name: 'selectable', type: 'boolean', defaultValue: 'false', description: 'Povolí výběr řádků pomocí zaškrtávacích políček.' },
  { name: 'onSelectionChange', type: '(ids: string[]) => void', description: 'Callback při změně výběru řádků.' },
  { name: 'loading', type: 'boolean', defaultValue: 'false', description: 'Zobrazí skeleton řádky.' },
  { name: 'rowKey', type: 'string', defaultValue: "'id'", description: 'Klíč pro identifikaci řádků.' },
  { name: 'onRowClick', type: '(row: T) => void', description: 'Callback při kliknutí na řádek.' },
  { name: 'onSort', type: "(key: string, direction: 'asc' | 'desc') => void", description: 'Voláno při kliknutí na řaditelný sloupec. Řazení dat provádí konzument.' },
  { name: 'sortKey', type: 'string', description: 'Aktuální klíč řazení (vizuální indikátor).' },
  { name: 'sortDirection', type: "'asc' | 'desc'", description: 'Aktuální směr řazení (vizuální indikátor).' },
  { name: 'stickyHeader', type: 'boolean', defaultValue: 'false', description: 'Fixní záhlaví při scrollování.' },
  { name: 'emptyText', type: 'string', defaultValue: "'Žádná data'", description: 'Text zobrazený při prázdných datech.' },
  { name: 'bordered', type: 'boolean', defaultValue: 'true', description: 'Rám, zaoblení a pozadí mřížky. false = bez rámu a s průhledným pozadím (do Card).' },
  { name: 'style', type: 'CSSProperties', description: 'Inline styly.' },
  { name: 'className', type: 'string', description: 'CSS třída.' },
  { name: '...rest', type: 'HTMLAttributes<HTMLDivElement>', description: 'Další HTML atributy (aria-*, data-*, id, ...) se předají na kořenový div.' },
];

const colPropDefs: PropDef[] = [
  { name: 'key', type: 'string', description: 'Klíč odpovídající hodnotě v datovém objektu.', required: true },
  { name: 'header', type: 'string', description: 'Text záhlaví sloupce.', required: true },
  { name: 'width', type: 'string | number', description: 'Šířka sloupce (CSS hodnota).' },
  { name: 'minWidth', type: 'number', description: 'Minimální šířka sloupce v pixelech.' },
  { name: 'align', type: "'left' | 'center' | 'right'", defaultValue: "'left'", description: 'Zarovnání obsahu záhlaví i buněk.' },
  { name: 'sortable', type: 'boolean', defaultValue: 'false', description: 'Povolí řazení podle tohoto sloupce.' },
  { name: 'editable', type: 'boolean', defaultValue: 'false', description: 'Placeholder pro budoucí editaci buněk. Zatím nemá efekt.' },
  { name: 'render', type: '(value: any, row: T, index: number) => ReactNode', description: 'Vlastní vykreslovací funkce pro buňku.' },
];

export const DataGridPage: React.FC = () => {
  const [sortKey, setSortKey] = useState('name');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const sorted = [...sampleData].sort((a, b) => {
    const av = String((a as any)[sortKey]);
    const bv = String((b as any)[sortKey]);
    return sortDir === 'asc' ? av.localeCompare(bv) : bv.localeCompare(av);
  });
  return (
  <PageLayout>
    <H1>DataGrid</H1>
    <Paragraph large>
      Pokročilá datová mřížka s výběrem řádků, sticky záhlavím a loading stavem.
      Rozšiřuje vzor Table o zaškrtávací políčka, klikání na řádky a skeleton placeholder při načítání.
    </Paragraph>

    <Playground
      controls={controls}
      render={(props) => (
        <DataGrid
          columns={sampleColumns}
          data={sampleData}
          selectable={props.selectable}
          stickyHeader={props.stickyHeader}
          loading={props.loading}
        />
      )}
    />

    <H2>Varianty</H2>
    <VariantShowcase label="Základní mřížka">
      <div style={{ width: '100%' }}>
        <DataGrid columns={sampleColumns} data={sampleData} />
      </div>
    </VariantShowcase>

    <VariantShowcase label="Loading stav">
      <div style={{ width: '100%' }}>
        <DataGrid columns={sampleColumns} data={[]} loading />
      </div>
    </VariantShowcase>

    <VariantShowcase label="Prázdný stav">
      <div style={{ width: '100%' }}>
        <DataGrid columns={sampleColumns} data={[]} emptyText="Žádní uživatelé nenalezeni" />
      </div>
    </VariantShowcase>

    <VariantShowcase label="V kartě - bordered={false}">
      <div style={{ width: '100%' }}>
        <Card title="Uživatelé" padding="none">
          <DataGrid columns={sampleColumns} data={sampleData} bordered={false} selectable />
        </Card>
      </div>
    </VariantShowcase>

    <H2>Řazení</H2>
    <VariantShowcase label="onSort + sortKey + sortDirection (řazení dat dělá konzument)">
      <div style={{ width: '100%' }}>
        <DataGrid
          columns={sampleColumns}
          data={sorted}
          sortKey={sortKey}
          sortDirection={sortDir}
          onSort={(k, d) => { setSortKey(k); setSortDir(d); }}
        />
      </div>
    </VariantShowcase>

    <H2>Props (DataGrid)</H2>
    <PropsTable props={propDefs} />

    <H2>Props (DataGridColumn)</H2>
    <PropsTable props={colPropDefs} />
  </PageLayout>
  );
};
