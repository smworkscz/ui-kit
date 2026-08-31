import React from 'react';
import { TagItem } from '@smworks-cz/ui-kit';

const noop = () => {};
const list: React.CSSProperties = { display: 'grid', gap: 8, maxWidth: 420 };

export const Basic = () => (
  <div style={list}>
    <TagItem label="Domovská stránka" onEdit={noop} onDelete={noop} />
    <TagItem label="Blog" onEdit={noop} onDelete={noop} />
    <TagItem label="Kontakty" onEdit={noop} onDelete={noop} />
  </div>
);

export const AllActions = () => (
  <div style={list}>
    <TagItem label="Kancelářský nábytek" onFilter={noop} onEdit={noop} onDelete={noop} />
    <TagItem label="Osvětlení" onFilter={noop} onEdit={noop} onDelete={noop} />
    <TagItem label="Doplňky a příslušenství" onFilter={noop} onEdit={noop} onDelete={noop} />
  </div>
);

export const ReadOnly = () => (
  <div style={list}>
    <TagItem label="Archivované kategorie" showActions={false} />
    <TagItem label="Sezónní výprodej 2025" showActions={false} />
    <TagItem label="Zrušená akce" showActions={false} />
  </div>
);

export const PartialActions = () => (
  <div style={list}>
    <TagItem label="Pouze filtrování" onFilter={noop} />
    <TagItem label="Pouze úprava" onEdit={noop} />
    <TagItem label="Úprava a smazání" onEdit={noop} onDelete={noop} />
  </div>
);
