import React from 'react';
import { DatePickerGroup, DatePicker } from '@smworks-cz/ui-kit';

const col: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 24, width: 360 };
const noop = () => {};

const od = new Date(2025, 0, 1);
const doDatum = new Date(2025, 2, 31);
const prijezd = new Date(2025, 6, 4);
const odjezd = new Date(2025, 6, 18);
const zacatek = new Date(2025, 2, 14, 9, 0);

export const Default = () => (
  <div style={col}>
    <DatePickerGroup label="Období reportu">
      <div style={{ display: 'flex', gap: 8 }}>
        <DatePicker value={od} onChange={noop} placeholder="Od" fullWidth />
        <DatePicker value={doDatum} onChange={noop} placeholder="Do" fullWidth />
      </div>
    </DatePickerGroup>
  </div>
);

export const WithRange = () => (
  <div style={col}>
    <DatePickerGroup label="Rezervace pobytu">
      <DatePicker
        mode="range"
        value={[prijezd, odjezd]}
        onChange={noop}
        clearable
        fullWidth
      />
      <DatePicker
        showTime
        value={zacatek}
        onChange={noop}
        helperText="Čas příjezdu na recepci."
        fullWidth
      />
    </DatePickerGroup>
  </div>
);

export const Stacked = () => (
  <div style={col}>
    <DatePickerGroup label="Platnost smlouvy">
      <DatePicker value={od} onChange={noop} placeholder="Účinnost od" fullWidth />
      <DatePicker onChange={noop} placeholder="Účinnost do (neomezeno)" clearable fullWidth />
    </DatePickerGroup>
    <DatePickerGroup label="Fakturace">
      <DatePicker
        value={doDatum}
        onChange={noop}
        error="Datum nesmí předcházet vystavení"
        fullWidth
      />
    </DatePickerGroup>
  </div>
);
