import React from 'react';
import { SelectGroup, Select } from '@smworks-cz/ui-kit';

const col: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 24, width: 360 };
const full: React.CSSProperties = { width: '100%' };
const noop = () => {};

const zeme = [
  { value: 'cz', label: 'Česká republika' },
  { value: 'sk', label: 'Slovensko' },
  { value: 'pl', label: 'Polsko' },
  { value: 'at', label: 'Rakousko' },
];

const kraje = [
  { value: 'jmk', label: 'Jihomoravský kraj' },
  { value: 'phk', label: 'Hlavní město Praha' },
  { value: 'msk', label: 'Moravskoslezský kraj' },
  { value: 'plk', label: 'Plzeňský kraj' },
];

const mesta = [
  { value: 'brno', label: 'Brno' },
  { value: 'praha', label: 'Praha' },
  { value: 'ostrava', label: 'Ostrava' },
  { value: 'plzen', label: 'Plzeň' },
];

export const Default = () => (
  <div style={col}>
    <SelectGroup label="Doručovací adresa">
      <Select options={zeme} value="cz" onChange={noop} style={full} />
      <Select options={kraje} value="jmk" onChange={noop} style={full} />
      <Select options={mesta} value="brno" onChange={noop} style={full} />
    </SelectGroup>
  </div>
);

export const Required = () => (
  <div style={col}>
    <SelectGroup label="Fakturační údaje" required>
      <Select
        options={zeme}
        value="cz"
        onChange={noop}
        placeholder="Země..."
        style={full}
      />
      <Select
        options={[
          { value: 'czk', label: 'CZK - Česká koruna' },
          { value: 'eur', label: 'EUR - Euro' },
        ]}
        value="czk"
        onChange={noop}
        style={full}
      />
      <Select
        options={[
          { value: '14', label: 'Splatnost 14 dní' },
          { value: '30', label: 'Splatnost 30 dní' },
          { value: '60', label: 'Splatnost 60 dní' },
        ]}
        onChange={noop}
        placeholder="Vyberte splatnost..."
        error="Splatnost je povinná"
        style={full}
      />
    </SelectGroup>
  </div>
);

export const SideBySide = () => (
  <div style={col}>
    <SelectGroup label="Období reportu">
      <div style={{ display: 'flex', gap: 8 }}>
        <Select
          options={[
            { value: '1', label: 'Leden' },
            { value: '2', label: 'Únor' },
            { value: '3', label: 'Březen' },
          ]}
          value="3"
          onChange={noop}
          style={{ flex: 1 }}
        />
        <Select
          options={[
            { value: '2024', label: '2024' },
            { value: '2025', label: '2025' },
          ]}
          value="2025"
          onChange={noop}
          style={{ width: 120 }}
        />
      </div>
    </SelectGroup>
  </div>
);

export const WithMultiSelect = () => (
  <div style={col}>
    <SelectGroup label="Oprávnění uživatele" required>
      <Select
        options={[
          { value: 'admin', label: 'Administrátor' },
          { value: 'editor', label: 'Editor obsahu' },
          { value: 'ucetni', label: 'Účetnictví' },
          { value: 'ctenar', label: 'Pouze čtení' },
        ]}
        multiple
        value={['editor', 'ucetni']}
        onChange={noop}
        style={full}
      />
      <Select
        options={[
          { value: 'brno', label: 'Pobočka Brno' },
          { value: 'praha', label: 'Pobočka Praha' },
        ]}
        value="brno"
        onChange={noop}
        clearable
        style={full}
      />
    </SelectGroup>
  </div>
);
