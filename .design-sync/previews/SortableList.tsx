import React from 'react';
import { SortableList, Tag } from '@smworks-cz/ui-kit';

// SortableList ships no row chrome — renderItem supplies the whole visual.
const noop = () => {};

const card: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 10,
  padding: '10px 12px',
  border: '1px solid rgba(0,0,0,0.09)',
  borderRadius: 10,
  background: 'rgba(0,0,0,0.02)',
  fontSize: 14,
};

const dot = (color: string): React.CSSProperties => ({
  width: 8,
  height: 8,
  borderRadius: '50%',
  backgroundColor: color,
  flexShrink: 0,
});

interface Priority {
  id: string;
  label: string;
  color: string;
}

const priorities: Priority[] = [
  { id: '1', label: 'Kritická', color: '#EF3838' },
  { id: '2', label: 'Vysoká', color: '#FC4F00' },
  { id: '3', label: 'Střední', color: '#2196F3' },
  { id: '4', label: 'Nízká', color: '#00A205' },
  { id: '5', label: 'Žádná', color: '#888888' },
];

export const Basic = () => (
  <div style={{ maxWidth: 340 }}>
    <SortableList
      items={priorities}
      keyExtractor={(p: Priority) => p.id}
      onReorder={noop}
      gap={6}
      renderItem={(p: Priority) => (
        <div style={card}>
          <span style={dot(p.color)} />
          <span style={{ flex: 1 }}>{p.label}</span>
        </div>
      )}
    />
  </div>
);

interface Column {
  id: string;
  label: string;
  type: string;
}

const columns: Column[] = [
  { id: 'cislo', label: 'Číslo objednávky', type: 'Text' },
  { id: 'zakaznik', label: 'Zákazník', type: 'Text' },
  { id: 'castka', label: 'Částka', type: 'Měna' },
  { id: 'stav', label: 'Stav', type: 'Výběr' },
  { id: 'datum', label: 'Datum vytvoření', type: 'Datum' },
];

export const ExplicitHandle = () => (
  <div style={{ maxWidth: 360 }}>
    <div style={{ fontSize: 12, opacity: 0.5, marginBottom: 8 }}>
      Pořadí sloupců v tabulce
    </div>
    <SortableList
      items={columns}
      keyExtractor={(c: Column) => c.id}
      onReorder={noop}
      handle="explicit"
      gap={6}
      renderItem={(c: Column, dragHandle: React.ReactNode) => (
        <div style={card}>
          {dragHandle}
          <span style={{ flex: 1 }}>{c.label}</span>
          <Tag label={c.type} />
        </div>
      )}
    />
  </div>
);

interface Stage {
  id: string;
  label: string;
}

const stages: Stage[] = [
  { id: 'a', label: 'Poptávka' },
  { id: 'b', label: 'Nabídka' },
  { id: 'c', label: 'Realizace' },
  { id: 'd', label: 'Fakturace' },
];

export const Horizontal = () => (
  <div style={{ maxWidth: 460 }}>
    <div style={{ fontSize: 12, opacity: 0.5, marginBottom: 8 }}>Fáze zakázky</div>
    <SortableList
      items={stages}
      keyExtractor={(s: Stage) => s.id}
      onReorder={noop}
      direction="horizontal"
      handle="explicit"
      gap={8}
      renderItem={(s: Stage, dragHandle: React.ReactNode) => (
        <div style={{ ...card, padding: '8px 10px', whiteSpace: 'nowrap' }}>
          {dragHandle}
          <span>{s.label}</span>
        </div>
      )}
    />
  </div>
);

export const Disabled = () => (
  <div style={{ maxWidth: 340, opacity: 0.55 }}>
    <div style={{ fontSize: 12, opacity: 0.7, marginBottom: 8 }}>
      Uzamčeno — pořadí určuje šablona
    </div>
    <SortableList
      items={priorities.slice(0, 4)}
      keyExtractor={(p: Priority) => p.id}
      onReorder={noop}
      disabled
      gap={6}
      renderItem={(p: Priority) => (
        <div style={card}>
          <span style={dot(p.color)} />
          <span style={{ flex: 1 }}>{p.label}</span>
        </div>
      )}
    />
  </div>
);
