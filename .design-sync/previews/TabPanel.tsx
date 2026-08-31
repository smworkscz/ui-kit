import React from 'react';
import { Tabs, Tab, TabPanel, Table, Badge } from '@smworks-cz/ui-kit';

const noop = () => {};
const text: React.CSSProperties = { fontSize: 14, lineHeight: 1.6, margin: 0, opacity: 0.75 };

export const InTabs = () => (
  <div style={{ maxWidth: 520 }}>
    <Tabs value="popis" onChange={noop}>
      <Tab value="popis" label="Popis" />
      <Tab value="parametry" label="Parametry" />
      <TabPanel value="popis">
        <p style={text}>
          Hliníkový profil 40 x 40 mm, eloxovaný povrch, délka 3 000 mm.
          Vhodný pro stavbu rámů a konstrukcí.
        </p>
      </TabPanel>
      <TabPanel value="parametry">
        <p style={text}>Materiál AL 6060 T66, hmotnost 1,52 kg/m.</p>
      </TabPanel>
    </Tabs>
  </div>
);

export const RichContent = () => (
  <div style={{ maxWidth: 640 }}>
    <Tabs value="objednavky" onChange={noop} variant="pills">
      <Tab value="objednavky" label="Objednávky" />
      <Tab value="kontakty" label="Kontakty" />
      <TabPanel value="objednavky">
        <Table
          columns={[
            { key: 'code', header: 'Číslo' },
            { key: 'amount', header: 'Částka', width: 120 },
            { key: 'status', header: 'Stav', render: (v: string) => <Badge label={v} variant={v === 'Vyřízeno' ? 'success' : 'warning'} /> },
          ]}
          data={[
            { code: 'OBJ-2481', amount: '12 400 Kč', status: 'Vyřízeno' },
            { code: 'OBJ-2480', amount: '3 980 Kč', status: 'Čeká' },
          ]}
        />
      </TabPanel>
    </Tabs>
  </div>
);
