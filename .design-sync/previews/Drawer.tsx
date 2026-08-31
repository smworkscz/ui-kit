import React from 'react';
import { Drawer, Button, Input, Tag } from '@smworks-cz/ui-kit';

const noop = () => {};

const row: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  padding: '10px 0',
  borderBottom: '1px solid rgba(0,0,0,0.06)',
  fontFamily: "'Zalando Sans', sans-serif",
  fontSize: 14,
};

const key: React.CSSProperties = { opacity: 0.6 };

export const Default = () => (
  <>
    <Button variant="outline">Detail objednávky</Button>
    <Drawer
      open
      onClose={noop}
      title="Objednávka OBJ-2481"
      footer={
        <>
          <Button variant="secondary" onClick={noop}>Zavřít</Button>
          <Button onClick={noop}>Expedovat</Button>
        </>
      }
    >
      <div style={{ marginBottom: 16 }}><Tag label="Připraveno k expedici" /></div>
      <div style={row}><span style={key}>Zákazník</span><span>Novák s.r.o.</span></div>
      <div style={row}><span style={key}>Vytvořeno</span><span>14. 5. 2024</span></div>
      <div style={row}><span style={key}>Doprava</span><span>PPL – balík do ruky</span></div>
      <div style={row}><span style={key}>Položek</span><span>7</span></div>
      <div style={{ ...row, borderBottom: 'none', fontWeight: 600 }}>
        <span>Celkem</span><span>48 320 Kč</span>
      </div>
    </Drawer>
  </>
);

export const LeftPosition = () => (
  <>
    <Button variant="outline">Filtrovat</Button>
    <Drawer
      open
      onClose={noop}
      position="left"
      title="Filtry"
      width={340}
      footer={<Button variant="secondary" onClick={noop}>Zrušit filtry</Button>}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Input label="Číslo objednávky" placeholder="OBJ-" fullWidth />
        <Input label="Zákazník" placeholder="Název firmy" fullWidth />
        <Input label="Částka od" placeholder="0 Kč" fullWidth />
      </div>
    </Drawer>
  </>
);
