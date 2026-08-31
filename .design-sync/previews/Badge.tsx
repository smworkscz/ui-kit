import React from 'react';
import { Badge } from '@smworks-cz/ui-kit';

const row: React.CSSProperties = { display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' };

export const Variants = () => (
  <div style={row}>
    <Badge label="Novinka" />
    <Badge label="Schváleno" variant="success" />
    <Badge label="Ke kontrole" variant="info" />
    <Badge label="Po splatnosti" variant="warning" />
    <Badge label="Zamítnuto" variant="danger" />
  </div>
);

export const CustomColor = () => (
  <div style={row}>
    <Badge label="Premium" color="#9C27B0" />
    <Badge label="Archiv" color="#5A6472" />
    <Badge label="Beta" color="#2D7FF9" />
  </div>
);

export const InList = () => (
  <div style={{ display: 'grid', gap: 12, maxWidth: 420 }}>
    {[
      { code: 'OBJ-2481', label: 'Vyřízeno', variant: 'success' as const },
      { code: 'OBJ-2480', label: 'Čeká', variant: 'warning' as const },
      { code: 'OBJ-2479', label: 'Stornováno', variant: 'danger' as const },
    ].map((r) => (
      <div key={r.code} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <span style={{ fontSize: 14 }}>{r.code}</span>
        <Badge label={r.label} variant={r.variant} />
      </div>
    ))}
  </div>
);
