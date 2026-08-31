import React from 'react';
import { Spinner, Card } from '@smworks-cz/ui-kit';

const row: React.CSSProperties = { display: 'flex', gap: 32, alignItems: 'center', flexWrap: 'wrap' };
const caption: React.CSSProperties = { fontFamily: "'Zalando Sans', sans-serif", fontSize: 13, color: '#333' };

export const Basic = () => (
  <div style={{ ...row, gap: 12 }}>
    <Spinner size="md" color="#FC4F00" label="Načítání objednávek" />
    <span style={caption}>Načítáme objednávky…</span>
  </div>
);

export const Sizes = () => (
  <div style={row}>
    <Spinner size="sm" />
    <Spinner size="md" />
    <Spinner size="lg" />
    <Spinner size={64} />
  </div>
);

export const Colors = () => (
  <div style={row}>
    <Spinner size="lg" color="#FC4F00" label="Zpracování" />
    <Spinner size="lg" color="#00A205" label="Synchronizace" />
    <Spinner size="lg" color="#EF3838" label="Opakování" />
  </div>
);

export const InCard = () => (
  <div style={{ width: 360 }}>
    <Card bordered title="Přehled objednávek" subtitle="Květen 2026">
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, padding: '24px 0' }}>
        <Spinner size="lg" color="#FC4F00" label="Načítání dat" />
        <span style={caption}>Načítáme data z ARES…</span>
      </div>
    </Card>
  </div>
);
