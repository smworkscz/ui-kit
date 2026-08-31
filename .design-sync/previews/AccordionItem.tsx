import React from 'react';
import { Accordion, AccordionItem, Badge } from '@smworks-cz/ui-kit';

const text: React.CSSProperties = { fontSize: 14, lineHeight: 1.6, margin: 0, opacity: 0.75 };

export const InAccordion = () => (
  <div style={{ maxWidth: 520 }}>
    <Accordion>
      <AccordionItem title="Obchodní podmínky">
        <p style={text}>Podmínky platné od 1. ledna 2026 pro všechny nové objednávky.</p>
      </AccordionItem>
      <AccordionItem title="Reklamační řád">
        <p style={text}>Reklamaci vyřídíme nejpozději do 30 dnů od jejího uplatnění.</p>
      </AccordionItem>
    </Accordion>
  </div>
);

export const DefaultOpen = () => (
  <div style={{ maxWidth: 520 }}>
    <Accordion>
      <AccordionItem title="Souhrn platby" defaultOpen>
        <div style={{ display: 'grid', gap: 8, fontSize: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Zboží</span><span>10 240 Kč</span></div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Doprava</span><span>149 Kč</span></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600 }}><span>Celkem</span><span>10 389 Kč</span></div>
        </div>
      </AccordionItem>
      <AccordionItem title="Historie změn">
        <p style={text}>Poslední úprava 12. srpna 2026 uživatelem Jana Nováková.</p>
      </AccordionItem>
    </Accordion>
  </div>
);

export const Disabled = () => (
  <div style={{ maxWidth: 520 }}>
    <Accordion>
      <AccordionItem title="Dostupná sekce">
        <p style={text}>Tuto sekci lze rozbalit i sbalit.</p>
      </AccordionItem>
      <AccordionItem title="Uzamčená sekce" disabled>
        <p style={text}>Obsah není přístupný.</p>
      </AccordionItem>
    </Accordion>
  </div>
);

export const RichContent = () => (
  <div style={{ maxWidth: 520 }}>
    <Accordion>
      <AccordionItem title="Stav zakázky" defaultOpen>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
          <Badge label="Ve výrobě" variant="warning" />
          <span style={{ fontSize: 13, opacity: 0.6 }}>Termín dokončení 18. září 2026</span>
        </div>
        <p style={text}>Výrobní dávka 3 z 5 dokončena, čeká se na dodávku profilů.</p>
      </AccordionItem>
      <AccordionItem title="Přiložené dokumenty">
        <p style={text}>Nabídka.pdf, Technicky-vykres.dwg, Zaloha-smlouvy.pdf</p>
      </AccordionItem>
    </Accordion>
  </div>
);
