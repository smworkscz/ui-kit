import React from 'react';
import { Combobox } from '@smworks-cz/ui-kit';

const col: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 16, width: 300 };
const full: React.CSSProperties = { width: '100%' };
const noop = () => {};

const zeme = [
  { value: 'cz', label: 'Česko' },
  { value: 'sk', label: 'Slovensko' },
  { value: 'de', label: 'Německo' },
  { value: 'at', label: 'Rakousko' },
  { value: 'pl', label: 'Polsko' },
  { value: 'hu', label: 'Maďarsko' },
];

const dodavatele = [
  { value: 'alza', label: 'Alza.cz' },
  { value: 'czc', label: 'CZC.cz' },
  { value: 'mall', label: 'Mall.cz' },
  { value: 'datart', label: 'Datart' },
];

export const Default = () => (
  <div style={col}>
    <Combobox
      label="Země doručení"
      options={zeme}
      value="cz"
      onChange={noop}
      placeholder="Hledat zemi..."
      style={full}
    />
    <Combobox
      label="Dodavatel"
      options={dodavatele}
      value=""
      onChange={noop}
      placeholder="Začněte psát název..."
      style={full}
    />
  </div>
);

export const Sizes = () => (
  <div style={col}>
    <Combobox size="sm" label="Malé" options={zeme} value="sk" onChange={noop} style={full} />
    <Combobox size="md" label="Střední" options={zeme} value="cz" onChange={noop} style={full} />
    <Combobox size="lg" label="Velké" options={zeme} value="de" onChange={noop} style={full} />
  </div>
);

export const Multiple = () => (
  <div style={col}>
    <Combobox
      label="Země expedice"
      multiple
      options={zeme}
      value={['cz', 'sk']}
      onChange={noop}
      placeholder="Vyberte země..."
      style={full}
    />
    <Combobox
      label="Sledovaní dodavatelé"
      multiple
      clearable
      options={dodavatele}
      value={['alza', 'czc']}
      onChange={noop}
      style={full}
    />
  </div>
);

export const States = () => (
  <div style={col}>
    <Combobox
      label="Zákazník"
      options={dodavatele}
      value="alza"
      onChange={noop}
      clearable
      style={full}
    />
    <Combobox
      label="Země doručení"
      options={zeme}
      value=""
      onChange={noop}
      placeholder="Hledat zemi..."
      error="Vyberte zemi ze seznamu"
      style={full}
    />
    <Combobox
      label="Načítáme dodavatele"
      options={[]}
      value=""
      onChange={noop}
      loading
      placeholder="Načítání..."
      style={full}
    />
    <Combobox
      label="Fakturační země"
      options={zeme}
      value="cz"
      onChange={noop}
      disabled
      style={full}
    />
  </div>
);
