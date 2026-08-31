import React from 'react';
import { Alert } from '@smworks-cz/ui-kit';
import { Package } from '@phosphor-icons/react';

const column: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 520 };

export const Basic = () => (
  <div style={column}>
    <Alert variant="info" title="Fakturační údaje">
      Doplňte prosím IČO a DIČ, jinak nelze vystavit daňový doklad.
    </Alert>
  </div>
);

export const Variants = () => (
  <div style={column}>
    <Alert variant="info" title="Plánovaná odstávka">
      V neděli 8. 6. od 2:00 do 4:00 nebude systém dostupný.
    </Alert>
    <Alert variant="success" title="Objednávka odeslána">
      Objednávka OBJ-2481 byla předána dopravci.
    </Alert>
    <Alert variant="warning" title="Platnost hesla vyprší">
      Heslo je nutné změnit do 3 dnů, jinak bude účet zamčen.
    </Alert>
    <Alert variant="error" title="Import se nezdařil">
      Řádek 42 obsahuje neplatné IČO. Opravte soubor a nahrajte jej znovu.
    </Alert>
  </div>
);

export const TitleOnly = () => (
  <div style={column}>
    <Alert variant="success" title="Změny byly uloženy" />
    <Alert variant="error" title="Nepodařilo se připojit k serveru" />
  </div>
);

export const Closable = () => (
  <div style={column}>
    <Alert variant="warning" title="Zbývá 5 licencí" closable onClose={() => {}}>
      Při překročení limitu nebude možné přidat další uživatele.
    </Alert>
  </div>
);

export const CustomIcon = () => (
  <div style={column}>
    <Alert variant="info" title="Zásilka je na cestě" icon={<Package size={20} weight="bold" />}>
      Doručení očekáváme v úterý 20. 5. mezi 9:00 a 13:00.
    </Alert>
  </div>
);
