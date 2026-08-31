import React from 'react';
import { Radio } from '@smworks-cz/ui-kit';

const col: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 12 };
const row: React.CSSProperties = { display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap' };
const noop = () => {};

export const Default = () => (
  <div style={col}>
    <Radio value="karta" checked label="Platba kartou online" onChange={noop} />
    <Radio value="prevod" label="Bankovní převod" onChange={noop} />
    <Radio value="dobirka" label="Dobírka" onChange={noop} />
  </div>
);

export const Sizes = () => (
  <div style={col}>
    <Radio value="sm" size="sm" checked label="Malý" onChange={noop} />
    <Radio value="md" size="md" checked label="Střední" onChange={noop} />
    <Radio value="lg" size="lg" checked label="Velký" onChange={noop} />
  </div>
);

export const States = () => (
  <div style={row}>
    <Radio value="a" label="Nevybráno" onChange={noop} />
    <Radio value="b" checked label="Vybráno" onChange={noop} />
    <Radio value="c" disabled label="Zakázáno" onChange={noop} />
    <Radio value="d" disabled checked label="Zakázáno a vybráno" onChange={noop} />
  </div>
);
