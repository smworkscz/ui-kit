import React from 'react';
import { Sparkline, Stat, Table } from '@smworks-cz/ui-kit';

// Sparkline defaults to 100x32 and animates its stroke in over 600ms; a still
// needs an explicit size and animate={false} or the card looks empty.
const trzby = [412, 468, 445, 530, 612, 578, 690, 725, 704, 812];
const objednavky = [180, 240, 210, 290, 350, 320, 410, 460, 442, 508];
const reklamace = [24, 19, 27, 22, 31, 18, 15, 20, 14, 11];

const caption: React.CSSProperties = {
  fontFamily: "'Zalando Sans Expanded', sans-serif",
  fontSize: 11,
  textTransform: 'uppercase',
  letterSpacing: '0.03em',
  color: '#888888',
  marginBottom: 6,
};

export const Types = () => (
  <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
    <div>
      <div style={caption}>Line</div>
      <Sparkline animate={false} data={trzby} width={160} height={44} showLastDot />
    </div>
    <div>
      <div style={caption}>Area</div>
      <Sparkline animate={false} data={objednavky} width={160} height={44} type="area" color="#00A205" showLastDot />
    </div>
    <div>
      <div style={caption}>Bar</div>
      <Sparkline animate={false} data={reklamace} width={160} height={44} type="bar" color="#2D7FF9" />
    </div>
  </div>
);

export const InStatCards = () => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
      gap: 12,
      width: '100%',
      maxWidth: 720,
    }}
  >
    <Stat
      label="Tržby za měsíc"
      value="812 400 Kč"
      change={15.3}
      trend="up"
      helper={<Sparkline animate={false} data={trzby} width={140} height={32} type="area" showLastDot />}
    />
    <Stat
      label="Objednávky"
      value="508"
      change={9.8}
      trend="up"
      helper={<Sparkline animate={false} data={objednavky} width={140} height={32} type="area" color="#00A205" showLastDot />}
    />
    <Stat
      label="Reklamace"
      value="11"
      change={-21.4}
      trend="down"
      helper={<Sparkline animate={false} data={reklamace} width={140} height={32} type="bar" color="#2D7FF9" />}
    />
  </div>
);

const rows = [
  { produkt: 'Vrtačka Narex EVP 13', prodeje: '412 ks', trend: [18, 24, 21, 29, 27, 35, 41], color: '#00A205', delta: '+18,4 %' },
  { produkt: 'Aku šroubovák Bosch', prodeje: '298 ks', trend: [31, 28, 30, 24, 26, 22, 19], color: '#EF3838', delta: '-12,1 %' },
  { produkt: 'Sada klíčů Tona 24 ks', prodeje: '187 ks', trend: [12, 15, 14, 17, 16, 19, 22], color: '#00A205', delta: '+9,7 %' },
  { produkt: 'Úhlová bruska Makita', prodeje: '154 ks', trend: [22, 20, 23, 21, 24, 23, 25], color: '#FC4F00', delta: '+2,3 %' },
];

const columns = [
  { key: 'produkt', header: 'Produkt' },
  { key: 'prodeje', header: 'Prodeje', width: 100 },
  {
    key: 'trend',
    header: 'Trend 7 dní',
    width: 130,
    render: (_v: number[], row: any) => (
      <Sparkline animate={false} data={row.trend} width={100} height={26} color={row.color} showLastDot />
    ),
  },
  {
    key: 'delta',
    header: 'Změna',
    width: 90,
    render: (v: string, row: any) => (
      <span style={{ color: row.color, fontWeight: 600 }}>{v}</span>
    ),
  },
];

export const InTableRows = () => (
  <div style={{ width: '100%', maxWidth: 620 }}>
    <Table columns={columns} data={rows} />
  </div>
);
