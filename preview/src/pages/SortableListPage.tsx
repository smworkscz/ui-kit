import React, { useState } from 'react';
import { SortableList } from '../../../src';
import { DotsSixVertical } from '@phosphor-icons/react';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable, VariantShowcase } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

interface PriorityItem {
  id: string;
  label: string;
  color: string;
}

const initialItems: PriorityItem[] = [
  { id: '1', label: 'Kritická', color: '#EF3838' },
  { id: '2', label: 'Vysoká', color: '#F5A623' },
  { id: '3', label: 'Střední', color: '#2196F3' },
  { id: '4', label: 'Nízká', color: '#00A205' },
  { id: '5', label: 'Žádná', color: '#888888' },
];

const controls: PlaygroundControl[] = [
  { type: 'select', prop: 'handle', label: 'Handle', options: ['whole', 'explicit'], defaultValue: 'whole' },
];

const propDefs: PropDef[] = [
  { name: 'items', type: 'T[]', required: true, description: 'Datové položky.' },
  { name: 'keyExtractor', type: '(item: T) => string | number', required: true, description: 'Stabilní klíč položky pro React a sledování tažení.' },
  { name: 'renderItem', type: '(item: T, dragHandle: ReactNode) => ReactNode', required: true, description: 'Render položky. dragHandle je uzel, který lze umístit kamkoli.' },
  { name: 'onReorder', type: '(newOrder: T[]) => void', required: true, description: 'Po dokončení tažení nové pořadí celého pole.' },
  { name: 'direction', type: "'vertical' | 'horizontal'", defaultValue: "'vertical'", description: 'Osa řazení.' },
  { name: 'handle', type: "'whole' | 'explicit'", defaultValue: "'whole'", description: 'whole = tažení celé položky; explicit = jen za dragHandle.' },
  { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Vypne tažení.' },
  { name: 'gap', type: 'number | string', description: 'Mezera mezi položkami.' },
  { name: 'style', type: 'CSSProperties', description: 'Další inline styly.' },
  { name: 'className', type: 'string', description: 'Dodatečná CSS třída.' },
];

const SortableListDemo: React.FC<{ handle: string }> = ({ handle }) => {
  const [items, setItems] = useState<PriorityItem[]>(initialItems);

  return (
    <div style={{ width: 340 }}>
      <SortableList
        items={items}
        keyExtractor={(item) => item.id}
        handle={handle as any}
        onReorder={setItems}
        renderItem={(item, dragHandle) => (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1 }}>
            {handle === 'explicit' && dragHandle}
            <span style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: item.color,
              flexShrink: 0,
            }} />
            <span style={{ flex: 1, fontSize: 14 }}>{item.label}</span>
            {handle === 'explicit' && (
              <DotsSixVertical size={16} weight="bold" style={{ opacity: 0.4 }} />
            )}
          </div>
        )}
      />
    </div>
  );
};

export const SortableListPage: React.FC = () => (
  <PageLayout>
    <H1>SortableList</H1>
    <Paragraph large>
      Obecný řaditelný seznam s drag & drop. Podporuje vertikální
      i horizontální směr a volitelný explicitní drag handle.
    </Paragraph>

    <Playground
      controls={controls}
      render={(props) => <SortableListDemo handle={props.handle} />}
    />

    <H2>Varianty</H2>
    <VariantShowcase label="Základní seznam priorit">
      <SortableListDemo handle="whole" />
    </VariantShowcase>

    <H2>Props</H2>
    <PropsTable props={propDefs} />
  </PageLayout>
);
