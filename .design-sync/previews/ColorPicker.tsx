import React from 'react';
import { ColorPicker } from '@smworks-cz/ui-kit';

const col: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 16, width: 240 };
const noop = () => {};

export const Default = () => (
  <div style={col}>
    <ColorPicker label="Barva značky" value="#FC4F00" onChange={noop} style={{ width: '100%' }} />
    <ColorPicker value="#1a1a1a" onChange={noop} style={{ width: '100%' }} />
  </div>
);

// Popover s mřížkou presetů se otevírá kliknutím — v kartě je picker zavřený.
const stitkyPalette = [
  '#EF3838',
  '#FC4F00',
  '#FFB800',
  '#00A205',
  '#00B8D9',
  '#3B82F6',
  '#8B5CF6',
  '#EC4899',
];

export const BrandPalette = () => (
  <div style={col}>
    <ColorPicker
      label="Primární"
      value="#FC4F00"
      onChange={noop}
      presets={stitkyPalette}
      style={{ width: '100%' }}
    />
    <ColorPicker label="Chyba" value="#EF3838" onChange={noop} style={{ width: '100%' }} />
    <ColorPicker label="Úspěch" value="#00A205" onChange={noop} style={{ width: '100%' }} />
    <ColorPicker label="Info" value="#3B82F6" onChange={noop} style={{ width: '100%' }} />
  </div>
);

export const Disabled = () => (
  <div style={col}>
    <ColorPicker label="Barva šablony" value="#3B82F6" onChange={noop} disabled style={{ width: '100%' }} />
  </div>
);
