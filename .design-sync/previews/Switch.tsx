import React from 'react';
import { Switch } from '@smworks-cz/ui-kit';

const col: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 14 };
const noop = () => {};

export const Default = () => (
  <div style={col}>
    <Switch checked label="Dvoufázové ověření" onChange={noop} />
    <Switch label="Zasílat týdenní souhrn" onChange={noop} />
  </div>
);

export const Sizes = () => (
  <div style={col}>
    <Switch size="sm" checked label="Malý" onChange={noop} />
    <Switch size="md" checked label="Střední" onChange={noop} />
    <Switch size="lg" checked label="Velký" onChange={noop} />
  </div>
);

export const States = () => (
  <div style={col}>
    <Switch label="Vypnuto" onChange={noop} />
    <Switch checked label="Zapnuto" onChange={noop} />
    <Switch disabled label="Zakázáno a vypnuto" onChange={noop} />
    <Switch disabled checked label="Zakázáno a zapnuto" onChange={noop} />
  </div>
);

export const SettingsList = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: 320 }}>
    <Switch checked label="Notifikace o nových objednávkách" onChange={noop} />
    <Switch checked label="Automatické vystavení faktury" onChange={noop} />
    <Switch label="Veřejný profil obchodu" onChange={noop} />
    <Switch disabled label="Beta funkce (nedostupné v tarifu Start)" onChange={noop} />
  </div>
);
