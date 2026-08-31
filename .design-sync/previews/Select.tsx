import React from 'react';
import { Select } from '@smworks-cz/ui-kit';

const col: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 16, width: 300 };
const noop = () => {};

const doprava = [
  { value: 'ppl', label: 'PPL - doručení na adresu' },
  { value: 'zasilkovna', label: 'Zásilkovna - výdejní místo' },
  { value: 'balikovna', label: 'Balíkovna' },
  { value: 'osobne', label: 'Osobní odběr v Brně' },
];

const oddeleni = [
  { value: 'obchod', label: 'Obchodní oddělení' },
  { value: 'ucetni', label: 'Účetnictví' },
  { value: 'sklad', label: 'Sklad a expedice' },
  { value: 'podpora', label: 'Zákaznická podpora' },
  { value: 'vyroba', label: 'Výroba', disabled: true },
];

const stitky = [
  { value: 'expedice', label: 'Expedice' },
  { value: 'reklamace', label: 'Reklamace' },
  { value: 'vip', label: 'VIP klient' },
  { value: 'export', label: 'Export' },
];

const stavy = [
  { value: 'nova', label: 'Nová', color: '#3B82F6' },
  { value: 'zpracovani', label: 'Ve zpracování', color: '#FC4F00' },
  { value: 'odeslana', label: 'Odeslaná', color: '#00A205' },
  { value: 'stornovana', label: 'Stornovaná', color: '#EF3838' },
];

export const Default = () => (
  <div style={col}>
    <Select
      label="Způsob dopravy"
      required
      options={doprava}
      value="ppl"
      onChange={noop}
      placeholder="Vyberte dopravce..."
      style={{ width: '100%' }}
    />
    <Select
      label="Oddělení"
      options={oddeleni}
      onChange={noop}
      placeholder="Vyberte oddělení..."
      style={{ width: '100%' }}
    />
  </div>
);

export const Multiple = () => (
  <div style={col}>
    <Select
      label="Štítky objednávky"
      multiple
      options={stitky}
      value={['expedice', 'vip']}
      onChange={noop}
      style={{ width: '100%' }}
    />
    <Select
      label="Notifikace pro"
      multiple
      chipDisplay="count"
      options={oddeleni}
      value={['obchod', 'ucetni', 'podpora']}
      onChange={noop}
      style={{ width: '100%' }}
    />
  </div>
);

export const States = () => (
  <div style={col}>
    <Select
      label="Fakturační měna"
      options={[
        { value: 'czk', label: 'CZK - Česká koruna' },
        { value: 'eur', label: 'EUR - Euro' },
        { value: 'usd', label: 'USD - Americký dolar' },
      ]}
      value="czk"
      onChange={noop}
      clearable
      style={{ width: '100%' }}
    />
    <Select
      label="Způsob platby"
      options={doprava}
      onChange={noop}
      error="Vyberte způsob platby"
      placeholder="Vyberte platbu..."
      style={{ width: '100%' }}
    />
    <Select
      label="Načítáme pobočky"
      options={[]}
      onChange={noop}
      loading
      placeholder="Načítání..."
      style={{ width: '100%' }}
    />
    <Select
      label="Sazba DPH"
      options={[{ value: '21', label: '21 % - základní sazba' }]}
      value="21"
      onChange={noop}
      disabled
      style={{ width: '100%' }}
    />
  </div>
);

export const CustomValue = () => (
  <div style={col}>
    <Select
      label="Stav objednávky"
      options={stavy}
      value="zpracovani"
      onChange={noop}
      style={{ width: '100%' }}
      renderValue={(option) => (
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              background: (option as { color?: string }).color,
              flexShrink: 0,
            }}
          />
          <span>{option.label}</span>
        </span>
      )}
    />
    <Select
      label="Stav faktury"
      options={stavy}
      value="odeslana"
      onChange={noop}
      style={{ width: '100%' }}
      renderValue={(option) => (
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              background: (option as { color?: string }).color,
              flexShrink: 0,
            }}
          />
          <span>{option.label}</span>
        </span>
      )}
    />
  </div>
);
