import React, { useState } from 'react';
import { Popover, Button, Calendar, Select } from '../../../src';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable, VariantShowcase, InfoBox, CodeBlock } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

const controls: PlaygroundControl[] = [
  { type: 'select', prop: 'position', label: 'Pozice', options: ['top', 'bottom', 'left', 'right'], defaultValue: 'bottom' },
  { type: 'select', prop: 'align', label: 'Zarovnání', options: ['center', 'start', 'end'], defaultValue: 'center' },
  { type: 'select', prop: 'trigger', label: 'Trigger', options: ['click', 'hover'], defaultValue: 'click' },
  { type: 'boolean', prop: 'autoFlip', label: 'Auto flip', defaultValue: true },
  { type: 'boolean', prop: 'disablePadding', label: 'Bez paddingu', defaultValue: false },
  { type: 'boolean', prop: 'arrow', label: 'Šipka', defaultValue: false },
  { type: 'boolean', prop: 'matchWidth', label: 'Šířka dle triggeru', defaultValue: false },
  { type: 'boolean', prop: 'centered', label: 'Na střed viewportu', defaultValue: false },
];

const propDefs: PropDef[] = [
  { name: 'content', type: 'ReactNode | (close) => ReactNode', required: true, description: 'Obsah popoveru. Funkce dostane close() pro zavření z obsahu (výběr položky).' },
  { name: 'children', type: 'ReactElement', required: true, description: 'Trigger element. Vlastní onClick / onMouseEnter se skládá, nepřepisuje. Komponenta bez forwardRef se obalí (display: contents).' },
  { name: 'position', type: "'top' | 'bottom' | 'left' | 'right'", defaultValue: "'bottom'", description: 'Pozice vůči triggeru.' },
  { name: 'align', type: "'start' | 'center' | 'end'", defaultValue: "'center'", description: 'Zarovnání panelu podél osy triggeru (u top/bottom vodorovně, u left/right svisle).' },
  { name: 'offset', type: 'number', defaultValue: '8', description: 'Mezera mezi triggerem a panelem v px.' },
  { name: 'autoFlip', type: 'boolean', defaultValue: 'true', description: 'Nevejde-li se panel na zvolené straně, otočí se. Panel se navíc vždy posune tak, aby zůstal celý ve viewportu.' },
  { name: 'trigger', type: "'click' | 'hover'", defaultValue: "'click'", description: 'Způsob otevření.' },
  { name: 'open', type: 'boolean', description: 'Řízený stav otevření. Kit pak stav sám nemění, jen volá onOpenChange.' },
  { name: 'defaultOpen', type: 'boolean', defaultValue: 'false', description: 'Výchozí stav pro neřízený režim.' },
  { name: 'onOpenChange', type: '(open: boolean) => void', description: 'Voláno při požadavku na otevření / zavření (klik, outside-click, Escape, hover).' },
  { name: 'closeOnClickInside', type: 'boolean', defaultValue: 'false', description: 'Klik kamkoli do obsahu popover zavře (menu-like obsah).' },
  { name: 'disablePadding', type: 'boolean', defaultValue: 'false', description: 'Vypne výchozí padding panelu (16px).' },
  { name: 'padding', type: 'number | string', description: 'Vlastní padding panelu.' },
  { name: 'arrow', type: 'boolean', defaultValue: 'false', description: 'Šipka mířící na střed triggeru (u centered se nevykresluje).' },
  { name: 'matchWidth', type: 'boolean', defaultValue: 'false', description: 'Šířka panelu = šířka triggeru.' },
  { name: 'centered', type: 'boolean', defaultValue: 'false', description: 'Vycentruje panel do viewportu místo ukotvení k triggeru.' },
  { name: 'className', type: 'string', description: 'CSS třída panelu.' },
  { name: 'style', type: 'CSSProperties', description: 'Inline styly panelu (slučují se za vypočtenou pozici).' },
];

const ControlledDemo: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [owner, setOwner] = useState('Jana');
  const people = ['Jana', 'Petr', 'Martin', 'Eva'];
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <Popover
        open={open}
        onOpenChange={setOpen}
        align="start"
        disablePadding
        content={(close) => (
          <div style={{ padding: 6, minWidth: 180 }} data-testid="owner-picker">
            {people.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => { setOwner(p); close(); }}
                style={{ display: 'block', width: '100%', textAlign: 'left', padding: '8px 10px', border: 'none', background: p === owner ? 'rgba(252,79,0,0.12)' : 'transparent', borderRadius: 6, cursor: 'pointer', font: 'inherit', color: 'inherit' }}
              >
                {p}
              </button>
            ))}
          </div>
        )}
      >
        <Button variant="outline">Vlastník: {owner}</Button>
      </Popover>
      <Button variant="secondary" size="sm" onClick={() => setOpen((o) => !o)}>Přepnout programově</Button>
      <span style={{ fontSize: 12, opacity: 0.6 }}>open: {String(open)}</span>
    </div>
  );
};

const EdgeDemo: React.FC = () => (
  <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 8, padding: 8, border: '1px dashed rgba(128,128,128,0.35)', borderRadius: 8 }}>
    <Popover position="left" content={<div style={{ width: 260 }}>Vlevo není místo, panel se otočí doprava a případně posune, aby zůstal ve viewportu.</div>}>
      <Button variant="outline" size="sm">Left u okraje</Button>
    </Popover>
    <Popover position="bottom" align="end" disablePadding content={<Calendar size="sm" />}>
      <Button variant="outline" size="sm">Kalendář (align end)</Button>
    </Popover>
  </div>
);

const NestedSelectDemo: React.FC = () => {
  const [v, setV] = useState<string | null>(null);
  return (
    <Popover
      content={
        <div style={{ width: 240, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <span style={{ fontSize: 13 }}>Select v popoveru - klik do dropdownu popover nezavře.</span>
          <Select options={[{ value: 'a', label: 'Klient A' }, { value: 'b', label: 'Klient B' }]} value={v} onChange={setV} placeholder="Klient" />
        </div>
      }
    >
      <Button variant="outline">Nastavení widgetu</Button>
    </Popover>
  );
};

export const PopoverPage: React.FC = () => (
  <PageLayout>
    <H1>Popover</H1>
    <Paragraph large>Plovoucí panel s libovolným obsahem, otevíraný klikem nebo hoverem. Nikdy neopustí viewport.</Paragraph>

    <Playground
      controls={controls}
      render={(props) => (
        <Popover
          content={<div style={{ padding: props.disablePadding ? 12 : 0, fontSize: 14 }}>Obsah popoveru s libovolnými prvky.</div>}
          position={props.position}
          align={props.align}
          trigger={props.trigger}
          autoFlip={props.autoFlip as boolean}
          disablePadding={props.disablePadding as boolean}
          arrow={props.arrow as boolean}
          matchWidth={props.matchWidth as boolean}
          centered={props.centered as boolean}
        >
          <Button variant="outline">Otevřít popover</Button>
        </Popover>
      )}
    />

    <InfoBox>
      Pozice se počítá až z panelu ve finální velikosti (bez vlivu animačního scale). Když se panel na zvolené
      straně nevejde, otočí se (<code>autoFlip</code>); v obou osách se navíc posune tak, aby zůstal 4px od okraje viewportu.
      Escape zavře jen nejvyšší overlay, kliky do vnořených portálů (Select, DatePicker) popover nezavřou.
    </InfoBox>

    <H2>Řízený popover</H2>
    <VariantShowcase label="open / onOpenChange + content={(close) => ...} + disablePadding + align=start">
      <ControlledDemo />
    </VariantShowcase>
    <CodeBlock>{`<Popover
  open={open}
  onOpenChange={setOpen}
  align="start"
  disablePadding
  content={(close) => <OwnerList onPick={(p) => { setOwner(p); close(); }} />}
>
  <Button>Vlastník: {owner}</Button>
</Popover>`}</CodeBlock>

    <H2>Kolize s okrajem</H2>
    <VariantShowcase label="Flip + shift u okrajů kontejneru / viewportu">
      <EdgeDemo />
    </VariantShowcase>

    <H2>Vnořený portál</H2>
    <VariantShowcase label="Select uvnitř Popoveru">
      <NestedSelectDemo />
    </VariantShowcase>

    <H2>Šipka, šířka triggeru, střed viewportu</H2>
    <VariantShowcase label="arrow, matchWidth, centered; trigger s tooltipem (Button tooltip) ukotvení nerozbije">
      <Popover arrow position="bottom" content="Panel se šipkou">
        <Button variant="outline">arrow</Button>
      </Popover>
      <Popover matchWidth align="start" content="Stejně široký jako trigger">
        <Button variant="outline" style={{ width: 280 }}>matchWidth (280px)</Button>
      </Popover>
      <Popover centered content={<div style={{ width: 280 }}>Panel uprostřed viewportu.</div>}>
        <Button variant="outline">centered</Button>
      </Popover>
      <Popover arrow content="Ikona s tooltipem jako trigger">
        <Button variant="ghost" icon={<span>i</span>} aria-label="Info" tooltip="Info" />
      </Popover>
    </VariantShowcase>

    <H2>Props</H2>
    <PropsTable props={propDefs} />
  </PageLayout>
);
