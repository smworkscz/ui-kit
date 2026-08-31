import React from 'react';
import { DatePicker } from '@smworks-cz/ui-kit';

const col: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 16, width: 320 };
const noop = () => {};

const vystaveni = new Date(2025, 2, 14);
const splatnost = new Date(2025, 3, 13);
const odjezd = new Date(2025, 6, 4);
const prijezd = new Date(2025, 6, 18);
const schuzka = new Date(2025, 2, 14, 9, 30);

export const Default = () => (
  <div style={col}>
    <DatePicker
      label="Datum vystavení"
      required
      value={vystaveni}
      onChange={noop}
      fullWidth
    />
    <DatePicker
      label="Datum splatnosti"
      onChange={noop}
      helperText="Výchozí splatnost je 30 dní od vystavení."
      fullWidth
    />
  </div>
);

export const Sizes = () => (
  <div style={col}>
    <DatePicker size="sm" label="Malé" value={vystaveni} onChange={noop} fullWidth />
    <DatePicker size="md" label="Střední" value={vystaveni} onChange={noop} fullWidth />
    <DatePicker size="lg" label="Velké" value={vystaveni} onChange={noop} fullWidth />
  </div>
);

export const RangeAndTime = () => (
  <div style={col}>
    <DatePicker
      label="Období dovolené"
      mode="range"
      value={[odjezd, prijezd]}
      onChange={noop}
      clearable
      fullWidth
    />
    <DatePicker
      label="Termín schůzky"
      showTime
      value={schuzka}
      onChange={noop}
      fullWidth
    />
    <DatePicker
      label="Období reportu"
      mode="range"
      onChange={noop}
      fullWidth
    />
  </div>
);

export const States = () => (
  <div style={col}>
    <DatePicker
      label="Datum objednávky"
      value={vystaveni}
      onChange={noop}
      clearable
      fullWidth
    />
    <DatePicker
      label="Datum narození"
      onChange={noop}
      error="Zadejte datum narození"
      fullWidth
    />
    <DatePicker
      label="Ověřujeme dostupnost termínů"
      loading
      onChange={noop}
      fullWidth
    />
    <DatePicker
      label="Uzavřené účetní období"
      value={splatnost}
      onChange={noop}
      disabled
      fullWidth
    />
  </div>
);
