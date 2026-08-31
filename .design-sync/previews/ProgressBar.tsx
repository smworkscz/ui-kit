import React from 'react';
import { ProgressBar } from '@smworks-cz/ui-kit';

const box: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 20, width: 360 };

const thresholds = [
  { value: 0, variant: 'danger' as const },
  { value: 40, variant: 'warning' as const },
  { value: 75, variant: 'success' as const },
];

export const Basic = () => (
  <div style={box}>
    <ProgressBar value={68} label="Nahrávání souboru" size="md" />
  </div>
);

export const Variants = () => (
  <div style={box}>
    <ProgressBar value={45} variant="default" label="Zpracováno 45 %" />
    <ProgressBar value={100} variant="success" label="Import dokončen" />
    <ProgressBar value={82} variant="warning" label="Využití úložiště 82 %" />
    <ProgressBar value={96} variant="danger" label="Limit API téměř vyčerpán" />
  </div>
);

export const Sizes = () => (
  <div style={box}>
    <ProgressBar value={60} size="xs" label="xs" />
    <ProgressBar value={60} size="sm" label="sm" />
    <ProgressBar value={60} size="md" label="md" />
  </div>
);

export const Thresholds = () => (
  <div style={box}>
    <ProgressBar value={22} size="md" thresholds={thresholds} label="Splněno 22 %" />
    <ProgressBar value={58} size="md" thresholds={thresholds} label="Splněno 58 %" />
    <ProgressBar value={91} size="md" thresholds={thresholds} label="Splněno 91 %" />
  </div>
);

export const Striped = () => (
  <div style={box}>
    <ProgressBar value={72} size="md" variant="success" striped label="Synchronizace skladu" />
  </div>
);

export const Indeterminate = () => (
  <div style={box}>
    <ProgressBar value={0} indeterminate size="md" label="Načítání dat z ARES..." />
  </div>
);
