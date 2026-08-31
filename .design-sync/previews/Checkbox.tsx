import React from 'react';
import { Checkbox } from '@smworks-cz/ui-kit';

const col: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 12 };
const noop = () => {};

export const Default = () => (
  <div style={col}>
    <Checkbox checked label="Souhlasím s obchodními podmínkami" onChange={noop} />
    <Checkbox label="Chci dostávat novinky e-mailem" onChange={noop} />
  </div>
);

export const Sizes = () => (
  <div style={col}>
    <Checkbox size="sm" checked label="Malý" onChange={noop} />
    <Checkbox size="md" checked label="Střední" onChange={noop} />
    <Checkbox size="lg" checked label="Velký" onChange={noop} />
  </div>
);

export const States = () => (
  <div style={col}>
    <Checkbox label="Nezaškrtnuto" onChange={noop} />
    <Checkbox checked label="Zaškrtnuto" onChange={noop} />
    <Checkbox indeterminate label="Vybrána část položek" onChange={noop} />
    <Checkbox disabled label="Zakázáno" onChange={noop} />
    <Checkbox disabled checked label="Zakázáno a zaškrtnuto" onChange={noop} />
    <Checkbox error="Bez souhlasu nelze pokračovat" label="Souhlasím se zpracováním údajů" onChange={noop} />
  </div>
);
