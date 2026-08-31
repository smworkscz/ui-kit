import React from 'react';
import { Card, Button, Badge, Avatar } from '@smworks-cz/ui-kit';

const body: React.CSSProperties = { fontSize: 14, lineHeight: 1.6, margin: 0, opacity: 0.75 };

export const Basic = () => (
  <div style={{ maxWidth: 360 }}>
    <Card title="Měsíční přehled" subtitle="Srpen 2026">
      <p style={body}>
        Celkem 128 objednávek v hodnotě 412 800 Kč. Oproti červenci nárůst o 14 %.
      </p>
    </Card>
  </div>
);

export const WithFooter = () => (
  <div style={{ maxWidth: 380 }}>
    <Card
      title="Fakturační údaje"
      subtitle="Novák s.r.o."
      footer={
        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
          <Button size="sm" variant="secondary">Zrušit</Button>
          <Button size="sm">Uložit</Button>
        </div>
      }
    >
      <p style={body}>
        IČO 27419203, DIČ CZ27419203. Sídlo: Bělohorská 118, 169 00 Praha 6.
      </p>
    </Card>
  </div>
);

export const CustomHeader = () => (
  <div style={{ maxWidth: 380 }}>
    <Card
      header={
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 20, paddingBottom: 0 }}>
          <Avatar initials="JN" size="sm" />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: "'Zalando Sans Expanded', sans-serif", fontWeight: 500, fontSize: 15 }}>
              Jana Nováková
            </div>
            <div style={{ fontSize: 13, opacity: 0.6 }}>Vedoucí projektu</div>
          </div>
          <Badge label="Aktivní" variant="success" />
        </div>
      }
    >
      <p style={body}>Poslední přihlášení dnes v 8:42. Spravuje 6 aktivních zakázek.</p>
    </Card>
  </div>
);

export const Padding = () => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, maxWidth: 840 }}>
    <Card title="None" padding="none"><p style={body}>Bez odsazení</p></Card>
    <Card title="Small" padding="sm"><p style={body}>Odsazení 12 px</p></Card>
    <Card title="Medium" padding="md"><p style={body}>Odsazení 20 px</p></Card>
    <Card title="Large" padding="lg"><p style={body}>Odsazení 28 px</p></Card>
  </div>
);
