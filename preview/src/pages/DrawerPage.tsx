import React, { useState } from 'react';
import { Drawer, Button, ConfirmDialog, Modal, Select } from '../../../src';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable, VariantShowcase } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

const controls: PlaygroundControl[] = [
  { type: 'select', prop: 'position', label: 'Strana', options: ['left', 'right'], defaultValue: 'right' },
  { type: 'select', prop: 'variant', label: 'Varianta', options: ['edge', 'floating'], defaultValue: 'edge' },
  { type: 'text', prop: 'title', label: 'Titulek', defaultValue: 'Detail' },
  { type: 'boolean', prop: 'showClose', label: 'Zavírací tlačítko', defaultValue: true },
  { type: 'boolean', prop: 'disableBodyPadding', label: 'Bez paddingu těla', defaultValue: false },
];

const propDefs: PropDef[] = [
  { name: 'open', type: 'boolean', required: true, description: 'Řídí zobrazení.' },
  { name: 'onClose', type: '() => void', required: true, description: 'Callback zavření.' },
  { name: 'position', type: "'left' | 'right'", defaultValue: "'right'", description: 'Strana vysunutí.' },
  { name: 'variant', type: "'edge' | 'floating'", defaultValue: "'edge'", description: 'edge = přilepený k okraji, floating = plovoucí karta s odsazením a zaoblením.' },
  { name: 'floatingOffset', type: 'number', defaultValue: '16', description: 'Odsazení plovoucího panelu od okrajů viewportu (px).' },
  { name: 'offsetTop', type: 'number', description: 'Odsazení plovoucího panelu shora (px). Přepíše floatingOffset.' },
  { name: 'offsetBottom', type: 'number', description: 'Odsazení plovoucího panelu zdola (px), např. nad tab barem. Přepíše floatingOffset.' },
  { name: 'title', type: 'string', description: 'Titulek záhlaví.' },
  { name: 'children', type: 'ReactNode', required: true, description: 'Obsah.' },
  { name: 'footer', type: 'ReactNode', description: 'Patička.' },
  { name: 'width', type: 'string | number', defaultValue: '400', description: 'Šířka panelu.' },
  { name: 'showClose', type: 'boolean', defaultValue: 'true', description: 'Zavírací tlačítko.' },
  { name: 'closeOnOverlay', type: 'boolean', defaultValue: 'true', description: 'Zavřít kliknutím na overlay.' },
  { name: 'closeOnEscape', type: 'boolean', defaultValue: 'true', description: 'Zavřít klávesou Escape (jen pokud je drawer nejvyšší overlay).' },
  { name: 'initialFocus', type: "'container' | 'first' | RefObject<HTMLElement | null>", defaultValue: "'container'", description: 'Kam přesunout fokus po otevření. Po zavření se fokus vrací.' },
  { name: 'disableBodyPadding', type: 'boolean', defaultValue: 'false', description: 'Vypne výchozí padding těla (20px 24px).' },
  { name: 'bodyClassName', type: 'string', description: 'CSS třída těla.' },
  { name: 'bodyStyle', type: 'CSSProperties', description: 'Inline styly těla.' },
  { name: 'zIndex', type: 'number', description: 'Přepíše z-index jedné instance. Výchozí čte --sm-ui-z-overlay a zvedá se nad nadřazený overlay.' },
  { name: 'className', type: 'string', description: 'CSS třída panelu.' },
  { name: 'style', type: 'CSSProperties', description: 'Inline styly panelu.' },
];

const DrawerDemo: React.FC<{ position: string; variant: string; title: string; showClose: boolean; disableBodyPadding: boolean }> = (props) => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Otevřít drawer</Button>
      <Drawer open={open} onClose={() => setOpen(false)} position={props.position as any} variant={props.variant as any} title={props.title} showClose={props.showClose} disableBodyPadding={props.disableBodyPadding}>
        <p style={{ fontSize: 14, lineHeight: 1.6, margin: props.disableBodyPadding ? 0 : undefined, padding: props.disableBodyPadding ? 12 : 0 }}>
          Obsah postranního panelu s detaily nebo formulářem.
        </p>
      </Drawer>
    </>
  );
};

const FloatingOffsetDemo: React.FC = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>Otevřít plovoucí drawer</Button>
      <Drawer open={open} onClose={() => setOpen(false)} variant="floating" offsetTop={12} offsetBottom={80} title="Menu">
        <p style={{ fontSize: 14 }}>Panel končí 80px nad spodním okrajem.</p>
      </Drawer>
    </>
  );
};

const NestedDemo: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [v, setV] = useState<string | null>(null);
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)} data-testid="drawer-nested-open">Drawer, ConfirmDialog a Modal se Selectem</Button>
      <Drawer open={open} onClose={() => setOpen(false)} title="Detail leadu" data-testid="drawer-nested"
        footer={<>
          <Button variant="danger-outline" onClick={() => setConfirmOpen(true)} data-testid="drawer-confirm-open">Smazat</Button>
          <Button onClick={() => setModalOpen(true)} data-testid="drawer-modal-open">Upravit v modalu</Button>
        </>}>
        <p style={{ fontSize: 14, lineHeight: 1.6 }}>
          ConfirmDialog otevřený z draweru je viditelný nad ním bez zIndex propu. Modal z draweru totéž a Select v něm nad modalem.
        </p>
      </Drawer>
      <ConfirmDialog
        open={confirmOpen}
        title="Smazat lead?"
        description={<>Bude odstraněn včetně <strong>3 aktivit</strong>.</>}
        variant="danger"
        onConfirm={() => setConfirmOpen(false)}
        onCancel={() => setConfirmOpen(false)}
      />
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Úprava leadu" footer={<Button onClick={() => setModalOpen(false)}>Uložit</Button>}>
        <Select label="Stav" options={[{ value: 'new', label: 'Nový' }, { value: 'won', label: 'Vyhráno' }]} value={v} onChange={setV} id="drawer-modal-select" />
      </Modal>
    </>
  );
};

export const DrawerPage: React.FC = () => (
  <PageLayout>
    <H1>Drawer</H1>
    <Paragraph large>Postranní vysouvací panel s glass efektem, animací a focus trapem.</Paragraph>

    <Playground controls={controls} render={(props) => <DrawerDemo position={props.position} variant={props.variant} title={props.title} showClose={props.showClose} disableBodyPadding={props.disableBodyPadding as boolean} />} />

    <H2>Plovoucí s různým odsazením</H2>
    <VariantShowcase label="variant=&quot;floating&quot; offsetTop=12 offsetBottom=80 (nad tab barem)">
      <FloatingOffsetDemo />
    </VariantShowcase>

    <H2>Vnořené overlaye</H2>
    <VariantShowcase label="Drawer, v něm ConfirmDialog nebo Modal se Selectem - vždy správné pořadí vrstev, Escape zavírá jen vrchní">
      <NestedDemo />
    </VariantShowcase>

    <H2>Props</H2>
    <PropsTable props={propDefs} />
  </PageLayout>
);
