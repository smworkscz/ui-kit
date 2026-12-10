import React, { useState } from 'react';
import { Modal, Button, Tag, Select, ConfirmDialog, Input, Popover } from '../../../src';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable, VariantShowcase, InfoBox } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

const controls: PlaygroundControl[] = [
  { type: 'select', prop: 'size', label: 'Velikost', options: ['sm', 'md', 'lg', 'xl', 'fullscreen'], defaultValue: 'md' },
  { type: 'text', prop: 'title', label: 'Titulek', defaultValue: 'Potvrzení' },
  { type: 'boolean', prop: 'showClose', label: 'Zavírací tlačítko', defaultValue: true },
  { type: 'boolean', prop: 'showHeaderDivider', label: 'Header divider', defaultValue: true },
  { type: 'boolean', prop: 'dismissable', label: 'Dismissable', defaultValue: true },
  { type: 'boolean', prop: 'disableBodyPadding', label: 'Bez paddingu těla', defaultValue: false },
];

const propDefs: PropDef[] = [
  { name: 'open', type: 'boolean', required: true, description: 'Řídí zobrazení.' },
  { name: 'onClose', type: '() => void', required: true, description: 'Callback zavření.' },
  { name: 'title', type: 'string | ReactNode', description: 'Titulek záhlaví. String nebo ReactNode pro vlastní hlavičku.' },
  { name: 'titleSlot', type: 'ReactNode', description: 'Alternativní slot pro celou hlavičku (nahrazuje title + close).' },
  { name: 'children', type: 'ReactNode', required: true, description: 'Obsah těla.' },
  { name: 'footer', type: 'ReactNode', description: 'Patička (tlačítka).' },
  { name: 'size', type: "'sm' | 'md' | 'lg' | 'xl' | 'fullscreen'", defaultValue: "'md'", description: 'Velikostní preset. xl je velký, ale ne fullscreen (1080px / 90vh).' },
  { name: 'fullscreenBelow', type: "'sm' | 'md' | 'lg'", description: 'Pod tímto breakpointem (640 / 768 / 1024 px) se modál vykreslí fullscreen, nad ním jako karta dle size.' },
  { name: 'width', type: 'number | string', description: 'Explicitní šířka modálu. Přepíše size.' },
  { name: 'maxHeight', type: 'number | string', description: 'Maximální výška karty; obsah nad ni scrolluje v těle. Přepíše výšku danou size.' },
  { name: 'zIndex', type: 'number', description: 'Přepíše z-index jedné instance. Výchozí čte --sm-ui-z-overlay a u vnořených overlayů se zvedá nad rodiče.' },
  { name: 'closeOnOverlay', type: 'boolean', defaultValue: 'true', description: 'Zavřít kliknutím na overlay.' },
  { name: 'closeOnEscape', type: 'boolean', defaultValue: 'true', description: 'Zavřít klávesou Escape. Escape zavře vždy jen nejvyšší otevřený overlay.' },
  { name: 'dismissable', type: 'boolean', defaultValue: 'true', description: 'Umožní zavření (overlay/ESC/close). Když false, jen programově.' },
  { name: 'showClose', type: 'boolean', defaultValue: 'true', description: 'Zobrazí zavírací tlačítko (x).' },
  { name: 'showHeaderDivider', type: 'boolean', defaultValue: 'true', description: 'Zobrazí oddělovací čáru pod hlavičkou.' },
  { name: 'initialFocus', type: "'container' | 'first' | RefObject<HTMLElement | null>", defaultValue: "'container'", description: 'Kam přesunout fokus po otevření. Po zavření se fokus vrací na původní prvek.' },
  { name: 'disableBodyPadding', type: 'boolean', defaultValue: 'false', description: 'Vypne výchozí padding těla (20px 24px) pro full-bleed obsah.' },
  { name: 'bodyClassName', type: 'string', description: 'CSS třída těla (scrollovací oblast).' },
  { name: 'bodyStyle', type: 'CSSProperties', description: 'Inline styly těla (scrollovací oblast).' },
  { name: 'className', type: 'string', description: 'CSS třída karty.' },
  { name: 'style', type: 'CSSProperties', description: 'Inline styly karty.' },
];

const ModalDemo: React.FC<{ size: string; title: string; showClose: boolean; showHeaderDivider: boolean; dismissable: boolean; disableBodyPadding: boolean }> = (props) => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Otevřít modal</Button>
      <Modal open={open} onClose={() => setOpen(false)} size={props.size as any} title={props.title} showClose={props.showClose} showHeaderDivider={props.showHeaderDivider} dismissable={props.dismissable} disableBodyPadding={props.disableBodyPadding}
        footer={<><Button variant="secondary" onClick={() => setOpen(false)}>Zrušit</Button><Button onClick={() => setOpen(false)}>Potvrdit</Button></>}>
        <p style={{ fontSize: 14, lineHeight: 1.6, margin: props.disableBodyPadding ? 0 : undefined, padding: props.disableBodyPadding ? 12 : 0, background: props.disableBodyPadding ? 'rgba(252,79,0,0.08)' : undefined }}>
          Opravdu chcete pokračovat? Tato akce je nevratná.
        </p>
      </Modal>
    </>
  );
};

const ReactNodeTitleDemo: React.FC = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>Modal s ReactNode titulkem</Button>
      <Modal open={open} onClose={() => setOpen(false)} title={
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span>Detail objednávky</span>
          <Tag label="Nová" />
        </div>
      }
        footer={<Button onClick={() => setOpen(false)}>Zavřít</Button>}>
        <p style={{ fontSize: 14, lineHeight: 1.6 }}>Titulek obsahuje text i Tag komponentu jako ReactNode.</p>
      </Modal>
    </>
  );
};

const CustomWidthDemo: React.FC = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>Modal se šířkou 720px</Button>
      <Modal open={open} onClose={() => setOpen(false)} title="Široký modal" width={720}
        footer={<Button onClick={() => setOpen(false)}>Zavřít</Button>}>
        <p style={{ fontSize: 14, lineHeight: 1.6 }}>Tento modal má explicitně nastavenou šířku na 720px, nezávisle na size presetu.</p>
      </Modal>
    </>
  );
};

const FullscreenBelowDemo: React.FC = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>fullscreenBelow="md"</Button>
      <Modal open={open} onClose={() => setOpen(false)} title="Responzivní modal" size="lg" fullscreenBelow="md"
        footer={<Button onClick={() => setOpen(false)}>Zavřít</Button>}>
        <p style={{ fontSize: 14, lineHeight: 1.6 }}>
          Na viewportu užším než 768px je tento modal fullscreen, na širším karta velikosti lg. Zkuste zúžit okno.
        </p>
      </Modal>
    </>
  );
};

const NestedOverlaysDemo: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [country, setCountry] = useState<string | null>(null);
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)} data-testid="nested-open">Modal se Selectem a ConfirmDialogem</Button>
      <Modal open={open} onClose={() => setOpen(false)} title="Vnořené overlaye" data-testid="nested-modal"
        footer={<>
          <Button variant="secondary" onClick={() => setOpen(false)}>Zavřít</Button>
          <Button variant="danger" onClick={() => setConfirmOpen(true)} data-testid="nested-confirm-open">Smazat</Button>
        </>}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <p style={{ fontSize: 14, lineHeight: 1.6, margin: 0 }}>
            Dropdown Selectu se vykreslí nad modalem, klik do něj modal nezavře a Escape zavře jen dropdown.
            ConfirmDialog otevřený z modalu je vždy nad ním.
          </p>
          <Select
            label="Země"
            placeholder="Vyberte zemi"
            options={[{ value: 'cz', label: 'Česko' }, { value: 'sk', label: 'Slovensko' }, { value: 'pl', label: 'Polsko' }]}
            value={country}
            onChange={setCountry}
            id="nested-select"
          />
          <Popover content={<div data-testid="nested-popover-content">Popover v modalu</div>}>
            <Button variant="secondary" data-testid="nested-popover-open">Otevřít popover</Button>
          </Popover>
          <Input label="Poznámka" placeholder="Placeholder v barvě tokenu" />
        </div>
      </Modal>
      <ConfirmDialog
        open={confirmOpen}
        title="Smazat záznam?"
        description="Dialog je vykreslený nad modalem bez nastavování zIndex."
        variant="danger"
        onConfirm={() => setConfirmOpen(false)}
        onCancel={() => setConfirmOpen(false)}
      />
    </>
  );
};

export const ModalPage: React.FC = () => (
  <PageLayout>
    <H1>Modal</H1>
    <Paragraph large>Modální dialog s překryvem, focus trapem a glass efektem.</Paragraph>

    <Playground controls={controls} render={(props) => <ModalDemo size={props.size} title={props.title} showClose={props.showClose} showHeaderDivider={props.showHeaderDivider as boolean} dismissable={props.dismissable as boolean} disableBodyPadding={props.disableBodyPadding as boolean} />} />

    <H2>ReactNode titulek</H2>
    <VariantShowcase label="Titulek jako ReactNode - flex kontejner s textem a Tag komponentou">
      <ReactNodeTitleDemo />
    </VariantShowcase>

    <H2>Vlastní šířka</H2>
    <VariantShowcase label="Modal s width={720} - přepíše výchozí size preset">
      <CustomWidthDemo />
    </VariantShowcase>

    <H2>Responzivní fullscreen</H2>
    <VariantShowcase label="fullscreenBelow - pod breakpointem fullscreen, nad ním karta">
      <FullscreenBelowDemo />
    </VariantShowcase>

    <H2>Vnořené overlaye</H2>
    <InfoBox>
      Všechny overlaye kitu sdílejí jeden stack. Vnořený overlay (Select, Popover, ConfirmDialog v Modalu)
      dostane z-index nad rodiče, Escape zavře jen ten nejvyšší a klik do portálu potomka rodiče nezavře.
      Focus trap přeskakuje skryté prvky a po zavření vrací fokus na původní prvek.
    </InfoBox>
    <VariantShowcase label="Modal se Selectem, Popoverem a ConfirmDialogem">
      <NestedOverlaysDemo />
    </VariantShowcase>

    <H2>Props</H2>
    <PropsTable props={propDefs} />
  </PageLayout>
);
