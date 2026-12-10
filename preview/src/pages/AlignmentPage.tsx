import React, { useState } from 'react';
import { PlusIcon, MagnifyingGlassIcon } from '@phosphor-icons/react';
import {
  Button,
  Input,
  Select,
  Combobox,
  DatePicker,
  NumberInput,
  PhoneInput,
  SegmentedControl,
  Tabs,
  Tab,
  controlHeight,
} from '../../../src';
import type { ControlSize } from '../../../src';
import { PageLayout, H1, H2, Paragraph, Code, InfoBox } from './shared';

const SIZES: ControlSize[] = ['xs', 'sm', 'md', 'lg'];

const options = [
  { value: 'a', label: 'Možnost A' },
  { value: 'b', label: 'Možnost B' },
];

const rowStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'flex-end',
  overflowX: 'auto',
  gap: 8,
  padding: '12px 0',
};

const cell = (width?: number): React.CSSProperties => ({ width, flexShrink: 0 });

const Row: React.FC<{ size: ControlSize; withLabel?: boolean }> = ({ size, withLabel }) => {
  const [seg, setSeg] = useState('a');
  const [tab, setTab] = useState('a');
  const [num, setNum] = useState(5);
  const [combo, setCombo] = useState<string | null>(null);
  const label = (text: string) => (withLabel ? text : undefined);

  return (
    <div style={rowStyle} data-align-row={`${size}${withLabel ? '-label' : ''}`}>
      <div data-align-cell="button-primary"><Button size={size}>Primary</Button></div>
      <div data-align-cell="button-secondary"><Button size={size} variant="secondary">Secondary</Button></div>
      <div data-align-cell="button-outline"><Button size={size} variant="outline">Outline</Button></div>
      <div data-align-cell="button-ghost"><Button size={size} variant="ghost">Ghost</Button></div>
      <div data-align-cell="button-danger"><Button size={size} variant="danger">Danger</Button></div>
      <div data-align-cell="button-icon"><Button size={size} variant="outline" icon={<PlusIcon />} aria-label="Přidat" /></div>
      <div data-align-cell="input" style={cell(160)}>
        <Input fullWidth size={size} label={label('Input')} placeholder="Hledat" icon={<MagnifyingGlassIcon />} />
      </div>
      <div data-align-cell="select" style={cell(160)}>
        <Select size={size} label={label('Select')} options={options} placeholder="Vyberte" />
      </div>
      <div data-align-cell="combobox" style={cell(160)}>
        <Combobox fullWidth size={size} label={label('Combobox')} options={options} placeholder="Hledat" value={combo} onChange={setCombo} />
      </div>
      <div data-align-cell="datepicker" style={cell(170)}>
        <DatePicker fullWidth size={size} label={label('DatePicker')} />
      </div>
      <div data-align-cell="numberinput" style={cell(120)}>
        <NumberInput fullWidth size={size} label={label('NumberInput')} value={num} onChange={setNum} />
      </div>
      <div data-align-cell="phoneinput" style={cell(200)}>
        <PhoneInput size={size} label={label('PhoneInput')} />
      </div>
      <div data-align-cell="segmented">
        <SegmentedControl size={size} data={options} value={seg} onChange={setSeg} />
      </div>
      <div data-align-cell="tabs">
        <Tabs size={size} variant="pills" value={tab} onChange={setTab}>
          <Tab value="a" label="Tab A" />
          <Tab value="b" label="Tab B" />
        </Tabs>
      </div>
    </div>
  );
};

export const AlignmentPage: React.FC = () => (
  <PageLayout>
    <H1>Zarovnání</H1>
    <Paragraph large>
      Všechny ovládací prvky sdílejí jednu škálu výšek. Tlačítka a pole stejné velikosti vedle sebe mají stejnou
      výšku i spodní hranu, ve světlém i tmavém motivu.
    </Paragraph>
    <InfoBox>
      Škála <Code>controlHeight</Code>:{' '}
      {SIZES.map((s) => `${s} ${controlHeight[s]} px`).join(' / ')}. Pevná výška, <Code>box-sizing: border-box</Code>{' '}
      a vždy 1px rámeček, takže varianta nikdy nezmění rozměr.
    </InfoBox>

    {SIZES.map((size) => (
      <React.Fragment key={size}>
        <H2>{`${size} (${controlHeight[size]} px)`}</H2>
        <Row size={size} />
        <Row size={size} withLabel />
      </React.Fragment>
    ))}
  </PageLayout>
);
