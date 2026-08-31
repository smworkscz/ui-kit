import React from 'react';
import { PhoneInput } from '@smworks-cz/ui-kit';

const col: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 16, width: 300 };
const full: React.CSSProperties = { width: '100%' };
const noop = () => {};

export const Default = () => (
  <div style={col}>
    <PhoneInput
      label="Telefon"
      value="+420 601 234 567"
      onChange={noop}
      style={full}
    />
    <PhoneInput
      label="Telefon na provozovnu"
      onChange={noop}
      placeholder="601 234 567"
      helperText="Použijeme jej pro potvrzení doručení."
      style={full}
    />
  </div>
);

export const Sizes = () => (
  <div style={col}>
    <PhoneInput size="sm" label="Malé" value="+420 601 234 567" onChange={noop} style={full} />
    <PhoneInput size="md" label="Střední" value="+420 601 234 567" onChange={noop} style={full} />
    <PhoneInput size="lg" label="Velké" value="+420 601 234 567" onChange={noop} style={full} />
  </div>
);

export const Countries = () => (
  <div style={col}>
    <PhoneInput label="Česko" value="+420 601 234 567" onChange={noop} style={full} />
    <PhoneInput label="Slovensko" value="+421 902 112 334" onChange={noop} style={full} />
    <PhoneInput label="Německo" value="+49 151 2345678" onChange={noop} style={full} />
    <PhoneInput label="USA" value="+1 415 555 0132" onChange={noop} style={full} />
  </div>
);

export const States = () => (
  <div style={col}>
    <PhoneInput
      label="Telefon"
      value="+420 601"
      onChange={noop}
      error="Zadejte celé telefonní číslo"
      style={full}
    />
    <PhoneInput
      label="Telefon vlastníka účtu"
      value="+420 601 234 567"
      onChange={noop}
      disabled
      helperText="Číslo lze změnit jen v nastavení účtu."
      style={full}
    />
  </div>
);
