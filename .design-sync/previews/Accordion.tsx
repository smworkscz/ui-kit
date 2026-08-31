import React from 'react';
import { Accordion, AccordionItem } from '@smworks-cz/ui-kit';

const text: React.CSSProperties = { fontSize: 14, lineHeight: 1.6, margin: 0, opacity: 0.75 };

export const Basic = () => (
  <div style={{ maxWidth: 520 }}>
    <Accordion>
      <AccordionItem title="Jak dlouho trvá doručení?" defaultOpen>
        <p style={text}>Objednávky odesíláme do 24 hodin. Doručení po ČR trvá 1 až 2 pracovní dny.</p>
      </AccordionItem>
      <AccordionItem title="Mohu zboží vrátit?">
        <p style={text}>Ano, do 14 dnů od převzetí bez udání důvodu.</p>
      </AccordionItem>
      <AccordionItem title="Jaké platební metody přijímáte?">
        <p style={text}>Platební kartu, bankovní převod a dobírku.</p>
      </AccordionItem>
    </Accordion>
  </div>
);

export const Multiple = () => (
  <div style={{ maxWidth: 520 }}>
    <Accordion multiple>
      <AccordionItem title="Fakturační adresa" defaultOpen>
        <p style={text}>Novák s.r.o., Bělohorská 118, 169 00 Praha 6</p>
      </AccordionItem>
      <AccordionItem title="Doručovací adresa" defaultOpen>
        <p style={text}>Sklad Zličín, K Metru 842, 155 21 Praha 5</p>
      </AccordionItem>
      <AccordionItem title="Poznámka k objednávce">
        <p style={text}>Zboží prosím doručit v pracovní dny mezi 9:00 a 15:00.</p>
      </AccordionItem>
    </Accordion>
  </div>
);

export const WithDisabled = () => (
  <div style={{ maxWidth: 520 }}>
    <Accordion>
      <AccordionItem title="Základní údaje" defaultOpen>
        <p style={text}>Vyplněno, zbývá potvrdit kontaktní osobu.</p>
      </AccordionItem>
      <AccordionItem title="Doprava a platba">
        <p style={text}>Zvolena osobní odběr na pobočce Praha 6.</p>
      </AccordionItem>
      <AccordionItem title="Shrnutí objednávky" disabled>
        <p style={text}>Dostupné po vyplnění předchozích kroků.</p>
      </AccordionItem>
    </Accordion>
  </div>
);
