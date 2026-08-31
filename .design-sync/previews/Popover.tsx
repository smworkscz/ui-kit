import React from 'react';
import { Popover, Button, Divider } from '@smworks-cz/ui-kit';

// The Popover has no controlled `open` prop - it opens from a real pointer
// event on its trigger. The stories drive that event so the card shows the
// trigger AND the open panel.
const useAutoOpen = (type: 'click' | 'mouseover') => {
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    ref.current?.querySelectorAll('button').forEach((el) => {
      const r = el.getBoundingClientRect();
      el.dispatchEvent(new MouseEvent(type, {
        bubbles: true,
        cancelable: true,
        clientX: r.left + r.width / 2,
        clientY: r.top + r.height / 2,
      }));
    });
  }, [type]);
  return ref;
};

const center: React.CSSProperties = { display: 'flex', justifyContent: 'center' };
const label: React.CSSProperties = { fontFamily: "'Zalando Sans Expanded', sans-serif", fontWeight: 700, fontSize: 13, marginBottom: 6 };
const body: React.CSSProperties = { fontFamily: "'Zalando Sans', sans-serif", fontSize: 13, lineHeight: 1.5, color: '#333' };

export const Default = () => {
  const ref = useAutoOpen('click');
  return (
    <div ref={ref} style={center}>
      <Popover
        content={
          <div style={{ maxWidth: 240 }}>
            <div style={label}>Stav objednávky</div>
            <div style={body}>OBJ-2481 byla předána dopravci 14. 5. v 8:20. Doručení očekáváme do dvou pracovních dnů.</div>
          </div>
        }
      >
        <Button variant="outline">Detail stavu</Button>
      </Popover>
    </div>
  );
};

export const RichContent = () => {
  const ref = useAutoOpen('click');
  return (
    <div ref={ref} style={center}>
      <Popover
        content={
          <div style={{ width: 260 }}>
            <div style={label}>Novák s.r.o.</div>
            <div style={{ ...body, marginBottom: 10 }}>IČO 27412508 · DIČ CZ27412508</div>
            <Divider />
            <div style={{ ...body, margin: '10px 0 12px' }}>Kredit 24 500 Kč · splatnost 14 dní</div>
            <div style={{ display: 'flex', gap: 8 }}>
              <Button size="sm" variant="outline">Historie</Button>
              <Button size="sm">Otevřít kartu</Button>
            </div>
          </div>
        }
      >
        <Button variant="outline">Zákazník</Button>
      </Popover>
    </div>
  );
};

export const PositionTop = () => {
  const ref = useAutoOpen('click');
  return (
    <div ref={ref} style={{ ...center, paddingTop: 220 }}>
      <Popover
        position="top"
        content={
          <div style={{ maxWidth: 240 }}>
            <div style={label}>Nevyřízené položky</div>
            <div style={body}>3 položky čekají na naskladnění. Termín dodání 22. 5.</div>
          </div>
        }
      >
        <Button variant="outline">Sklad</Button>
      </Popover>
    </div>
  );
};

export const HoverTrigger = () => {
  const ref = useAutoOpen('mouseover');
  return (
    <div ref={ref} style={center}>
      <Popover
        trigger="hover"
        content={
          <div style={{ maxWidth: 240 }}>
            <div style={label}>Sazba DPH</div>
            <div style={body}>Základní sazba 21 % se použije u všech položek bez vlastního nastavení.</div>
          </div>
        }
      >
        <Button variant="outline">Nápověda k DPH</Button>
      </Popover>
    </div>
  );
};
