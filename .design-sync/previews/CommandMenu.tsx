import React from 'react';
import { CommandMenu, Button } from '@smworks-cz/ui-kit';
import type { CommandGroup } from '@smworks-cz/ui-kit';
import {
  PlusIcon,
  PencilSimpleIcon,
  TrashIcon,
  MagnifyingGlassIcon,
  UserIcon,
  GearIcon,
  SignOutIcon,
} from '@phosphor-icons/react';

const noop = () => {};

const groups: CommandGroup[] = [
  {
    label: 'Akce',
    items: [
      { id: 'new', label: 'Nová objednávka', description: 'Vytvořit prázdnou objednávku', icon: <PlusIcon size={16} />, shortcut: '⌘N', onSelect: noop },
      { id: 'edit', label: 'Upravit zákazníka', description: 'Otevřít kartu zákazníka', icon: <PencilSimpleIcon size={16} />, shortcut: '⌘E', onSelect: noop },
      { id: 'delete', label: 'Stornovat objednávku', description: 'Nevratná akce', icon: <TrashIcon size={16} />, shortcut: '⌘⌫', onSelect: noop },
    ],
  },
  {
    label: 'Navigace',
    items: [
      { id: 'search', label: 'Hledat', description: 'Fulltextové vyhledávání', icon: <MagnifyingGlassIcon size={16} />, shortcut: '⌘K', onSelect: noop },
      { id: 'settings', label: 'Nastavení', description: 'Konfigurace aplikace', icon: <GearIcon size={16} />, onSelect: noop },
    ],
  },
];

export const Default = () => (
  <>
    <Button variant="outline">Otevřít příkazy</Button>
    <CommandMenu open onClose={noop} groups={groups} />
  </>
);

export const SingleGroup = () => (
  <>
    <Button variant="outline">Otevřít příkazy</Button>
    <CommandMenu
      open
      onClose={noop}
      placeholder="Vyhledat akci..."
      groups={[
        {
          label: 'Účet',
          items: [
            { id: 'profile', label: 'Profil', icon: <UserIcon size={16} />, onSelect: noop },
            { id: 'settings', label: 'Nastavení', icon: <GearIcon size={16} />, onSelect: noop },
            { id: 'logout', label: 'Odhlásit se', icon: <SignOutIcon size={16} />, onSelect: noop },
          ],
        },
      ]}
    />
  </>
);
