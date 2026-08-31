import React from 'react';
import { Tabs, Tab, TabPanel } from '@smworks-cz/ui-kit';
import { Package, Receipt, Truck } from '@phosphor-icons/react';

const noop = () => {};
const text: React.CSSProperties = { fontSize: 14, lineHeight: 1.6, margin: 0, opacity: 0.75 };

export const InTabs = () => (
  <div style={{ maxWidth: 520 }}>
    <Tabs value="polozky" onChange={noop}>
      <Tab value="polozky" label="Položky" />
      <Tab value="doprava" label="Doprava" />
      <Tab value="platba" label="Platba" />
      <TabPanel value="polozky">
        <p style={text}>Objednávka OBJ-2481 obsahuje 4 položky.</p>
      </TabPanel>
    </Tabs>
  </div>
);

export const WithIcon = () => (
  <div style={{ maxWidth: 520 }}>
    <Tabs value="doprava" onChange={noop} variant="pills">
      <Tab value="polozky" label="Položky" icon={<Package size={16} />} />
      <Tab value="doprava" label="Doprava" icon={<Truck size={16} />} />
      <Tab value="platba" label="Platba" icon={<Receipt size={16} />} />
      <TabPanel value="doprava">
        <p style={text}>PPL, doručení 3. září 2026, sledovací číslo 04812993110.</p>
      </TabPanel>
    </Tabs>
  </div>
);

export const Disabled = () => (
  <div style={{ maxWidth: 520 }}>
    <Tabs value="polozky" onChange={noop}>
      <Tab value="polozky" label="Položky" />
      <Tab value="doprava" label="Doprava" />
      <Tab value="fakturace" label="Fakturace" disabled />
      <TabPanel value="polozky">
        <p style={text}>4 položky, celkem 12 400 Kč. Fakturaci lze otevřít až po expedici.</p>
      </TabPanel>
    </Tabs>
  </div>
);
