import React from 'react';
import { ProgressCircle } from '@smworks-cz/ui-kit';

const row: React.CSSProperties = { display: 'flex', gap: 32, alignItems: 'flex-end', flexWrap: 'wrap' };

const thresholds = [
  { value: 0, variant: 'danger' as const },
  { value: 40, variant: 'warning' as const },
  { value: 75, variant: 'success' as const },
];

export const Basic = () => (
  <ProgressCircle value={72} size={96} thickness={8} showValue label="Splněno" />
);

export const Variants = () => (
  <div style={row}>
    <ProgressCircle value={25} size={72} thickness={6} showValue variant="default" label="Výchozí" />
    <ProgressCircle value={100} size={72} thickness={6} showValue variant="success" label="Hotovo" />
    <ProgressCircle value={78} size={72} thickness={6} showValue variant="warning" label="Úložiště" />
    <ProgressCircle value={94} size={72} thickness={6} showValue variant="danger" label="Limit API" />
  </div>
);

export const Sizes = () => (
  <div style={row}>
    <ProgressCircle value={60} size={40} thickness={4} showValue />
    <ProgressCircle value={60} size={64} thickness={5} showValue />
    <ProgressCircle value={60} size={96} thickness={8} showValue />
  </div>
);

export const Thresholds = () => (
  <div style={row}>
    <ProgressCircle value={18} size={72} thickness={6} showValue thresholds={thresholds} label="Nízká" />
    <ProgressCircle value={55} size={72} thickness={6} showValue thresholds={thresholds} label="Střední" />
    <ProgressCircle value={88} size={72} thickness={6} showValue thresholds={thresholds} label="Vysoká" />
  </div>
);

export const CustomValue = () => (
  <div style={row}>
    <ProgressCircle
      value={17}
      max={24}
      size={96}
      thickness={8}
      variant="warning"
      valueLabel={(v, m) => `${v}/${m}`}
      label="Licence"
    />
    <ProgressCircle
      value={42}
      max={60}
      size={96}
      thickness={8}
      valueLabel={(v) => `${v} min`}
      label="Zbývá"
    />
  </div>
);
