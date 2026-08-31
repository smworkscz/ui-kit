import React from 'react';
import { Sheet, Button, Checkbox } from '@smworks-cz/ui-kit';

const noop = () => {};

export const Default = () => (
  <>
    <Button variant="outline">Otevřít filtry</Button>
    <Sheet open onClose={noop} title="Filtry objednávek">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <Checkbox label="Nové objednávky" checked onChange={noop} />
        <Checkbox label="Připraveno k expedici" checked onChange={noop} />
        <Checkbox label="Odesláno" onChange={noop} />
        <Checkbox label="Stornováno" onChange={noop} />
      </div>
      <div style={{ marginTop: 20, display: 'flex', gap: 8 }}>
        <Button size="sm" onClick={noop}>Použít filtry</Button>
        <Button size="sm" variant="secondary" onClick={noop}>Zrušit</Button>
      </div>
    </Sheet>
  </>
);

export const RightSide = () => (
  <>
    <Button variant="outline">Zobrazit poznámky</Button>
    <Sheet open onClose={noop} side="right" title="Poznámky k zakázce">
      <p style={{ fontFamily: "'Zalando Sans', sans-serif", fontSize: 14, lineHeight: 1.7, margin: 0 }}>
        Zákazník požaduje doručení do pátku. Fakturu posílat na účtárnu, nikoli na
        kontaktní osobu. Paleta musí být označena štítkem s číslem zakázky.
      </p>
      <div style={{ marginTop: 20 }}>
        <Button size="sm" onClick={noop}>Přidat poznámku</Button>
      </div>
    </Sheet>
  </>
);
