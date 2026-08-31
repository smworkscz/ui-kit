import React from 'react';
import { SegmentedControl } from '@smworks-cz/ui-kit';
import { List, GridFour, Table, Sun, Moon, Desktop } from '@phosphor-icons/react';

const col: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start' };
const noop = () => {};

export const Default = () => (
  <div style={col}>
    <SegmentedControl data={['Seznam', 'Mřížka', 'Tabulka']} value="Seznam" onChange={noop} />
    <SegmentedControl
      data={[
        { value: 'week', label: 'Týden' },
        { value: 'month', label: 'Měsíc' },
        { value: 'year', label: 'Rok' },
      ]}
      value="month"
      onChange={noop}
    />
  </div>
);

export const Sizes = () => (
  <div style={col}>
    <SegmentedControl size="sm" data={['Den', 'Týden', 'Měsíc']} value="Týden" onChange={noop} />
    <SegmentedControl size="md" data={['Den', 'Týden', 'Měsíc']} value="Týden" onChange={noop} />
    <SegmentedControl size="lg" data={['Den', 'Týden', 'Měsíc']} value="Týden" onChange={noop} />
  </div>
);

export const WithIcons = () => (
  <div style={col}>
    <SegmentedControl
      data={[
        { value: 'list', icon: <List size={16} /> },
        { value: 'grid', icon: <GridFour size={16} /> },
        { value: 'table', icon: <Table size={16} /> },
      ]}
      value="grid"
      onChange={noop}
    />
    <SegmentedControl
      data={[
        { value: 'light', label: 'Světlý', icon: <Sun size={14} /> },
        { value: 'dark', label: 'Tmavý', icon: <Moon size={14} /> },
        { value: 'system', label: 'Systém', icon: <Desktop size={14} /> },
      ]}
      value="dark"
      onChange={noop}
    />
  </div>
);

export const States = () => (
  <div style={col}>
    <SegmentedControl
      data={[
        { value: 'free', label: 'Zdarma' },
        { value: 'pro', label: 'Pro' },
        { value: 'enterprise', label: 'Enterprise', disabled: true },
      ]}
      value="pro"
      onChange={noop}
    />
    <SegmentedControl data={['Aktivní', 'Archiv']} value="Aktivní" onChange={noop} disabled />
  </div>
);

export const FullWidth = () => (
  <div style={{ width: 380 }}>
    <SegmentedControl data={['Přehled', 'Objednávky', 'Faktury']} value="Objednávky" onChange={noop} fullWidth />
  </div>
);
