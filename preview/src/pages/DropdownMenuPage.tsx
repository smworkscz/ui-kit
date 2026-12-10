import React, { useState } from 'react';
import { DropdownMenu, Button, Badge } from '../../../src';
import { PencilSimple, Copy, Trash, UserCircle, Gear, SignOut, Bell } from '@phosphor-icons/react';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable, VariantShowcase } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

const controls: PlaygroundControl[] = [
  { type: 'select', prop: 'position', label: 'Pozice', options: ['bottom-left', 'bottom-right', 'top-left', 'top-right'], defaultValue: 'bottom-left' },
  { type: 'boolean', prop: 'autoFlip', label: 'Auto flip', defaultValue: true },
];

const propDefs: PropDef[] = [
  { name: 'trigger', type: 'ReactNode', required: true, description: 'Spouštěcí element. Vlastní onClick triggeru (i se stopPropagation) otevření nezablokuje.' },
  { name: 'items', type: 'DropdownMenuItem[]', required: true, description: 'Seznam položek nabídky.' },
  { name: 'position', type: "'bottom-left' | 'bottom-right' | 'top-left' | 'top-right'", defaultValue: "'bottom-left'", description: 'bottom-* pod trigger, top-* nad něj; -left / -right = zarovnání okraje.' },
  { name: 'align', type: "'start' | 'center' | 'end'", description: 'Vodorovné zarovnání k triggeru. Přepíše zarovnání z position.' },
  { name: 'offset', type: 'number', defaultValue: '6', description: 'Mezera mezi triggerem a nabídkou v px.' },
  { name: 'autoFlip', type: 'boolean', defaultValue: 'true', description: 'Nevejde-li se nabídka na zvolené straně, otočí se na protilehlou.' },
  { name: 'open', type: 'boolean', description: 'Řízený stav otevření (kit stav sám nemění, volá onOpenChange).' },
  { name: 'defaultOpen', type: 'boolean', defaultValue: 'false', description: 'Výchozí stav pro neřízený režim.' },
  { name: 'onOpenChange', type: '(open: boolean) => void', description: 'Voláno při požadavku na otevření / zavření.' },
  { name: 'triggerOnRightClick', type: 'boolean', defaultValue: 'false', description: 'Otevře nabídku pravým kliknutím.' },
  { name: 'className', type: 'string', description: 'Dodatečná CSS třída.' },
  { name: 'style', type: 'CSSProperties', description: 'Dodatečné inline styly.' },
];

const itemPropDefs: PropDef[] = [
  { name: 'label', type: 'ReactNode', required: true, description: 'Popisek položky. ReactNode dostane stejný padding jako text (drží svislou mřížku).' },
  { name: 'icon', type: 'ReactNode', description: 'Ikona před textem.' },
  { name: 'suffix', type: 'ReactNode', description: 'Obsah vpravo za popiskem (badge, tečka, počet).' },
  { name: 'shortcut', type: 'ReactNode', description: 'Klávesová zkratka nebo jiný obsah vpravo (např. "⌘S").' },
  { name: 'onClick', type: '() => void', description: 'Callback kliknutí.' },
  { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Zakáže výběr.' },
  { name: 'danger', type: 'boolean', defaultValue: 'false', description: 'Červený styl (destruktivní).' },
  { name: 'divider', type: 'boolean', defaultValue: 'false', description: 'Oddělovací čára.' },
  { name: 'category', type: 'string', description: 'Text kategorie - uppercase nadpis sekce pro seskupení položek.' },
  { name: 'keepOpenOnClick', type: 'boolean', defaultValue: 'false', description: 'Nezavře dropdown po kliknutí. Pro toggle položky.' },
  { name: 'subItems', type: 'DropdownMenuItem[]', description: 'Vnořené položky pro kaskádové podmenu.' },
  { name: 'unstyled', type: 'boolean', defaultValue: 'false', description: 'Vykreslí label bez paddingu a hoveru (plně vlastní řádek, např. hlavička uživatele).' },
];

const badgeItems = [
  { label: <span>Changelog</span>, icon: <Bell size={16} />, suffix: <Badge label="3" size="sm" variant="danger" uppercase={false} />, onClick: () => {} },
  { label: 'Novinky', icon: <Bell size={16} />, suffix: <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#FC4F00', display: 'inline-block' }} />, onClick: () => {} },
  { label: 'Nastavení', icon: <Gear size={16} />, shortcut: <Badge label="Beta" size="sm" variant="neutral" />, onClick: () => {} },
];

const ControlledDemo: React.FC = () => {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <DropdownMenu
        open={open}
        onOpenChange={setOpen}
        trigger={<Button variant="outline" onClick={(e) => { e.stopPropagation(); }}>Trigger s vlastním onClick</Button>}
        items={demoItems}
      />
      <Button variant="secondary" size="sm" onClick={() => setOpen((o) => !o)}>Přepnout programově</Button>
      <span style={{ fontSize: 12, opacity: 0.6 }}>open: {String(open)}</span>
    </div>
  );
};

const demoItems = [
  { label: 'Upravit', icon: <PencilSimple size={16} />, onClick: () => {}, shortcut: '⌘E' },
  { label: 'Duplikovat', icon: <Copy size={16} />, onClick: () => {} },
  { divider: true, label: '' },
  { label: 'Smazat', icon: <Trash size={16} />, danger: true, onClick: () => {}, shortcut: '⌘⌫' },
];

const categoryItems = [
  { category: 'Účet', label: '' },
  { label: 'Profil', icon: <UserCircle size={16} />, onClick: () => {} },
  { label: 'Nastavení', icon: <Gear size={16} />, onClick: () => {} },
  { category: 'Nebezpečné', label: '' },
  { label: 'Odhlásit se', icon: <SignOut size={16} />, danger: true, onClick: () => {} },
];

const customNodeItems = [
  {
    unstyled: true,
    label: (
      <div style={{ padding: '8px 10px' }}>
        <div style={{ fontWeight: 600, fontSize: '14px' }}>Jan Novák</div>
        <div style={{ fontSize: '12px', opacity: 0.6 }}>jan@example.com</div>
      </div>
    ),
  },
  { divider: true, label: '' },
  { label: 'Profil', icon: <UserCircle size={16} />, onClick: () => {} },
  { label: 'Nastavení', icon: <Gear size={16} />, onClick: () => {} },
  { divider: true, label: '' },
  { label: 'Odhlásit se', icon: <SignOut size={16} />, danger: true, onClick: () => {} },
];

export const DropdownMenuPage: React.FC = () => (
  <PageLayout>
    <H1>DropdownMenu</H1>
    <Paragraph large>Rozbalovací nabídka akcí s klávesovou navigací a chytrým pozicováním.</Paragraph>

    <Playground
      controls={controls}
      render={(props) => (
        <DropdownMenu trigger={<Button variant="outline">Akce</Button>} items={demoItems} position={props.position} autoFlip={props.autoFlip as boolean} />
      )}
    />

    <H2>Pozice nahoru</H2>
    <VariantShowcase label="position=&quot;top-left&quot; u spodní hrany (mobilní tab bar, sticky footer); autoFlip otočí i bottom-* bez místa">
      <div style={{ width: '100%', height: 140, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', padding: 8, border: '1px dashed rgba(128,128,128,0.35)', borderRadius: 8 }}>
        <DropdownMenu trigger={<Button variant="outline" size="sm">Profil (top-left)</Button>} items={categoryItems} position="top-left" />
        <DropdownMenu trigger={<Button variant="outline" size="sm">Profil (top-right)</Button>} items={categoryItems} position="top-right" />
      </div>
    </VariantShowcase>

    <H2>Zarovnání a offset</H2>
    <VariantShowcase label="align=&quot;center&quot; a align=&quot;end&quot; s offset=14">
      <DropdownMenu trigger={<Button variant="outline">center</Button>} items={demoItems} align="center" />
      <DropdownMenu trigger={<Button variant="outline">end, offset 14</Button>} items={demoItems} align="end" offset={14} />
    </VariantShowcase>

    <H2>Řízený stav</H2>
    <VariantShowcase label="open / onOpenChange; trigger s vlastním onClick + stopPropagation menu stále otevře">
      <ControlledDemo />
    </VariantShowcase>

    <H2>Badge a suffix</H2>
    <VariantShowcase label="ReactNode label ve stejné mřížce jako text, suffix a shortcut jako ReactNode">
      <DropdownMenu trigger={<Button variant="outline">Notifikace</Button>} items={badgeItems} />
    </VariantShowcase>

    <H2>S kategoriemi</H2>
    <VariantShowcase label="Sekce seskupené pomocí category">
      <DropdownMenu trigger={<Button variant="outline">Účet</Button>} items={categoryItems} />
    </VariantShowcase>

    <H2>Vlastní ReactNode label</H2>
    <VariantShowcase label="unstyled hlavička uživatele - bez paddingu, hoveru a zavření">
      <DropdownMenu trigger={<Button variant="outline">Uživatel</Button>} items={customNodeItems} />
    </VariantShowcase>

    <H2>Right-click context menu</H2>
    <VariantShowcase label="Otevře se pravým kliknutím - triggerOnRightClick">
      <DropdownMenu
        trigger={<div style={{ padding: '16px 24px', background: 'rgba(252,79,0,0.1)', borderRadius: 8, fontFamily: "'Zalando Sans', sans-serif", fontSize: 14, cursor: 'context-menu' }}>Klikněte pravým tlačítkem</div>}
        items={demoItems}
        triggerOnRightClick
      />
    </VariantShowcase>

    <H2>Keep open on click</H2>
    <VariantShowcase label="Položka s keepOpenOnClick - dropdown se nezavře po kliknutí">
      <DropdownMenu
        trigger={<Button variant="outline">Nastavení</Button>}
        items={[
          { label: 'Tmavý režim', icon: <Gear size={16} />, onClick: () => {}, keepOpenOnClick: true },
          { label: 'Zvuk', icon: <Gear size={16} />, onClick: () => {}, keepOpenOnClick: true },
          { divider: true, label: '' },
          { label: 'Uložit', onClick: () => {} },
        ]}
      />
    </VariantShowcase>

    <H2>Kaskádové podmenu</H2>
    <VariantShowcase label="Položky s vnořenými subItems">
      <DropdownMenu
        trigger={<Button variant="outline">S podmenu</Button>}
        items={[
          {
            label: 'Exportovat', icon: <Copy size={16} />, subItems: [
              { label: 'CSV', onClick: () => {} },
              { label: 'Excel', onClick: () => {} },
              { label: 'PDF', onClick: () => {} },
            ],
          },
          { divider: true, label: '' },
          { label: 'Smazat', icon: <Trash size={16} />, danger: true, onClick: () => {} },
        ]}
      />
    </VariantShowcase>

    <H2>DropdownMenu Props</H2>
    <PropsTable props={propDefs} />
    <H2>DropdownMenuItem Props</H2>
    <PropsTable props={itemPropDefs} />
  </PageLayout>
);
