import React from 'react';
import { Notification, Button } from '@smworks-cz/ui-kit';

const column: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 560 };

export const Basic = () => (
  <div style={column}>
    <Notification variant="info" title="Nová zpráva od zákazníka">
      Novák s.r.o. odpověděl na poptávku POP-1093.
    </Notification>
  </div>
);

export const Variants = () => (
  <div style={column}>
    <Notification variant="info" title="Nová verze dokumentace">
      Přibyly stránky pro komponenty Splitter a SortableList.
    </Notification>
    <Notification variant="success" title="Změny byly uloženy">
      Ceník pro rok 2026 je nyní platný pro všechny pobočky.
    </Notification>
    <Notification variant="warning" title="Heslo vyprší za 3 dny">
      Nastavte si nové heslo v sekci Zabezpečení.
    </Notification>
    <Notification variant="error" title="Nepodařilo se uložit soubor">
      Zkuste to prosím znovu, nebo kontaktujte podporu.
    </Notification>
  </div>
);

export const WithAction = () => (
  <div style={column}>
    <Notification
      variant="warning"
      title="Je dostupná nová verze aplikace"
      action={<Button size="sm">Aktualizovat</Button>}
    >
      Aktualizace zabere přibližně 30 sekund a odhlásí vás z aplikace.
    </Notification>
  </div>
);

export const Closable = () => (
  <div style={column}>
    <Notification variant="success" title="Všechny úlohy byly dokončeny" closable onClose={() => {}}>
      Zpracováno 1 240 záznamů, 0 chyb.
    </Notification>
  </div>
);
