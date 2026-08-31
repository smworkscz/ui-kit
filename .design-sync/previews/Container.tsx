import React from 'react';
import { Container, Button, Divider } from '@smworks-cz/ui-kit';

// Container is invisible on its own — the "page" strip behind it makes the
// max-width / padding / centering constraint readable.
const page: React.CSSProperties = {
  background: '#f3f4f6',
  border: '1px dashed rgba(0,0,0,0.18)',
  borderRadius: 10,
  width: '100%',
};

const block: React.CSSProperties = {
  background: '#ffffff',
  border: '1px solid rgba(0,0,0,0.10)',
  borderRadius: 8,
  padding: 16,
};

const heading: React.CSSProperties = {
  fontFamily: "'Zalando Sans Expanded', sans-serif",
  fontWeight: 500,
  fontSize: 16,
  margin: 0,
};

const body: React.CSSProperties = { fontSize: 14, lineHeight: 1.6, margin: 0, opacity: 0.75 };
const caption: React.CSSProperties = { fontSize: 12, opacity: 0.5, marginBottom: 6 };

export const Basic = () => (
  <div style={page}>
    <Container maxWidth={520} padding={24}>
      <div style={block}>
        <h3 style={heading}>Nastavení fakturace</h3>
        <Divider style={{ margin: '12px 0' }} />
        <p style={body}>
          Faktury odesíláme vždy k prvnímu dni v měsíci na adresu
          fakturace@novak.cz. Splatnost je 14 dní.
        </p>
        <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
          <Button size="sm">Uložit</Button>
          <Button size="sm" variant="secondary">Zrušit</Button>
        </div>
      </div>
    </Container>
  </div>
);

export const MaxWidths = () => (
  <div style={{ display: 'grid', gap: 12 }}>
    {[
      { w: 280, label: 'maxWidth={280}' },
      { w: 440, label: 'maxWidth={440}' },
      { w: 640, label: 'maxWidth="sm" — 640 px' },
    ].map((c) => (
      <div key={c.w} style={page}>
        <Container maxWidth={c.w}>
          <div style={{ ...block, padding: 12, textAlign: 'center', fontSize: 13 }}>{c.label}</div>
        </Container>
      </div>
    ))}
  </div>
);

export const Padding = () => (
  <div style={{ display: 'grid', gap: 12 }}>
    <div>
      <div style={caption}>padding={'{0}'}</div>
      <div style={page}>
        <Container maxWidth={520} padding={0}>
          <div style={{ ...block, padding: 12, fontSize: 13 }}>Obsah bez vnitřního odsazení</div>
        </Container>
      </div>
    </div>
    <div>
      <div style={caption}>padding={'{16}'} — výchozí</div>
      <div style={page}>
        <Container maxWidth={520}>
          <div style={{ ...block, padding: 12, fontSize: 13 }}>Obsah s odsazením 16 px</div>
        </Container>
      </div>
    </div>
    <div>
      <div style={caption}>padding={'{40}'}</div>
      <div style={page}>
        <Container maxWidth={520} padding={40}>
          <div style={{ ...block, padding: 12, fontSize: 13 }}>Obsah s odsazením 40 px</div>
        </Container>
      </div>
    </div>
  </div>
);

export const Centered = () => (
  <div style={{ display: 'grid', gap: 12 }}>
    <div>
      <div style={caption}>centered — výchozí, automatické okraje</div>
      <div style={page}>
        <Container maxWidth={360}>
          <div style={{ ...block, padding: 12, textAlign: 'center', fontSize: 13 }}>Vycentrovaný obsah</div>
        </Container>
      </div>
    </div>
    <div>
      <div style={caption}>centered={'{false}'} — zarovnáno vlevo</div>
      <div style={page}>
        <Container maxWidth={360} centered={false}>
          <div style={{ ...block, padding: 12, textAlign: 'center', fontSize: 13 }}>Obsah u levého okraje</div>
        </Container>
      </div>
    </div>
  </div>
);
