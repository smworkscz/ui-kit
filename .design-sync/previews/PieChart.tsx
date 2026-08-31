import React from 'react';
import { PieChart } from '@smworks-cz/ui-kit';

const payments = [
  { label: 'Kartou', value: 4820 },
  { label: 'Převodem', value: 2140 },
  { label: 'Dobírka', value: 1180 },
  { label: 'Hotově', value: 610 },
];

const channels = [
  { label: 'E-shop', value: 58 },
  { label: 'Prodejny', value: 24 },
  { label: 'Velkoobchod', value: 12 },
  { label: 'Marketplace', value: 6 },
];

const cs = (v: number) => v.toLocaleString('cs-CZ');

export const Basic = () => (
  <PieChart
    animate={false}
    size={190}
    data={payments}
    valueFormat={cs}
    ariaLabel="Objednávky podle způsobu platby"
  />
);

export const WithLabels = () => (
  <PieChart
    animate={false}
    size={190}
    showLabels
    padAngle={1.5}
    data={payments}
    valueFormat={cs}
    ariaLabel="Podíl způsobů platby v procentech"
  />
);

export const LegendBottom = () => (
  <PieChart
    animate={false}
    size={190}
    legend="bottom"
    showLabels
    data={channels}
    valueFormat={(v) => `${v} %`}
    ariaLabel="Podíl prodejních kanálů"
  />
);
