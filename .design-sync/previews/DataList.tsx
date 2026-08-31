import React from 'react';
import { DataList, Badge, StatusBadge } from '@smworks-cz/ui-kit';

const zakaznik = [
  { label: 'Obchodní jméno', value: 'Novák s.r.o.' },
  { label: 'IČO', value: '27604318' },
  { label: 'DIČ', value: 'CZ27604318' },
  { label: 'Sídlo', value: 'Václavské náměstí 1, 110 00 Praha 1' },
  { label: 'Kontaktní osoba', value: 'Ing. Jan Novák' },
  { label: 'E-mail', value: 'fakturace@novak.cz' },
];

const faktura = [
  { label: 'Číslo faktury', value: 'FA-2026-0148' },
  { label: 'Variabilní symbol', value: '20260148' },
  { label: 'Vystaveno', value: '12. 8. 2026' },
  { label: 'Splatnost', value: '26. 8. 2026' },
  { label: 'Základ daně', value: '39 876 Kč' },
  { label: 'DPH 21 %', value: '8 374 Kč' },
  { label: 'Celkem k úhradě', value: '48 250 Kč' },
  { label: 'Způsob úhrady', value: 'Bankovní převod' },
];

export const Basic = () => (
  <DataList items={zakaznik} style={{ width: '100%', maxWidth: 460 }} />
);

export const TwoColumnsStriped = () => (
  <DataList items={faktura} columns={2} striped style={{ width: '100%', maxWidth: 660 }} />
);

export const WithNodeValues = () => (
  <DataList
    striped
    style={{ width: '100%', maxWidth: 460 }}
    items={[
      { label: 'Objednávka', value: 'OBJ-2481' },
      { label: 'Stav', value: <Badge label="Vyřízeno" variant="success" /> },
      { label: 'Platba', value: <Badge label="Čeká na úhradu" variant="warning" /> },
      {
        label: 'Přiřazený obchodník',
        value: (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <StatusBadge status="online" />
            Petra Marková
          </span>
        ),
      },
      { label: 'Doprava', value: 'PPL — doručení do 2 dnů' },
      { label: 'Celkem', value: <strong>48 250 Kč</strong> },
    ]}
  />
);
