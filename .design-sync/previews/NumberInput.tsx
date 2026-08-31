import React from 'react';
import { NumberInput } from '@smworks-cz/ui-kit';

const col: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start' };
const row: React.CSSProperties = { display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'flex-end' };
const noop = () => {};

export const Default = () => (
  <NumberInput label="Množství" value={3} onChange={noop} min={1} max={99} />
);

export const Sizes = () => (
  <div style={col}>
    <NumberInput size="sm" label="Malé" value={1} onChange={noop} />
    <NumberInput size="md" label="Střední" value={5} onChange={noop} />
    <NumberInput size="lg" label="Velké" value={12} onChange={noop} />
  </div>
);

export const Compact = () => (
  <div style={row}>
    <NumberInput variant="compact" label="Počet kusů" value={4} onChange={noop} style={{ width: 130 }} />
    <NumberInput variant="compact" label="Položky" value={10} suffix="ks" onChange={noop} style={{ width: 150 }} />
  </div>
);

export const PrefixSuffix = () => (
  <div style={row}>
    <NumberInput label="Cena bez DPH" value={1290} prefix="Kč" step={10} onChange={noop} style={{ width: 190 }} />
    <NumberInput label="Hmotnost" value={2.5} suffix="kg" step={0.5} onChange={noop} style={{ width: 180 }} />
    <NumberInput label="Sleva" value={15} suffix="%" min={0} max={100} step={5} onChange={noop} style={{ width: 170 }} />
  </div>
);

export const States = () => (
  <div style={col}>
    <NumberInput label="Skladem" value={8} onChange={noop} />
    <NumberInput label="Počet licencí" value={0} error="Zadejte alespoň jednu licenci" min={0} onChange={noop} />
    <NumberInput label="Uzavřená objednávka" value={24} disabled onChange={noop} />
  </div>
);
