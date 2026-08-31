import React from 'react';
import { DragList } from '@smworks-cz/ui-kit';
import type { DragListItem } from '@smworks-cz/ui-kit';
import { Folder, FileCode, FileText, Image, DotsSixVertical } from '@phosphor-icons/react';

const noop = () => {};
const wrap: React.CSSProperties = { maxWidth: 380 };

const steps: DragListItem[] = [
  { id: 'prijeti', label: 'Přijetí objednávky' },
  { id: 'sklad', label: 'Kontrola skladu' },
  { id: 'baleni', label: 'Zabalení zásilky' },
  { id: 'predani', label: 'Předání dopravci' },
];

export const Basic = () => (
  <div style={wrap}>
    <DragList items={steps} onReorder={noop} />
  </div>
);

const assets: DragListItem[] = [
  { id: 'brief', label: 'Brief kampaně.docx', icon: <FileText size={16} /> },
  { id: 'banner', label: 'Banner 1200x628.png', icon: <Image size={16} /> },
  { id: 'landing', label: 'LandingPage.tsx', icon: <FileCode size={16} /> },
  { id: 'podklady', label: 'Tiskové podklady', icon: <Folder size={16} weight="fill" /> },
];

export const WithIcons = () => (
  <div style={wrap}>
    <DragList items={assets} onReorder={noop} />
  </div>
);

const tree: DragListItem[] = [
  {
    id: 'src',
    label: 'src',
    icon: <Folder size={16} weight="fill" />,
    expanded: true,
    children: [
      {
        id: 'components',
        label: 'components',
        icon: <Folder size={16} weight="fill" />,
        expanded: true,
        children: [
          { id: 'button', label: 'Button.tsx', icon: <FileCode size={16} /> },
          { id: 'splitter', label: 'Splitter.tsx', icon: <FileCode size={16} /> },
        ],
      },
      { id: 'index', label: 'index.ts', icon: <FileCode size={16} /> },
    ],
  },
  { id: 'readme', label: 'README.md', icon: <FileText size={16} /> },
];

export const Tree = () => (
  <div style={wrap}>
    <DragList items={tree} onReorder={noop} allowNesting maxDepth={4} />
  </div>
);

const priorityColors: Record<string, string> = {
  vysoká: '#EF3838',
  střední: '#FC4F00',
  nízká: '#888888',
};

const tasks: DragListItem[] = [
  { id: '1', label: 'Revize návrhu ceníku', data: { priority: 'vysoká' } },
  { id: '2', label: 'Oprava exportu faktur', data: { priority: 'střední' } },
  { id: '3', label: 'Doplnit dokumentaci API', data: { priority: 'nízká' } },
  { id: '4', label: 'Nasazení verze 1.6', data: { priority: 'vysoká' } },
];

export const CustomItem = () => (
  <div style={wrap}>
    <DragList
      items={tasks}
      onReorder={noop}
      dragMode="handle"
      renderItem={(item, { handleProps }) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1 }}>
          <span {...handleProps} style={{ ...handleProps.style, display: 'inline-flex', padding: 2 }}>
            <DotsSixVertical size={16} weight="bold" style={{ opacity: 0.4 }} />
          </span>
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              flexShrink: 0,
              backgroundColor: priorityColors[item.data?.priority] ?? '#888888',
            }}
          />
          <span style={{ flex: 1, fontSize: 14 }}>{item.label}</span>
          <span style={{ fontSize: 11, opacity: 0.45, textTransform: 'uppercase' }}>
            {item.data?.priority}
          </span>
        </div>
      )}
    />
  </div>
);

export const Empty = () => (
  <div style={wrap}>
    <DragList items={[]} onReorder={noop} />
  </div>
);
