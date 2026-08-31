import React from 'react';
import { Table, Badge, IconButton } from '@smworks-cz/ui-kit';
import { PencilSimple, Trash } from '@phosphor-icons/react';

const STATUS: Record<string, 'success' | 'warning' | 'danger'> = {
  'Vyřízeno': 'success', 'Čeká': 'warning', 'Stornováno': 'danger',
};

const columns = [
  { key: 'name', header: 'Název', sortable: true },
  { key: 'customer', header: 'Zákazník' },
  { key: 'amount', header: 'Částka', width: 120 },
  { key: 'status', header: 'Stav', render: (v: string) => <Badge label={v} variant={STATUS[v]} /> },
];

const data = [
  { name: 'OBJ-2481', customer: 'Novák s.r.o.', amount: '12 400 Kč', status: 'Vyřízeno' },
  { name: 'OBJ-2480', customer: 'Dvořák a syn', amount: '3 980 Kč', status: 'Čeká' },
  { name: 'OBJ-2479', customer: 'Svoboda Trade', amount: '48 250 Kč', status: 'Stornováno' },
  { name: 'OBJ-2478', customer: 'Krátká Design', amount: '7 100 Kč', status: 'Vyřízeno' },
];

export const Basic = () => <Table columns={columns} data={data} />;

export const StripedWithActions = () => (
  <Table
    columns={columns}
    data={data}
    striped
    rowActions={() => (
      <div style={{ display: 'flex', gap: 4 }}>
        <IconButton icon={<PencilSimple size={16} />} label="Upravit" variant="ghost" size="sm" />
        <IconButton icon={<Trash size={16} />} label="Smazat" variant="ghost" size="sm" />
      </div>
    )}
  />
);

export const Loading = () => <Table columns={columns} data={[]} loading />;

export const Empty = () => <Table columns={columns} data={[]} emptyText="Zatím žádné objednávky" />;
