import React, { useEffect, useState } from 'react';
import { Accordion, AccordionItem, Badge, Button } from '../../../src';
import { Gear, ShieldCheck, CreditCard } from '@phosphor-icons/react';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable, VariantShowcase } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

const controls: PlaygroundControl[] = [
  { type: 'boolean', prop: 'multiple', label: 'Multiple', defaultValue: false },
  { type: 'select', prop: 'size', label: 'Size', options: ['md', 'sm'], defaultValue: 'md' },
];

const propDefs: PropDef[] = [
  { name: 'children', type: 'ReactNode', required: true, description: 'AccordionItem komponenty.' },
  { name: 'multiple', type: 'boolean', defaultValue: 'false', description: 'Povolí více otevřených položek.' },
  { name: 'value', type: 'string[]', description: 'Řízený seznam otevřených položek (id položek).' },
  { name: 'defaultValue', type: 'string[]', description: 'Výchozí otevřené položky pro neřízený režim (doplňuje defaultOpen na položkách).' },
  { name: 'onChange', type: '(open: string[]) => void', description: 'Voláno při změně otevřených položek.' },
  { name: 'size', type: "'sm' | 'md'", defaultValue: "'md'", description: "Velikost hlaviček. 'sm' je kompaktní (13px písmo, odsazení 8 x 12 px)." },
  { name: 'className', type: 'string', description: 'Dodatečná CSS třída.' },
  { name: 'style', type: 'CSSProperties', description: 'Další inline styly.' },
];

const itemPropDefs: PropDef[] = [
  { name: 'title', type: 'ReactNode', required: true, description: 'Titulek položky (text nebo ReactNode, např. s Badge).' },
  { name: 'children', type: 'ReactNode', required: true, description: 'Obsah položky. Po animaci má výška auto, dynamický obsah se neořízne.' },
  { name: 'id', type: 'string', description: 'Identifikátor pro řízený Accordion. Bez id se použije index.' },
  { name: 'icon', type: 'ReactNode', description: 'Ikona vlevo před titulkem.' },
  { name: 'extra', type: 'ReactNode', description: 'Obsah vpravo v hlavičce (badge, akce) - mimo klikací plochu chevronu.' },
  { name: 'defaultOpen', type: 'boolean', defaultValue: 'false', description: 'Výchozí rozbalená. V neřízeném Accordionu změna hodnoty položku otevře / zavře (v režimu bez `multiple` zavře ostatní).' },
  { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Zakáže rozbalení.' },
];

const ControlledDemo: React.FC = () => {
  const [open, setOpen] = useState<string[]>(['general']);
  return (
    <div style={{ width: '100%', maxWidth: 480, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', gap: 8 }}>
        <Button size="sm" variant="outline" onClick={() => setOpen(['general', 'security', 'billing'])}>Otevřít vše</Button>
        <Button size="sm" variant="outline" onClick={() => setOpen([])}>Zavřít vše</Button>
        <span style={{ fontSize: 12, opacity: 0.6, alignSelf: 'center' }}>value: [{open.join(', ')}]</span>
      </div>
      <Accordion multiple value={open} onChange={setOpen}>
        <AccordionItem id="general" icon={<Gear size={16} />} title="Obecné" extra={<Badge label="3 kroky" size="sm" variant="neutral" />}>Název, popis, jazyk.</AccordionItem>
        <AccordionItem id="security" icon={<ShieldCheck size={16} />} title={<>Zabezpečení <Badge label="Vždy" size="sm" variant="success" /></>} extra={<Badge label="8 kroků" size="sm" variant="neutral" />}>Dvoufázové ověření, tokeny.</AccordionItem>
        <AccordionItem id="billing" icon={<CreditCard size={16} />} title="Fakturace" extra={<Button size="sm" variant="secondary" onClick={() => alert('Akce mimo toggle')}>Upravit</Button>}>Platební metoda, faktury.</AccordionItem>
      </Accordion>
    </div>
  );
};

const GrowingContent: React.FC = () => {
  const [rows, setRows] = useState(2);
  useEffect(() => {
    const t = setInterval(() => setRows((r) => (r >= 8 ? 2 : r + 1)), 1200);
    return () => clearInterval(t);
  }, []);
  return (
    <div>
      {Array.from({ length: rows }).map((_, i) => <div key={i}>Řádek {i + 1} - obsah se mění po otevření</div>)}
    </div>
  );
};

export const AccordionPage: React.FC = () => (
  <PageLayout>
    <H1>Accordion</H1>
    <Paragraph large>Skládací sekce obsahu pro organizaci dlouhých stránek.</Paragraph>

    <Playground
      controls={controls}
      render={(props) => (
        <div style={{ width: '100%', maxWidth: 420 }}>
          <Accordion multiple={props.multiple} size={props.size}>
            <AccordionItem title="Co je SMWORKS UI KIT?">Interní knihovna komponent pro aplikace SMWORKS.</AccordionItem>
            <AccordionItem title="Jaké technologie používá?">React 18+, TypeScript, inline design tokeny.</AccordionItem>
            <AccordionItem title="Jak nastavit téma?">Nastavte atribut data-theme na body element.</AccordionItem>
          </Accordion>
        </div>
      )}
    />

    <H2>Řízený accordion, ikony, extra slot</H2>
    <VariantShowcase label="value / onChange, icon, title s Badge, extra mimo klikací plochu">
      <ControlledDemo />
    </VariantShowcase>

    <H2>Kompaktní velikost</H2>
    <VariantShowcase label="size='sm' - menší písmo a odsazení hlavičky">
      <div style={{ width: '100%', maxWidth: 420 }}>
        <Accordion size="sm">
          <AccordionItem title="Kompaktní sekce" defaultOpen>Obsah s menším odsazením.</AccordionItem>
          <AccordionItem title="Další sekce">Sbalený obsah není dostupný Tabem (inert).</AccordionItem>
        </Accordion>
      </div>
    </VariantShowcase>

    <H2>Dynamický obsah</H2>
    <VariantShowcase label="Obsah, který se po otevření zvětšuje, se neořízne (výška po animaci auto)">
      <div style={{ width: '100%', maxWidth: 420 }}>
        <Accordion>
          <AccordionItem title="Načítaná data" defaultOpen><GrowingContent /></AccordionItem>
          <AccordionItem title="Další sekce">Statický obsah.</AccordionItem>
        </Accordion>
      </div>
    </VariantShowcase>

    <H2>Accordion Props</H2>
    <PropsTable props={propDefs} />
    <H2>AccordionItem Props</H2>
    <PropsTable props={itemPropDefs} />
  </PageLayout>
);
