import React from 'react';
import { LineChart } from '@smworks-cz/ui-kit';

const months = ['Led', 'Úno', 'Bře', 'Dub', 'Kvě', 'Čvn', 'Čvc', 'Srp'];
const days = ['Po', 'Út', 'St', 'Čt', 'Pá', 'So', 'Ne'];

// Charts measure their container, so a frame with maxWidth keeps the story
// legible in a wide card and lets it shrink into a narrow grid cell.
const frame: React.CSSProperties = { width: '100%', maxWidth: 520 };

// animate={false} is required in a still: the draw-in animates
// stroke-dashoffset 1 -> 0 over 600ms and the capture fires before it ends.
const cs = (v: number) => v.toLocaleString('cs-CZ');

export const Basic = () => (
  <div style={frame}>
    <LineChart
      animate={false}
      height={240}
      categories={months}
      valueFormat={cs}
      series={[{ name: 'Tržby (tis. Kč)', data: [412, 468, 445, 530, 612, 578, 690, 725] }]}
      ariaLabel="Vývoj tržeb po měsících"
    />
  </div>
);

export const MultiSeries = () => (
  <div style={frame}>
    <LineChart
      animate={false}
      height={240}
      categories={months}
      valueFormat={cs}
      series={[
        { name: 'Návštěvy', data: [1240, 1580, 1490, 1720, 2050, 1980, 2340, 2510] },
        { name: 'Objednávky', data: [180, 240, 210, 290, 350, 320, 410, 460] },
      ]}
      ariaLabel="Návštěvy a objednávky po měsících"
    />
  </div>
);

export const LinearCurve = () => (
  <div style={frame}>
    <LineChart
      animate={false}
      height={240}
      curve="linear"
      showDots={false}
      legend="bottom"
      categories={days}
      valueFormat={cs}
      series={[
        { name: 'Sklad Praha', data: [82, 91, 78, 96, 104, 61, 47] },
        { name: 'Sklad Brno', data: [54, 62, 58, 71, 77, 40, 33] },
        { name: 'Sklad Ostrava', data: [31, 38, 35, 42, 48, 26, 19] },
      ]}
      ariaLabel="Expedované zásilky podle skladu"
    />
  </div>
);
