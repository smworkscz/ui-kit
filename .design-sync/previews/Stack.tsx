import React from 'react';
import { Stack, Button, Input, Tag, Divider } from '@smworks-cz/ui-kit';

const box = (h?: number): React.CSSProperties => ({
  background: 'rgba(0,0,0,0.045)',
  border: '1px solid rgba(0,0,0,0.08)',
  borderRadius: 6,
  padding: '8px 14px',
  fontSize: 13,
  height: h,
  display: 'flex',
  alignItems: 'center',
  boxSizing: 'border-box',
});

const frame: React.CSSProperties = {
  border: '1px dashed rgba(0,0,0,0.18)',
  borderRadius: 8,
  padding: 10,
};

const caption: React.CSSProperties = { fontSize: 12, opacity: 0.5, marginBottom: 6 };

export const Basic = () => (
  <div style={{ maxWidth: 340 }}>
    <Stack gap={16}>
      <Input label="Jméno a příjmení" placeholder="Jana Nováková" />
      <Input label="E-mail" placeholder="jana.novakova@smworks.cz" />
      <Divider />
      <Stack direction="row" gap={8} justify="end">
        <Button size="sm" variant="secondary">Zrušit</Button>
        <Button size="sm">Uložit kontakt</Button>
      </Stack>
    </Stack>
  </div>
);

export const Directions = () => (
  <div style={{ display: 'grid', gap: 16, maxWidth: 460 }}>
    <div>
      <div style={caption}>direction="column" — výchozí</div>
      <div style={frame}>
        <Stack gap={8}>
          <div style={box()}>Objednávky</div>
          <div style={box()}>Fakturace</div>
          <div style={box()}>Sklad</div>
        </Stack>
      </div>
    </div>
    <div>
      <div style={caption}>direction="row"</div>
      <div style={frame}>
        <Stack direction="row" gap={8}>
          <div style={box()}>Objednávky</div>
          <div style={box()}>Fakturace</div>
          <div style={box()}>Sklad</div>
        </Stack>
      </div>
    </div>
  </div>
);

export const Gaps = () => (
  <div style={{ display: 'grid', gap: 14, maxWidth: 460 }}>
    {[4, 12, 24].map((g) => (
      <div key={g}>
        <div style={caption}>gap={`{${g}}`}</div>
        <Stack direction="row" gap={g}>
          <Tag label="Praha" />
          <Tag label="Brno" />
          <Tag label="Ostrava" />
        </Stack>
      </div>
    ))}
  </div>
);

export const Alignment = () => (
  <div style={{ display: 'grid', gap: 14, maxWidth: 460 }}>
    {(['start', 'center', 'end', 'stretch'] as const).map((a) => (
      <div key={a}>
        <div style={caption}>align="{a}"</div>
        <div style={{ ...frame, height: 76 }}>
          <Stack direction="row" gap={8} align={a} style={{ height: '100%' }}>
            <div style={box(a === 'stretch' ? undefined : 26)}>Krátký</div>
            <div style={box(a === 'stretch' ? undefined : 44)}>Střední</div>
            <div style={box(a === 'stretch' ? undefined : 56)}>Vysoký</div>
          </Stack>
        </div>
      </div>
    ))}
  </div>
);

export const Justify = () => (
  <div style={{ display: 'grid', gap: 14, maxWidth: 460 }}>
    {(['start', 'center', 'end', 'between', 'around'] as const).map((j) => (
      <div key={j}>
        <div style={caption}>justify="{j}"</div>
        <div style={frame}>
          <Stack direction="row" gap={8} justify={j} fullWidth>
            <div style={box()}>Zpět</div>
            <div style={box()}>Náhled</div>
            <div style={box()}>Odeslat</div>
          </Stack>
        </div>
      </div>
    ))}
  </div>
);

export const Wrap = () => (
  <div style={{ maxWidth: 300 }}>
    <div style={caption}>wrap — zalamování do dalších řádků</div>
    <div style={frame}>
      <Stack direction="row" gap={8} wrap>
        <Tag label="Kancelářské potřeby" />
        <Tag label="Nábytek" />
        <Tag label="Skladem" />
        <Tag label="Doprava zdarma" />
        <Tag label="Akce" />
        <Tag label="Novinka" />
      </Stack>
    </div>
  </div>
);
