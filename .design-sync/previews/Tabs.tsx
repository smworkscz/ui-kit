import React from 'react';
import { Tabs, Tab, TabPanel } from '@smworks-cz/ui-kit';
import { ChartLine, Gear, ClockCounterClockwise } from '@phosphor-icons/react';

const noop = () => {};
const text: React.CSSProperties = { fontSize: 14, lineHeight: 1.6, margin: 0, opacity: 0.75 };

export const Underline = () => (
  <div style={{ maxWidth: 520 }}>
    <Tabs value="prehled" onChange={noop}>
      <Tab value="prehled" label="Přehled" />
      <Tab value="objednavky" label="Objednávky" />
      <Tab value="fakturace" label="Fakturace" />
      <TabPanel value="prehled">
        <p style={text}>Za srpen 128 objednávek v hodnotě 412 800 Kč.</p>
      </TabPanel>
      <TabPanel value="objednavky">
        <p style={text}>Seznam všech objednávek zákazníka.</p>
      </TabPanel>
    </Tabs>
  </div>
);

export const Pills = () => (
  <div style={{ maxWidth: 520 }}>
    <Tabs value="objednavky" onChange={noop} variant="pills">
      <Tab value="prehled" label="Přehled" />
      <Tab value="objednavky" label="Objednávky" />
      <Tab value="fakturace" label="Fakturace" />
      <TabPanel value="objednavky">
        <p style={text}>12 objednávek čeká na vyřízení, 3 jsou po splatnosti.</p>
      </TabPanel>
    </Tabs>
  </div>
);

export const Sizes = () => (
  <div style={{ display: 'grid', gap: 28, maxWidth: 520 }}>
    <Tabs value="prehled" onChange={noop} size="sm">
      <Tab value="prehled" label="Přehled" />
      <Tab value="nastaveni" label="Nastavení" />
      <Tab value="aktivita" label="Aktivita" />
    </Tabs>
    <Tabs value="prehled" onChange={noop} size="md">
      <Tab value="prehled" label="Přehled" />
      <Tab value="nastaveni" label="Nastavení" />
      <Tab value="aktivita" label="Aktivita" />
    </Tabs>
    <Tabs value="prehled" onChange={noop} size="lg">
      <Tab value="prehled" label="Přehled" />
      <Tab value="nastaveni" label="Nastavení" />
      <Tab value="aktivita" label="Aktivita" />
    </Tabs>
  </div>
);

export const FullWidth = () => (
  <div style={{ maxWidth: 520 }}>
    <Tabs value="nastaveni" onChange={noop} variant="pills" fullWidth>
      <Tab value="prehled" label="Přehled" />
      <Tab value="nastaveni" label="Nastavení" />
      <Tab value="aktivita" label="Aktivita" />
      <TabPanel value="nastaveni">
        <p style={text}>Notifikace jsou zapnuté pro všechny nové objednávky.</p>
      </TabPanel>
    </Tabs>
  </div>
);

export const WithIcons = () => (
  <div style={{ maxWidth: 520 }}>
    <Tabs value="prehled" onChange={noop}>
      <Tab value="prehled" label="Přehled" icon={<ChartLine size={16} />} />
      <Tab value="nastaveni" label="Nastavení" icon={<Gear size={16} />} />
      <Tab value="historie" label="Historie" icon={<ClockCounterClockwise size={16} />} />
      <TabPanel value="prehled">
        <p style={text}>Klíčové metriky za posledních 30 dní.</p>
      </TabPanel>
    </Tabs>
  </div>
);
