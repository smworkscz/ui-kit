import React from 'react';
import { DonutChart } from '@smworks-cz/ui-kit';

const statuses = [
  { label: 'Vyřízeno', value: 1284, color: '#00A205' },
  { label: 'Zpracovává se', value: 412, color: '#FC4F00' },
  { label: 'Čeká', value: 236, color: '#F5A623' },
  { label: 'Stornováno', value: 88, color: '#EF3838' },
];

const segments = [
  { label: 'Firmy', value: 46 },
  { label: 'Živnostníci', value: 31 },
  { label: 'Spotřebitelé', value: 23 },
];

const cs = (v: number) => v.toLocaleString('cs-CZ');

export const Basic = () => (
  <DonutChart
    animate={false}
    size={190}
    data={statuses}
    valueFormat={cs}
    ariaLabel="Objednávky podle stavu"
    centerLabel={
      <div style={{ fontFamily: "'Zalando Sans Expanded', sans-serif" }}>
        <div style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.1 }}>2 020</div>
        <div style={{ fontSize: 11, opacity: 0.6 }}>objednávek</div>
      </div>
    }
  />
);

export const WithLabels = () => (
  <DonutChart
    animate={false}
    size={190}
    showLabels
    padAngle={2}
    legend="bottom"
    data={segments}
    valueFormat={(v) => `${v} %`}
    ariaLabel="Podíl zákaznických segmentů"
  />
);

export const Thin = () => (
  <DonutChart
    animate={false}
    size={190}
    innerRatio={0.82}
    padAngle={2}
    data={statuses}
    valueFormat={cs}
    ariaLabel="Objednávky podle stavu, tenký prstenec"
    centerLabel={
      <div style={{ fontFamily: "'Zalando Sans Expanded', sans-serif" }}>
        <div style={{ fontSize: 26, fontWeight: 700, lineHeight: 1.1, color: '#00A205' }}>64 %</div>
        <div style={{ fontSize: 11, opacity: 0.6 }}>vyřízeno</div>
      </div>
    }
  />
);
