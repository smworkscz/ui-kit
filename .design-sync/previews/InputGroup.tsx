import React from 'react';
import { InputGroup, Input, Select } from '@smworks-cz/ui-kit';
import { MapPin } from '@phosphor-icons/react';

const col: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 24, width: 360 };
const noop = () => {};

export const Default = () => (
  <div style={col}>
    <InputGroup label="Fakturační adresa">
      <Input placeholder="Ulice a číslo popisné" fullWidth />
      <Input placeholder="Město" fullWidth />
      <Input placeholder="PSČ" fullWidth />
    </InputGroup>
  </div>
);

export const MixedControls = () => (
  <div style={col}>
    <InputGroup label="Doručovací adresa">
      <Input icon={<MapPin size={16} />} placeholder="Ulice a číslo popisné" fullWidth />
      <div style={{ display: 'flex', gap: 8 }}>
        <Input placeholder="Město" fullWidth />
        <Input placeholder="PSČ" style={{ width: 110 }} />
      </div>
      <Select
        value="cz"
        onChange={noop}
        options={[
          { value: 'cz', label: 'Česká republika' },
          { value: 'sk', label: 'Slovensko' },
          { value: 'pl', label: 'Polsko' },
        ]}
        style={{ width: '100%' }}
      />
    </InputGroup>
  </div>
);

export const SideBySide = () => (
  <div style={col}>
    <InputGroup label="Jméno a příjmení">
      <div style={{ display: 'flex', gap: 8 }}>
        <Input placeholder="Jan" fullWidth />
        <Input placeholder="Novák" fullWidth />
      </div>
    </InputGroup>
  </div>
);
