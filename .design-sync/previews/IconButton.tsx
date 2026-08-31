import React from 'react';
import { IconButton } from '@smworks-cz/ui-kit';
import {
  PencilSimple,
  Trash,
  DotsThreeVertical,
  Heart,
  DownloadSimple,
  ArrowClockwise,
  Copy,
  Eye,
} from '@phosphor-icons/react';

const row: React.CSSProperties = { display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' };

export const Variants = () => (
  <div style={row}>
    <IconButton icon={<PencilSimple size={16} weight="bold" />} label="Upravit" variant="default" />
    <IconButton icon={<Copy size={16} weight="bold" />} label="Duplikovat" variant="ghost" />
    <IconButton icon={<DownloadSimple size={16} weight="bold" />} label="Stáhnout" variant="outline" />
    <IconButton icon={<Trash size={16} weight="bold" />} label="Smazat" variant="danger" />
  </div>
);

export const Sizes = () => (
  <div style={row}>
    <IconButton icon={<Heart size={16} weight="bold" />} label="Oblíbené" size="xs" variant="outline" />
    <IconButton icon={<Heart size={16} weight="bold" />} label="Oblíbené" size="sm" variant="outline" />
    <IconButton icon={<Heart size={16} weight="bold" />} label="Oblíbené" size="md" variant="outline" />
    <IconButton icon={<Heart size={16} weight="bold" />} label="Oblíbené" size="lg" variant="outline" />
  </div>
);

export const States = () => (
  <div style={row}>
    <IconButton icon={<ArrowClockwise size={16} weight="bold" />} label="Načítání" loading />
    <IconButton icon={<ArrowClockwise size={16} weight="bold" />} label="Načítání" loading variant="outline" />
    <IconButton icon={<PencilSimple size={16} weight="bold" />} label="Upravit" disabled />
    <IconButton icon={<Trash size={16} weight="bold" />} label="Smazat" variant="danger" disabled />
  </div>
);

export const RowActions = () => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 12,
      width: 300,
      padding: '10px 12px',
      border: '1px solid rgba(0,0,0,0.1)',
      borderRadius: 8,
    }}
  >
    <span style={{ fontFamily: "'Zalando Sans', sans-serif", fontSize: 14, color: '#1a1a1a' }}>
      Faktura 2025-0148
    </span>
    <div style={{ display: 'flex', gap: 2 }}>
      <IconButton icon={<Eye size={16} weight="bold" />} label="Zobrazit" variant="ghost" size="sm" />
      <IconButton icon={<PencilSimple size={16} weight="bold" />} label="Upravit" variant="ghost" size="sm" />
      <IconButton icon={<Trash size={16} weight="bold" />} label="Smazat" variant="danger" size="sm" />
      <IconButton icon={<DotsThreeVertical size={16} weight="bold" />} label="Více akcí" variant="ghost" size="sm" />
    </div>
  </div>
);
