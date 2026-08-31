import React from 'react';
import { Tag } from '@smworks-cz/ui-kit';

const noop = () => {};
const row: React.CSSProperties = { display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' };

export const Basic = () => (
  <div style={row}>
    <Tag label="Nábytek" />
    <Tag label="Skladem" />
    <Tag label="Akce" />
    <Tag label="Doprava zdarma" />
  </div>
);

export const Removable = () => (
  <div style={row}>
    <Tag label="Praha" onRemove={noop} />
    <Tag label="Do 10 000 Kč" onRemove={noop} />
    <Tag label="Vyřízeno" onRemove={noop} />
  </div>
);

export const AsFilters = () => (
  <div style={{ display: 'grid', gap: 10, maxWidth: 420 }}>
    <div style={{ fontSize: 13, opacity: 0.6 }}>Aktivní filtry</div>
    <div style={row}>
      <Tag label="Kategorie: Kancelář" onRemove={noop} />
      <Tag label="Sklad: Zličín" onRemove={noop} />
      <Tag label="Stav: Vyřízeno" onRemove={noop} />
      <Tag label="Srpen 2026" onRemove={noop} />
    </div>
  </div>
);
