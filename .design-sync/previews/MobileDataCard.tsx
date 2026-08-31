import React from 'react';
import { MobileDataCard, Badge, Button } from '@smworks-cz/ui-kit';

const STATUS: Record<string, 'success' | 'warning' | 'danger'> = {
  vyrizeno: 'success',
  ceka: 'warning',
  storno: 'danger',
};

const LABEL: Record<string, string> = {
  vyrizeno: 'Vyřízeno',
  ceka: 'Čeká na platbu',
  storno: 'Stornováno',
};

const columns = [
  { key: 'cislo', header: 'Objednávka', primary: true, sortable: true },
  { key: 'zakaznik', header: 'Zákazník' },
  { key: 'datum', header: 'Vystaveno', sortable: true },
  { key: 'castka', header: 'Částka' },
  {
    key: 'stav',
    header: 'Stav',
    render: (v: string) => <Badge label={LABEL[v]} variant={STATUS[v]} />,
  },
];

const data = [
  { id: '1', cislo: 'OBJ-2481', zakaznik: 'Novák s.r.o.', datum: '12. 8. 2026', castka: '48 250 Kč', stav: 'vyrizeno' },
  { id: '2', cislo: 'OBJ-2480', zakaznik: 'Dvořák a syn', datum: '11. 8. 2026', castka: '12 400 Kč', stav: 'ceka' },
  { id: '3', cislo: 'OBJ-2479', zakaznik: 'Svoboda Trade a.s.', datum: '9. 8. 2026', castka: '3 980 Kč', stav: 'storno' },
];

const frame: React.CSSProperties = { width: '100%', maxWidth: 420 };

export const Basic = () => (
  <MobileDataCard columns={columns} data={data} sortKey="datum" sortDirection="desc" style={frame} />
);

export const WithActions = () => (
  <MobileDataCard
    columns={columns}
    data={data.slice(0, 2)}
    selectable
    selectedIds={['1']}
    style={frame}
    cardActions={() => (
      <>
        <Button size="sm" variant="secondary">Detail</Button>
        <Button size="sm" variant="outline">Upravit</Button>
      </>
    )}
  />
);

export const Loading = () => (
  <MobileDataCard columns={columns} data={[]} loading skeletonCount={2} style={frame} />
);

export const Empty = () => (
  <MobileDataCard
    columns={columns}
    data={[]}
    emptyText="Pro zvolený filtr nejsou žádné objednávky"
    style={frame}
  />
);
