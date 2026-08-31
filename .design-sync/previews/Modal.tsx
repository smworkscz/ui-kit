import React from 'react';
import { Modal, Button, Tag } from '@smworks-cz/ui-kit';

const noop = () => {};

export const WithFooter = () => (
  <>
    <Button variant="outline">Otevřít detail</Button>
    <Modal
      open
      onClose={noop}
      title="Potvrdit objednávku"
      footer={<><Button variant="secondary" onClick={noop}>Zrušit</Button><Button onClick={noop}>Potvrdit</Button></>}
    >
      <p style={{ fontSize: 14, lineHeight: 1.6 }}>
        Objednávka OBJ-2481 bude odeslána zákazníkovi Novák s.r.o. Tuto akci již nelze vrátit zpět.
      </p>
    </Modal>
  </>
);

export const RichTitle = () => (
  <>
    <Button variant="outline">Detail objednávky</Button>
    <Modal
      open
      onClose={noop}
      title={<div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><span>Detail objednávky</span><Tag label="Nová" /></div>}
      footer={<Button onClick={noop}>Zavřít</Button>}
    >
      <p style={{ fontSize: 14, lineHeight: 1.6 }}>Titulek kombinuje text a Tag komponentu jako ReactNode.</p>
    </Modal>
  </>
);
