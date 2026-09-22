import React, { useState } from 'react';
import { Sheet, Button, Select, SegmentedControl } from '../../../src';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable, VariantShowcase } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

const controls: PlaygroundControl[] = [
  { type: 'select', prop: 'side', label: 'Strana', options: ['bottom', 'right', 'left', 'top'], defaultValue: 'bottom' },
  { type: 'boolean', prop: 'disableBodyPadding', label: 'Bez paddingu těla', defaultValue: false },
];

const propDefs: PropDef[] = [
  { name: 'open', type: 'boolean', required: true, description: 'Řídí zobrazení sheetu.' },
  { name: 'onClose', type: '() => void', required: true, description: 'Voláno při zavření.' },
  { name: 'children', type: 'ReactNode', required: true, description: 'Obsah sheetu.' },
  { name: 'side', type: "'bottom' | 'right' | 'left' | 'top'", defaultValue: "'bottom'", description: 'Strana, ze které se sheet vysune.' },
  { name: 'title', type: 'string', description: 'Titulek zobrazený v záhlaví.' },
  { name: 'showClose', type: 'boolean', defaultValue: 'true', description: 'Zobrazí zavírací tlačítko.' },
  { name: 'closeOnOverlay', type: 'boolean', defaultValue: 'true', description: 'Zavřít kliknutím na překryvnou vrstvu.' },
  { name: 'closeOnEscape', type: 'boolean', defaultValue: 'true', description: 'Zavřít klávesou Escape (jen pokud je sheet nejvyšší overlay).' },
  { name: 'initialFocus', type: "'container' | 'first' | RefObject", defaultValue: "'container'", description: 'Kam přesunout fokus po otevření (focus trap, po zavření se fokus vrací).' },
  { name: 'disableBodyPadding', type: 'boolean', defaultValue: 'false', description: 'Vypne výchozí padding těla (20px 24px).' },
  { name: 'bodyClassName', type: 'string', description: 'CSS třída těla.' },
  { name: 'bodyStyle', type: 'CSSProperties', description: 'Inline styly těla.' },
  { name: 'zIndex', type: 'number', description: 'Přepíše z-index. Výchozí čte --sm-ui-z-overlay a zvedá se nad nadřazený overlay.' },
  { name: 'style', type: 'CSSProperties', description: 'Další inline styly.' },
  { name: 'className', type: 'string', description: 'Dodatečná CSS třída.' },
];

const SheetDemo: React.FC<{ side: string; disableBodyPadding: boolean }> = ({ side, disableBodyPadding }) => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Otevřít sheet</Button>
      <Sheet
        open={open}
        onClose={() => setOpen(false)}
        side={side as any}
        title="Filtry"
        disableBodyPadding={disableBodyPadding}
        bodyStyle={disableBodyPadding ? { padding: 12, background: 'rgba(252,79,0,0.06)' } : undefined}
      >
        <p style={{ fontSize: 14, lineHeight: 1.6, margin: 0 }}>
          Obsah vysuvného panelu. Sheet je vhodný pro filtry, nastavení nebo doplňkový obsah.
        </p>
        <div style={{ marginTop: 20, display: 'flex', gap: 8 }}>
          <Button size="sm" onClick={() => setOpen(false)}>Použít filtry</Button>
          <Button size="sm" variant="secondary" onClick={() => setOpen(false)}>Zrušit</Button>
        </div>
      </Sheet>
    </>
  );
};

const MobileFilterDemo: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [client, setClient] = useState<string | null>(null);
  const [sort, setSort] = useState('newest');
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>Mobilní filtr se Selectem</Button>
      <Sheet open={open} onClose={() => setOpen(false)} title="Filtrování a řazení">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Select
            label="Klient"
            placeholder="Všichni klienti"
            options={[{ value: 'lesy', label: 'Lesy ČR' }, { value: 'alza', label: 'Alza' }, { value: 'csob', label: 'ČSOB' }]}
            value={client}
            onChange={setClient}
            clearable
          />
          <SegmentedControl data={[{ value: 'newest', label: 'Nejnovější' }, { value: 'name', label: 'Název' }]} value={sort} onChange={setSort} fullWidth />
          <Button onClick={() => setOpen(false)}>Použít</Button>
        </div>
      </Sheet>
    </>
  );
};

export const SheetPage: React.FC = () => (
  <PageLayout>
    <H1>Sheet</H1>
    <Paragraph large>
      Lehký vysuvný panel, který může přijít z libovolné strany. Na rozdíl od Draweru je odlehčený a výchozí pozice je zdola (mobilní rozhraní).
    </Paragraph>

    <Playground controls={controls} render={(props) => <SheetDemo side={props.side} disableBodyPadding={props.disableBodyPadding as boolean} />} />

    <H2>Select uvnitř Sheetu</H2>
    <VariantShowcase label="Dropdown Selectu se vykreslí nad sheetem a klik do něj sheet nezavře">
      <MobileFilterDemo />
    </VariantShowcase>

    <H2>Props</H2>
    <PropsTable props={propDefs} />
  </PageLayout>
);
