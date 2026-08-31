import React from 'react';
import { Slider } from '@smworks-cz/ui-kit';

const col: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 28, width: 320 };
const noop = () => {};

export const Default = () => (
  <div style={col}>
    <Slider label="Hlasitost upozornění" value={65} onChange={noop} showValue />
  </div>
);

export const Range = () => (
  <div style={col}>
    <Slider label="Cenové rozpětí (Kč)" value={[1200, 4800]} min={0} max={10000} step={100} range onChange={noop} showValue />
  </div>
);

export const Sizes = () => (
  <div style={col}>
    <Slider label="Malý" size="sm" value={25} onChange={noop} showValue />
    <Slider label="Střední" size="md" value={50} onChange={noop} showValue />
    <Slider label="Velký" size="lg" value={80} onChange={noop} showValue />
  </div>
);

export const States = () => (
  <div style={col}>
    <Slider label="Kvalita exportu" value={70} onChange={noop} showValue />
    <Slider label="Uzamčeno tarifem" value={30} disabled onChange={noop} showValue />
  </div>
);
