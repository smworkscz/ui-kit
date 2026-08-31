import React from 'react';
import { BarChart } from '@smworks-cz/ui-kit';

const quarters = ['1. Q', '2. Q', '3. Q', '4. Q'];
const frame: React.CSSProperties = { width: '100%', maxWidth: 520 };
const cs = (v: number) => v.toLocaleString('cs-CZ');

export const Basic = () => (
  <div style={frame}>
    <BarChart
      animate={false}
      height={240}
      showValues
      categories={quarters}
      valueFormat={cs}
      series={[{ name: 'Tržby (tis. Kč)', data: [1240, 1680, 1455, 2310] }]}
      ariaLabel="Tržby po čtvrtletích"
    />
  </div>
);

export const Grouped = () => (
  <div style={frame}>
    <BarChart
      animate={false}
      height={240}
      categories={quarters}
      valueFormat={cs}
      series={[
        { name: 'E-shop', data: [820, 1105, 940, 1520] },
        { name: 'Prodejny', data: [420, 575, 515, 790] },
      ]}
      ariaLabel="Tržby podle kanálu a čtvrtletí"
    />
  </div>
);

export const Stacked = () => (
  <div style={frame}>
    <BarChart
      animate={false}
      stacked
      height={240}
      categories={['Led', 'Úno', 'Bře', 'Dub', 'Kvě', 'Čvn']}
      valueFormat={cs}
      series={[
        { name: 'Vyřízeno', data: [180, 210, 195, 240, 265, 288] },
        { name: 'Čeká na platbu', data: [42, 38, 51, 44, 39, 47] },
        { name: 'Stornováno', data: [12, 9, 15, 11, 8, 13] },
      ]}
      ariaLabel="Objednávky podle stavu"
    />
  </div>
);

export const Horizontal = () => (
  <div style={frame}>
    <BarChart
      animate={false}
      orientation="horizontal"
      height={240}
      barRadius={5}
      categories={['Praha', 'Brno', 'Ostrava', 'Plzeň', 'Olomouc']}
      valueFormat={cs}
      series={[{ name: 'Doručené zásilky', data: [3240, 2110, 1580, 940, 720] }]}
      ariaLabel="Doručené zásilky podle města"
    />
  </div>
);
