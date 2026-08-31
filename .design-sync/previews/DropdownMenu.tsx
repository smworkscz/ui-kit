import React from 'react';
import { DropdownMenu, Button } from '@smworks-cz/ui-kit';
import {
  PencilSimpleIcon,
  CopyIcon,
  TrashIcon,
  UserCircleIcon,
  GearIcon,
  SignOutIcon,
  ExportIcon,
} from '@phosphor-icons/react';

const noop = () => {};

// The menu is uncontrolled (it has no `open` prop), so the card opens it by
// clicking the trigger wrapper once on mount.
const AutoOpen: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    const trigger = ref.current?.firstElementChild?.firstElementChild as HTMLElement | null;
    trigger?.click();
  }, []);
  return <div ref={ref}>{children}</div>;
};

export const Default = () => (
  <AutoOpen>
    <DropdownMenu
      trigger={<Button variant="outline">Akce</Button>}
      items={[
        { label: 'Upravit', icon: <PencilSimpleIcon size={16} />, shortcut: '⌘E', onClick: noop },
        { label: 'Duplikovat', icon: <CopyIcon size={16} />, shortcut: '⌘D', onClick: noop },
        { label: 'Exportovat', icon: <ExportIcon size={16} />, onClick: noop },
        { divider: true, label: '' },
        { label: 'Smazat', icon: <TrashIcon size={16} />, danger: true, shortcut: '⌘⌫', onClick: noop },
      ]}
    />
  </AutoOpen>
);

export const WithCategories = () => (
  <AutoOpen>
    <DropdownMenu
      trigger={<Button variant="outline">Jan Novák</Button>}
      items={[
        { category: 'Účet', label: '' },
        { label: 'Profil', icon: <UserCircleIcon size={16} />, onClick: noop },
        { label: 'Nastavení', icon: <GearIcon size={16} />, onClick: noop },
        { category: 'Relace', label: '' },
        { label: 'Odhlásit se', icon: <SignOutIcon size={16} />, danger: true, onClick: noop },
      ]}
    />
  </AutoOpen>
);

export const DisabledItem = () => (
  <AutoOpen>
    <DropdownMenu
      trigger={<Button variant="outline">Objednávka</Button>}
      items={[
        { label: 'Upravit', icon: <PencilSimpleIcon size={16} />, onClick: noop },
        { label: 'Expedovat', icon: <ExportIcon size={16} />, disabled: true, onClick: noop },
        { divider: true, label: '' },
        { label: 'Stornovat', icon: <TrashIcon size={16} />, danger: true, onClick: noop },
      ]}
    />
  </AutoOpen>
);
