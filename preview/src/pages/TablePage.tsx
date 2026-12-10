import React, { useState } from 'react';
import { Table, Card } from '../../../src';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable, VariantShowcase } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

const demoCols = [
  { key: 'name', header: 'Jméno', sortable: true },
  { key: 'role', header: 'Role' },
  { key: 'status', header: 'Status' },
];
const demoData = [
  { name: 'Jan Novák', role: 'Developer', status: 'Aktivní' },
  { name: 'Petra Dvořáková', role: 'Designer', status: 'Aktivní' },
  { name: 'Karel Svoboda', role: 'PM', status: 'Neaktivní' },
  { name: 'Marie Černá', role: 'QA', status: 'Aktivní' },
];

const alignCols = [
  { key: 'name', header: 'Jméno' },
  { key: 'role', header: 'Role', align: 'center' as const },
  { key: 'amount', header: 'Částka', align: 'right' as const, sortable: true },
];
const alignData = [
  { name: 'Jan Novák', role: 'Developer', amount: '12 400 Kč' },
  { name: 'Petra Dvořáková', role: 'Designer', amount: '8 900 Kč' },
  { name: 'Karel Svoboda', role: 'PM', amount: '15 250 Kč' },
];
const toneData = [
  { name: 'Objednávka 1001', state: 'Doručeno', tone: 'success' as const },
  { name: 'Objednávka 1002', state: 'Čeká na platbu', tone: 'warning' as const },
  { name: 'Objednávka 1003', state: 'Zamítnuto', tone: 'error' as const },
  { name: 'Objednávka 1004', state: 'Zpracovává se', tone: 'info' as const },
  { name: 'Objednávka 1005', state: 'Nová', tone: undefined },
];
const toneCols = [
  { key: 'name', header: 'Objednávka' },
  { key: 'state', header: 'Stav' },
];

const controls: PlaygroundControl[] = [
  { type: 'boolean', prop: 'striped', label: 'Striped', defaultValue: false },
  { type: 'boolean', prop: 'hoverable', label: 'Hoverable', defaultValue: true },
  { type: 'boolean', prop: 'loading', label: 'Loading', defaultValue: false },
];

const propDefs: PropDef[] = [
  { name: 'columns', type: 'TableColumn<T>[]', required: true, description: 'Definice sloupců.' },
  { name: 'data', type: 'T[]', required: true, description: 'Data k zobrazení. Typ řádku T se odvodí z data.' },
  { name: 'loading', type: 'boolean', defaultValue: 'false', description: 'Zobrazí skeleton řádky.' },
  { name: 'emptyText', type: 'string', defaultValue: "'Žádná data'", description: 'Text pro prázdnou tabulku.' },
  { name: 'onSort', type: '(key, direction) => void', description: 'Callback řazení.' },
  { name: 'striped', type: 'boolean', defaultValue: 'false', description: 'Střídající barvy řádků.' },
  { name: 'hoverable', type: 'boolean', defaultValue: 'true', description: 'Zvýraznění řádku při hoveru.' },
  { name: 'onRowClick', type: '(row: T, index: number) => void', description: 'Callback kliknutí na řádek.' },
  { name: 'rowActions', type: '(row: T) => ReactNode', description: 'Render akčních tlačítek pro řádek.' },
  { name: 'bordered', type: 'boolean', defaultValue: 'true', description: 'Rám, zaoblení a pozadí tabulky. false = bez rámu a s průhledným pozadím (do Card).' },
  { name: 'rowStyle', type: '(row: T, index: number) => CSSProperties | undefined', description: 'Vlastní inline styl řádku. Má přednost před rowTone.' },
  { name: 'rowTone', type: "(row: T, index: number) => 'success' | 'warning' | 'error' | 'info' | undefined", description: 'Barevné označení řádku: tónované pozadí a barevný proužek vlevo.' },
  { name: 'className', type: 'string', description: 'CSS třída tabulky.' },
  { name: 'style', type: 'CSSProperties', description: 'Inline styly tabulky.' },
  { name: 'sortKey', type: 'string', description: 'Aktuální klíč řazení (pouze vizuální indikátor, řazení dat dělá konzument).' },
  { name: 'sortDirection', type: "'asc' | 'desc'", description: 'Aktuální směr řazení (pouze vizuální indikátor).' },
  { name: '...rest', type: 'TableHTMLAttributes<HTMLTableElement>', description: 'Další HTML atributy (aria-*, data-*, id, ...) se předají na element table.' },
];

const colPropDefs: PropDef[] = [
  { name: 'key', type: 'string', required: true, description: 'Klíč odpovídající hodnotě v datovém objektu.' },
  { name: 'header', type: 'string', required: true, description: 'Text záhlaví sloupce.' },
  { name: 'sortable', type: 'boolean', defaultValue: 'false', description: 'Povolí řazení podle tohoto sloupce.' },
  { name: 'width', type: 'string | number', description: 'Šířka sloupce (CSS hodnota).' },
  { name: 'align', type: "'left' | 'center' | 'right'", defaultValue: "'left'", description: 'Zarovnání obsahu záhlaví i buněk.' },
  { name: 'render', type: '(value: any, row: T, index: number) => ReactNode', description: 'Vlastní vykreslovací funkce pro buňku.' },
];

export const TablePage: React.FC = () => {
  const [sortKey, setSortKey] = useState('amount');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  return (
  <PageLayout>
    <H1>Table</H1>
    <Paragraph large>Datová tabulka s řazením, loading stavem a přizpůsobitelným renderem buněk.</Paragraph>

    <Playground
      controls={controls}
      render={(props) => (
        <div style={{ width: '100%' }}>
          <Table columns={demoCols} data={demoData} striped={props.striped} hoverable={props.hoverable} loading={props.loading} />
        </div>
      )}
    />

    <H2>V kartě</H2>
    <VariantShowcase label="bordered={false} - tabulka bez vlastního rámu a pozadí uvnitř Card padding=none">
      <div style={{ width: '100%' }}>
        <Card title="Tým" padding="none">
          <Table columns={demoCols} data={demoData} bordered={false} />
        </Card>
      </div>
    </VariantShowcase>

    <H2>Klikatelné řádky</H2>
    <VariantShowcase label="Řádky s onRowClick callbackem">
      <div style={{ width: '100%' }}>
        <Table columns={demoCols} data={demoData} onRowClick={() => {}} />
      </div>
    </VariantShowcase>

    <H2>Zarovnání sloupců</H2>
    <VariantShowcase label="align: left / center / right pro záhlaví i buňky">
      <div style={{ width: '100%' }}>
        <Table
          columns={alignCols}
          data={alignData}
          sortKey={sortKey}
          sortDirection={sortDir}
          onSort={(k, d) => { setSortKey(k); setSortDir(d); }}
        />
      </div>
    </VariantShowcase>

    <H2>Barevné řádky</H2>
    <VariantShowcase label="rowTone: success / warning / error / info">
      <div style={{ width: '100%' }}>
        <Table columns={toneCols} data={toneData} rowTone={(row) => row.tone} />
      </div>
    </VariantShowcase>
    <VariantShowcase label="rowStyle: vlastní styl řádku">
      <div style={{ width: '100%' }}>
        <Table
          columns={toneCols}
          data={toneData}
          rowStyle={(row, i) => (i === 0 ? { fontWeight: 600 } : undefined)}
        />
      </div>
    </VariantShowcase>

    <H2>Props (Table)</H2>
    <PropsTable props={propDefs} />

    <H2>Props (TableColumn)</H2>
    <PropsTable props={colPropDefs} />
  </PageLayout>
  );
};
