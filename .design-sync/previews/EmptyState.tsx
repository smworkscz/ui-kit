import React from 'react';
import { EmptyState, Button } from '@smworks-cz/ui-kit';
import { Plus, Tray, MagnifyingGlass } from '@phosphor-icons/react';

export const WithAction = () => (
  <EmptyState
    icon={<Tray size={48} />}
    title="Zatím žádné objednávky"
    description="Jakmile přijme první objednávka, uvidíte ji zde spolu s jejím stavem a historií."
    action={<Button icon={<Plus size={16} weight="bold" />}>Vytvořit objednávku</Button>}
  />
);

export const NoResults = () => (
  <EmptyState
    icon={<MagnifyingGlass size={48} />}
    title="Nic jsme nenašli"
    description="Zkuste upravit hledaný výraz nebo zrušit část filtrů."
    action={<Button variant="outline">Zrušit filtry</Button>}
  />
);

export const Presets = () => (
  <div style={{ display: 'grid', gap: 32 }}>
    <EmptyState preset="no-data" />
    <EmptyState preset="no-permission" />
    <EmptyState preset="error" />
  </div>
);

export const Sizes = () => (
  <div style={{ display: 'grid', gap: 32 }}>
    <EmptyState size="sm" preset="no-results" />
    <EmptyState size="lg" icon={<Tray size={56} />} title="Prázdný archiv" description="Archiv neobsahuje žádné dokumenty." />
  </div>
);
