import React from 'react';
import { Toast } from '@smworks-cz/ui-kit';

const stack: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 12, width: 380 };

export const Basic = () => (
  <div style={stack}>
    <Toast
      variant="success"
      title="Uloženo"
      content="Změny v ceníku byly uloženy."
      onClose={() => {}}
    />
  </div>
);

export const Variants = () => (
  <div style={stack}>
    <Toast variant="info" title="Export běží" content="Připravujeme XLSX se 1 240 objednávkami." />
    <Toast variant="success" title="Objednávka odeslána" content="OBJ-2481 byla předána dopravci." />
    <Toast variant="error" title="Chyba připojení" content="Objednávku se nepodařilo odeslat." />
  </div>
);

export const TitleOnly = () => (
  <div style={stack}>
    <Toast variant="success" title="Zkopírováno do schránky" />
  </div>
);

export const Closable = () => (
  <div style={stack}>
    <Toast
      variant="error"
      title="Import se nezdařil"
      content="Řádek 42 obsahuje neplatné IČO."
      role="alert"
      onClose={() => {}}
    />
  </div>
);
