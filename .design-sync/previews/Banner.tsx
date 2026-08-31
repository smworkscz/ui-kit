import React from 'react';
import { Banner, Button } from '@smworks-cz/ui-kit';

const stack: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 16 };

export const Basic = () => (
  <Banner variant="info" title="Nová verze 1.6">
    Přidali jsme hromadný export objednávek do XLSX.
  </Banner>
);

export const Variants = () => (
  <div style={stack}>
    <Banner variant="info" title="Nová verze je k dispozici">
      Aktualizaci provedeme automaticky při dalším přihlášení.
    </Banner>
    <Banner variant="success" title="Fakturace dokončena">
      Za květen bylo vystaveno 128 faktur v celkové hodnotě 1 240 500 Kč.
    </Banner>
    <Banner variant="warning" title="Plánovaná údržba">
      V neděli 8. 6. od 2:00 do 4:00 nebude systém dostupný.
    </Banner>
    <Banner variant="error" title="Synchronizace se skladem selhala">
      Poslední úspěšná synchronizace proběhla 14. 5. v 6:15.
    </Banner>
  </div>
);

export const WithActions = () => (
  <Banner
    variant="warning"
    title="Zkušební období končí za 5 dní"
    actions={
      <>
        <Button size="sm" variant="outline">Připomenout později</Button>
        <Button size="sm">Vybrat tarif</Button>
      </>
    }
  >
    Po skončení zkušebního období se účet přepne do režimu jen pro čtení.
  </Banner>
);

export const Closable = () => (
  <Banner variant="success" title="Doména byla ověřena" closable onClose={() => {}}>
    E-maily nyní odesíláme z adresy fakturace@novak-sro.cz.
  </Banner>
);

export const BottomAccent = () => (
  <Banner variant="info" title="Režim náhledu" position="bottom">
    Změny se neukládají. Pro úpravy přepněte do editačního režimu.
  </Banner>
);
