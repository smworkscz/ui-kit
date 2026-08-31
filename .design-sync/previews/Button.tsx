import React from 'react';
import { Button } from '@smworks-cz/ui-kit';
import { Plus, ArrowRight, DownloadSimple } from '@phosphor-icons/react';

const row: React.CSSProperties = { display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' };

export const Variants = () => (
  <div style={row}>
    <Button variant="primary">Uložit změny</Button>
    <Button variant="secondary">Zrušit</Button>
    <Button variant="outline">Zobrazit detail</Button>
    <Button variant="danger">Smazat účet</Button>
    <Button variant="danger-outline">Odebrat</Button>
  </div>
);

export const Sizes = () => (
  <div style={row}>
    <Button size="sm">Malé</Button>
    <Button size="md">Střední</Button>
    <Button size="lg">Velké</Button>
  </div>
);

export const WithIcons = () => (
  <div style={row}>
    <Button icon={<Plus size={16} weight="bold" />}>Přidat položku</Button>
    <Button variant="secondary" icon={<DownloadSimple size={16} weight="bold" />}>Stáhnout report</Button>
    <Button variant="outline" icon={<ArrowRight size={16} weight="bold" />} iconPosition="right">Pokračovat</Button>
    <Button icon={<Plus size={16} weight="bold" />} />
  </div>
);

export const States = () => (
  <div style={row}>
    <Button loading>Načítání</Button>
    <Button loading loadingPosition="after-text" variant="secondary">Ukládání</Button>
    <Button disabled>Nedostupné</Button>
  </div>
);

export const FullWidth = () => (
  <div style={{ maxWidth: 360 }}>
    <Button fullWidth icon={<Plus size={16} weight="bold" />}>Vytvořit novou objednávku</Button>
  </div>
);
