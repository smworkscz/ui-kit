import React from 'react';
import { CopyButton } from '@smworks-cz/ui-kit';
import { LinkSimple } from '@phosphor-icons/react';

const code: React.CSSProperties = {
  fontFamily: "'SF Mono', ui-monospace, monospace",
  fontSize: 13,
  color: '#1a1a1a',
  background: 'rgba(0,0,0,0.04)',
  padding: '6px 10px',
  borderRadius: 6,
};
const row: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' };

export const Basic = () => (
  <div style={row}>
    <code style={code}>yarn add @smworks-cz/ui-kit</code>
    <CopyButton text="yarn add @smworks-cz/ui-kit" />
  </div>
);

export const Variants = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
    <div style={row}>
      <code style={code}>sk_live_8f42c1a90b3e</code>
      <CopyButton text="sk_live_8f42c1a90b3e" variant="icon" />
    </div>
    <div style={row}>
      <CopyButton text="yarn add @smworks-cz/ui-kit" variant="button" label="Kopírovat příkaz" />
      <CopyButton text="https://app.smworks.cz/objednavky/2481" variant="button" label="Kopírovat odkaz" />
    </div>
  </div>
);

export const Sizes = () => (
  <div style={row}>
    <CopyButton text="CZ65 0800 0000 1920 0014 5399" variant="button" label="Malé" size="sm" />
    <CopyButton text="CZ65 0800 0000 1920 0014 5399" variant="button" label="Střední" size="md" />
    <CopyButton text="CZ65 0800 0000 1920 0014 5399" variant="button" label="Velké" size="lg" />
  </div>
);

export const CustomContent = () => (
  <div style={row}>
    <span style={{ fontFamily: "'Zalando Sans Expanded', sans-serif", fontWeight: 700, fontSize: 14 }}>
      Objednávka OBJ-2481
    </span>
    <CopyButton text="https://app.smworks.cz/objednavky/2481">
      <LinkSimple size={16} weight="bold" />
      <span style={{ fontFamily: "'Zalando Sans', sans-serif", fontSize: 13, color: '#333' }}>
        Kopírovat odkaz
      </span>
    </CopyButton>
  </div>
);
