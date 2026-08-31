import React from 'react';
import { RadioGroup } from '@smworks-cz/ui-kit';

const col: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 24 };
const noop = () => {};

const platba = [
  { value: 'karta', label: 'Platba kartou online' },
  { value: 'prevod', label: 'Bankovní převod' },
  { value: 'dobirka', label: 'Dobírka (+ 39 Kč)' },
  { value: 'splatky', label: 'Nákup na splátky', disabled: true },
];

export const Default = () => (
  <RadioGroup
    label="Způsob platby"
    options={platba}
    value="karta"
    onChange={noop}
    helperText="Platbu kartou zpracovává Comgate."
  />
);

export const Horizontal = () => (
  <RadioGroup
    label="Fakturační období"
    direction="horizontal"
    options={[
      { value: 'mesic', label: 'Měsíčně' },
      { value: 'ctvrtleti', label: 'Čtvrtletně' },
      { value: 'rok', label: 'Ročně' },
    ]}
    value="rok"
    onChange={noop}
  />
);

export const Sizes = () => (
  <div style={col}>
    <RadioGroup
      label="Malý"
      size="sm"
      direction="horizontal"
      options={[{ value: 'a', label: 'Ano' }, { value: 'b', label: 'Ne' }]}
      value="a"
      onChange={noop}
    />
    <RadioGroup
      label="Střední"
      size="md"
      direction="horizontal"
      options={[{ value: 'a', label: 'Ano' }, { value: 'b', label: 'Ne' }]}
      value="a"
      onChange={noop}
    />
    <RadioGroup
      label="Velký"
      size="lg"
      direction="horizontal"
      options={[{ value: 'a', label: 'Ano' }, { value: 'b', label: 'Ne' }]}
      value="a"
      onChange={noop}
    />
  </div>
);

export const WithError = () => (
  <RadioGroup
    label="Způsob doručení"
    options={[
      { value: 'ppl', label: 'PPL - doručení na adresu' },
      { value: 'zasilkovna', label: 'Zásilkovna - výdejní místo' },
      { value: 'osobne', label: 'Osobní odběr v Brně' },
    ]}
    value=""
    onChange={noop}
    error="Vyberte způsob doručení"
  />
);
