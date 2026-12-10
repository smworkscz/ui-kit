import React, { useState } from 'react';
import { useOverlayState, Modal, Button, Select } from '../../../src';
import { PageLayout, H1, H2, H3, Paragraph, CodeBlock, Code, PropsTable, InfoBox } from './shared';
import type { PropDef } from './shared';

const returnDefs: PropDef[] = [
  { name: 'open', type: 'boolean', description: 'Je otevřený alespoň jeden kit overlay (Modal, Drawer, Sheet, Popover, dropdown Selectu...).' },
  { name: 'count', type: 'number', description: 'Počet právě otevřených overlayů.' },
  { name: 'topKind', type: "'modal' | 'popover' | null", description: 'Druh nejvyššího overlaye.' },
];

const optionDefs: PropDef[] = [
  { name: 'open', type: 'boolean', required: true, description: 'Zda je overlay otevřený (registrovaný ve stacku).' },
  { name: 'kind', type: "'modal' | 'popover'", required: true, description: 'modal = Modal / Drawer / Sheet / Spotlight, popover = plovoucí prvky. Ovlivňuje výchozí z-index základ.' },
  { name: 'onEscape', type: '() => void', description: 'Voláno při Escape, když je overlay nejvyšší. Prázdná funkce Escape pohltí bez zavření.' },
  { name: 'getNodes', type: '() => (Element | null | undefined)[]', description: 'DOM uzly, které se počítají jako "uvnitř" overlaye (trigger + panel, pro outside-click rodičů).' },
  { name: 'zIndex', type: 'number', description: 'Explicitní z-index; přepíše automatický výpočet.' },
  { name: 'passive', type: 'boolean', defaultValue: 'false', description: 'Pasivní vrstva (Tooltip): z-index nad rodičem, ale nepočítá se do useOverlayState() a nepohltí Escape.' },
];

const overlayResultDefs: PropDef[] = [
  { name: 'id', type: 'string', description: 'Identifikátor overlaye ve stacku.' },
  { name: 'zIndex', type: 'number', description: 'Vypočtený z-index. Aplikujte na kořen vlastní vrstvy.' },
  { name: 'contextValue', type: 'OverlayContextValue', description: 'Hodnota pro OverlayContext.Provider kolem obsahu overlaye.' },
  { name: 'contains', type: '(target: EventTarget | null) => boolean', description: 'Je target uvnitř tohoto overlaye nebo jeho potomků?' },
];

const LiveDemo: React.FC = () => {
  const state = useOverlayState();
  const [open, setOpen] = useState(false);
  const [v, setV] = useState<string | null>(null);
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
      <Button onClick={() => setOpen(true)}>Otevřít modal</Button>
      <code style={{ fontFamily: "'SF Mono', monospace", fontSize: 13 }}>
        useOverlayState() = {JSON.stringify(state)}
      </code>
      <Modal open={open} onClose={() => setOpen(false)} title="Overlay stack" footer={<Button onClick={() => setOpen(false)}>Zavřít</Button>}>
        <p style={{ margin: '0 0 12px' }}>Otevřete Select - count se zvýší na 2 a topKind bude popover.</p>
        <Select options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} value={v} onChange={setV} placeholder="Vyberte" />
      </Modal>
    </div>
  );
};

export const UseOverlayStatePage: React.FC = () => (
  <PageLayout>
    <H1>useOverlayState / useOverlay</H1>
    <Paragraph large>
      Všechny overlaye kitu sdílejí jeden stack. Díky němu Escape zavře jen nejvyšší overlay, outside-click rodiče
      ignoruje kliky do portálů potomků a vnořený overlay dostane z-index nad rodiče. Hooky ho zpřístupňují aplikaci.
    </Paragraph>

    <H2>Živá ukázka</H2>
    <LiveDemo />

    <H2>useOverlayState()</H2>
    <Paragraph>
      Vrací stav stacku. Typické použití: vypnout globální klávesové zkratky, dokud je otevřený modal nebo dropdown,
      místo <Code>document.querySelector('[role="dialog"]')</Code>.
    </Paragraph>
    <CodeBlock>{`import { useOverlayState } from '@smworks-cz/ui-kit';

function useGlobalShortcuts() {
  const { open } = useOverlayState();
  useEffect(() => {
    if (open) return; // kit overlay je otevřený, zkratky nechat být
    const handler = (e: KeyboardEvent) => { if (e.key === 'n') createTask(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [open]);
}`}</CodeBlock>
    <PropsTable props={returnDefs} />

    <H2>useOverlay(options)</H2>
    <Paragraph>
      Registruje vlastní vrstvu aplikace (průvodce nad modalem, lightbox, editor menu) do stacku. Když je nejvyšší,
      Escape zavře ji a ne kit dialog pod ní; klik do ní nezavře nadřazený Popover. Obsah obalte
      <Code> OverlayContext.Provider</Code> s <Code>contextValue</Code>, aby overlaye vykreslené uvnitř věděly, kdo je jejich rodič.
    </Paragraph>
    <CodeBlock>{`import { useOverlay, OverlayContext } from '@smworks-cz/ui-kit';

function TourOverlay({ open, onClose, children }) {
  const ref = useRef<HTMLDivElement>(null);
  const { zIndex, contextValue } = useOverlay({
    open,
    kind: 'modal',
    onEscape: onClose,
    getNodes: () => [ref.current],
  });
  if (!open) return null;
  return createPortal(
    <OverlayContext.Provider value={contextValue}>
      <div ref={ref} style={{ position: 'fixed', inset: 0, zIndex }}>{children}</div>
    </OverlayContext.Provider>,
    document.body,
  );
}`}</CodeBlock>
    <PropsTable props={optionDefs} />
    <H3>Návratová hodnota useOverlay</H3>
    <PropsTable props={overlayResultDefs} />

    <H2>Z-index</H2>
    <InfoBox>
      Základy čtou komponenty z CSS proměnných <Code>--sm-ui-z-overlay</Code> (99998), <Code>--sm-ui-z-popover</Code> (99999)
      a <Code>--sm-ui-z-toast</Code> (100050). Vnořený overlay dostane <Code>rodič + 1</Code>, nový modální overlay jde nad vše
      právě otevřené. Konstanty jsou exportované jako <Code>Z_INDEX</Code>, aktuální hodnotu vrátí <Code>getZIndexBase('overlay')</Code>.
    </InfoBox>
  </PageLayout>
);
