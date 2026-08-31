import React from 'react';
import { DataGrid, Badge } from '@smworks-cz/ui-kit';

const STATUS: Record<string, 'success' | 'warning' | 'danger' | 'info'> = {
  'Vyřízeno': 'success',
  'Expeduje se': 'info',
  'Čeká na platbu': 'warning',
  'Stornováno': 'danger',
};

const columns = [
  { key: 'cislo', header: 'Číslo', minWidth: 110, sortable: true },
  { key: 'zakaznik', header: 'Zákazník', minWidth: 180, sortable: true },
  { key: 'datum', header: 'Vystaveno', minWidth: 110 },
  { key: 'castka', header: 'Částka', minWidth: 110, align: 'right' as const, sortable: true },
  {
    key: 'stav',
    header: 'Stav',
    minWidth: 140,
    align: 'center' as const,
    render: (v: string) => <Badge label={v} variant={STATUS[v]} />,
  },
];

const data = [
  { id: '1', cislo: 'FA-2026-0148', zakaznik: 'Novák s.r.o.', datum: '12. 8. 2026', castka: '48 250 Kč', stav: 'Vyřízeno' },
  { id: '2', cislo: 'FA-2026-0147', zakaznik: 'Dvořák a syn, spol. s r.o.', datum: '11. 8. 2026', castka: '12 400 Kč', stav: 'Expeduje se' },
  { id: '3', cislo: 'FA-2026-0146', zakaznik: 'Svoboda Trade a.s.', datum: '9. 8. 2026', castka: '3 980 Kč', stav: 'Čeká na platbu' },
  { id: '4', cislo: 'FA-2026-0145', zakaznik: 'Krátká Design', datum: '7. 8. 2026', castka: '7 100 Kč', stav: 'Vyřízeno' },
  { id: '5', cislo: 'FA-2026-0144', zakaznik: 'Technika Morava s.r.o.', datum: '4. 8. 2026', castka: '129 600 Kč', stav: 'Stornováno' },
];

export const Basic = () => <DataGrid columns={columns} data={data} />;

export const Selectable = () => (
  <DataGrid columns={columns} data={data} selectable stickyHeader onRowClick={() => {}} />
);

export const Loading = () => <DataGrid columns={columns} data={[]} loading selectable />;

export const Empty = () => (
  <DataGrid columns={columns} data={[]} emptyText="Pro zvolené období nejsou žádné faktury" />
);
