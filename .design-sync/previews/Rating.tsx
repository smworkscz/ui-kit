import React from 'react';
import { Rating } from '@smworks-cz/ui-kit';

const col: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 20 };
const noop = () => {};

export const Default = () => (
  <Rating label="Vaše hodnocení" value={4} onChange={noop} />
);

export const Sizes = () => (
  <div style={col}>
    <Rating label="Malé" size="sm" value={3} onChange={noop} />
    <Rating label="Střední" size="md" value={4} onChange={noop} />
    <Rating label="Velké" size="lg" value={5} onChange={noop} />
  </div>
);

export const ReadOnly = () => (
  <div style={col}>
    <Rating label="Průměrné hodnocení obchodu" value={4} readOnly />
    <Rating label="Spolehlivost doručení" value={5} readOnly size="sm" />
    <Rating label="Kvalita zpracování (z 10)" value={7} max={10} readOnly size="sm" />
  </div>
);
