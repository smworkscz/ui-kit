import React from 'react';
import { Breadcrumb } from '@smworks-cz/ui-kit';
import { HouseIcon, CaretRightIcon, FolderIcon, FileTextIcon } from '@phosphor-icons/react';

const noop = (e: React.MouseEvent) => e.preventDefault();

export const Basic = () => (
  <Breadcrumb
    items={[
      { label: 'Domů', href: '#', onClick: noop },
      { label: 'Objednávky', href: '#', onClick: noop },
      { label: 'OBJ-2481' },
    ]}
  />
);

export const WithIcons = () => (
  <Breadcrumb
    items={[
      { label: 'Domů', href: '#', onClick: noop, icon: <HouseIcon size={14} /> },
      { label: 'Projekty', href: '#', onClick: noop, icon: <FolderIcon size={14} /> },
      { label: 'Rekonstrukce haly', icon: <FileTextIcon size={14} /> },
    ]}
  />
);

export const CustomSeparator = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
    <Breadcrumb
      separator={<CaretRightIcon size={12} />}
      items={[
        { label: 'Nastavení', href: '#', onClick: noop },
        { label: 'Zabezpečení', href: '#', onClick: noop },
        { label: 'Dvoufázové ověření' },
      ]}
    />
    <Breadcrumb
      separator="›"
      items={[
        { label: 'Sklad', href: '#', onClick: noop },
        { label: 'Příjemky', href: '#', onClick: noop },
        { label: 'PR-0093' },
      ]}
    />
  </div>
);
