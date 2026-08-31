import React from 'react';
import { Spotlight, Button } from '@smworks-cz/ui-kit';
import type { SpotlightItem } from '@smworks-cz/ui-kit';
import {
  ReceiptIcon,
  UsersIcon,
  GearIcon,
  PlusIcon,
  DownloadSimpleIcon,
} from '@phosphor-icons/react';

const noop = () => {};

const results: SpotlightItem[] = [
  { id: 'objednavky', label: 'Objednávky', description: 'Seznam všech objednávek', category: 'Stránky', icon: <ReceiptIcon size={16} />, onSelect: noop },
  { id: 'zakaznici', label: 'Zákazníci', description: 'Správa zákazníků', category: 'Stránky', icon: <UsersIcon size={16} />, onSelect: noop },
  { id: 'nastaveni', label: 'Nastavení', description: 'Předvolby aplikace', category: 'Stránky', icon: <GearIcon size={16} />, onSelect: noop },
  { id: 'nova', label: 'Nová objednávka', description: 'Vytvořit prázdnou objednávku', category: 'Akce', icon: <PlusIcon size={16} />, onSelect: noop },
  { id: 'export', label: 'Exportovat sestavu', description: 'Stáhnout jako CSV', category: 'Akce', icon: <DownloadSimpleIcon size={16} />, onSelect: noop },
];

export const Default = () => (
  <>
    <Button variant="outline">Hledat v aplikaci</Button>
    <Spotlight open onClose={noop} value="" onChange={noop} results={results} />
  </>
);

export const WithQuery = () => (
  <>
    <Button variant="outline">Hledat v aplikaci</Button>
    <Spotlight
      open
      onClose={noop}
      value="objed"
      onChange={noop}
      results={results.filter((r) => r.label.toLowerCase().includes('objed'))}
    />
  </>
);

export const Loading = () => (
  <>
    <Button variant="outline">Hledat v aplikaci</Button>
    <Spotlight open onClose={noop} value="zákazník" onChange={noop} results={[]} loading />
  </>
);
