import React from 'react';
import { CheckboxGroup, Checkbox } from '@smworks-cz/ui-kit';

const noop = () => {};

export const Default = () => (
  <CheckboxGroup label="Doplňkové služby">
    <Checkbox checked label="Pojištění zásilky" onChange={noop} />
    <Checkbox checked label="Dárkové balení" onChange={noop} />
    <Checkbox label="Expresní doručení do 24 hodin" onChange={noop} />
    <Checkbox label="Zpětný odběr starého spotřebiče" onChange={noop} />
  </CheckboxGroup>
);

export const WithIndeterminate = () => (
  <CheckboxGroup label="Notifikace">
    <Checkbox indeterminate label="Všechny notifikace" onChange={noop} />
    <Checkbox checked label="Nová objednávka" style={{ marginLeft: 24 }} onChange={noop} />
    <Checkbox label="Změna stavu zásilky" style={{ marginLeft: 24 }} onChange={noop} />
    <Checkbox checked label="Týdenní souhrn" style={{ marginLeft: 24 }} onChange={noop} />
  </CheckboxGroup>
);

export const WithError = () => (
  <CheckboxGroup label="Povinné souhlasy" error="Vyberte alespoň jednu možnost">
    <Checkbox label="Souhlasím s obchodními podmínkami" onChange={noop} />
    <Checkbox label="Souhlasím se zpracováním osobních údajů" onChange={noop} />
  </CheckboxGroup>
);
