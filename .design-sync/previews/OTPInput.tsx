import React from 'react';
import { OTPInput } from '@smworks-cz/ui-kit';

const col: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 24 };
const noop = () => {};

export const Default = () => (
  <OTPInput label="Ověřovací kód" value="482915" onChange={noop} />
);

export const Lengths = () => (
  <div style={col}>
    <OTPInput label="4místný kód z SMS" length={4} value="7301" onChange={noop} />
    <OTPInput label="6místný kód z aplikace" length={6} value="482915" onChange={noop} />
  </div>
);

export const WithSeparator = () => (
  <div style={col}>
    <OTPInput label="Kód ve skupinách po třech" length={6} separatorAfter={3} value="482915" onChange={noop} />
    <OTPInput
      label="Aktivační klíč"
      length={8}
      separatorAfter={4}
      separator={<span style={{ fontSize: 14 }}>&bull;</span>}
      value="52840173"
      onChange={noop}
    />
  </div>
);

export const States = () => (
  <div style={col}>
    <OTPInput label="Rozepsaný kód" value="482" onChange={noop} />
    <OTPInput label="Neplatný kód" value="111111" error="Kód vypršel, nechte si poslat nový" onChange={noop} />
    <OTPInput label="Čeká na odeslání SMS" value="" disabled onChange={noop} />
  </div>
);
