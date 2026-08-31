import React from 'react';
import { Tooltip, Button } from '@smworks-cz/ui-kit';

// The Tooltip has no controlled `open` prop - it opens on a real pointer
// enter. The stories drive that event so the card shows the trigger AND the
// tooltip together.
const useAutoHover = () => {
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    ref.current?.querySelectorAll('button').forEach((el) => {
      const r = el.getBoundingClientRect();
      el.dispatchEvent(new MouseEvent('mouseover', {
        bubbles: true,
        cancelable: true,
        clientX: r.left + r.width / 2,
        clientY: r.top + r.height / 2,
      }));
    });
  }, []);
  return ref;
};

export const Default = () => {
  const ref = useAutoHover();
  return (
    <div ref={ref} style={{ display: 'flex', justifyContent: 'center', paddingTop: 90 }}>
      <Tooltip content="Uložit změny (Ctrl+S)">
        <Button variant="outline">Uložit</Button>
      </Tooltip>
    </div>
  );
};

export const Positions = () => {
  const ref = useAutoHover();
  return (
    <div
      ref={ref}
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        rowGap: 100,
        columnGap: 180,
        justifyItems: 'center',
        alignItems: 'center',
        padding: '60px 40px',
      }}
    >
      <Tooltip content="Nahoře" position="top"><Button variant="outline" size="sm">Top</Button></Tooltip>
      <Tooltip content="Vpravo" position="right"><Button variant="outline" size="sm">Right</Button></Tooltip>
      <Tooltip content="Vlevo" position="left"><Button variant="outline" size="sm">Left</Button></Tooltip>
      <Tooltip content="Dole" position="bottom"><Button variant="outline" size="sm">Bottom</Button></Tooltip>
    </div>
  );
};

export const RichContent = () => {
  const ref = useAutoHover();
  return (
    <div ref={ref} style={{ display: 'flex', justifyContent: 'center', paddingTop: 120 }}>
      <Tooltip
        position="top"
        style={{ whiteSpace: 'normal', maxWidth: 260 }}
        content={
          <div>
            <div style={{ fontFamily: "'Zalando Sans Expanded', sans-serif", fontWeight: 700, marginBottom: 4 }}>
              Nevyřízené objednávky
            </div>
            <div style={{ lineHeight: 1.5 }}>
              Počítá objednávky ve stavu Nová a Rezervovaná, které čekají na naskladnění.
            </div>
          </div>
        }
      >
        <Button variant="outline" size="sm">Co se počítá?</Button>
      </Tooltip>
    </div>
  );
};
