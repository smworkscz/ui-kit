import React from 'react';
import { AreaChart } from '@smworks-cz/ui-kit';

const months = ['Led', 'Úno', 'Bře', 'Dub', 'Kvě', 'Čvn', 'Čvc', 'Srp', 'Zář'];
const frame: React.CSSProperties = { width: '100%', maxWidth: 520 };
const cs = (v: number) => v.toLocaleString('cs-CZ');

export const Basic = () => (
  <div style={frame}>
    <AreaChart
      animate={false}
      height={240}
      categories={months}
      valueFormat={cs}
      series={[{ name: 'Tržby (tis. Kč)', data: [340, 395, 372, 448, 510, 486, 574, 612, 660] }]}
      ariaLabel="Vývoj tržeb po měsících"
    />
  </div>
);

export const MultiSeries = () => (
  <div style={frame}>
    <AreaChart
      animate={false}
      height={240}
      fillOpacity={0.22}
      categories={months}
      valueFormat={cs}
      series={[
        { name: 'Organická návštěvnost', data: [820, 940, 905, 1120, 1280, 1210, 1460, 1590, 1680] },
        { name: 'Placená návštěvnost', data: [310, 420, 380, 460, 540, 505, 610, 580, 640] },
      ]}
      ariaLabel="Návštěvnost e-shopu podle zdroje"
    />
  </div>
);

export const Minimal = () => (
  <div style={{ ...frame, maxWidth: 360 }}>
    <div
      style={{
        border: '1px solid rgba(0,0,0,0.08)',
        borderRadius: 12,
        padding: '16px 20px 8px',
      }}
    >
      <div
        style={{
          fontFamily: "'Zalando Sans Expanded', sans-serif",
          fontSize: 11,
          textTransform: 'uppercase',
          letterSpacing: '0.03em',
          color: '#888888',
        }}
      >
        Zůstatek na účtu
      </div>
      <div style={{ fontFamily: "'Zalando Sans', sans-serif", fontSize: 24, fontWeight: 600, margin: '4px 0 8px' }}>
        1 284 900 Kč
      </div>
      <AreaChart
        animate={false}
        height={110}
        showGrid={false}
        showXAxis={false}
        showYAxis={false}
        showDots={false}
        strokeWidth={2.5}
        fillOpacity={0.2}
        margin={{ top: 4, right: 0, bottom: 4, left: 0 }}
        categories={months}
        series={[{ name: 'Zůstatek', data: [612, 704, 668, 790, 845, 812, 968, 1105, 1285], color: '#00A205' }]}
        ariaLabel="Vývoj zůstatku"
      />
    </div>
  </div>
);
