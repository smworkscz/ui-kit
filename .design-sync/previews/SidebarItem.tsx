import React from 'react';
import { AppSidebar, SidebarItem } from '@smworks-cz/ui-kit';
import {
  HouseIcon,
  ReceiptIcon,
  UsersIcon,
  ChartBarIcon,
  FolderIcon,
  GearIcon,
  ShieldIcon,
  BellIcon,
} from '@phosphor-icons/react';

const shell: React.CSSProperties = {
  display: 'flex',
  height: 340,
  borderRadius: 12,
  overflow: 'hidden',
  border: '1px solid rgba(0,0,0,0.08)',
  width: 'fit-content',
};

const nav: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 2 };

export const Basic = () => (
  <div style={shell}>
    <AppSidebar>
      <div style={nav}>
        <SidebarItem label="Přehled" icon={<HouseIcon size={18} />} active />
        <SidebarItem label="Objednávky" icon={<ReceiptIcon size={18} />} />
        <SidebarItem label="Zákazníci" icon={<UsersIcon size={18} />} />
        <SidebarItem label="Statistiky" icon={<ChartBarIcon size={18} />} />
      </div>
    </AppSidebar>
  </div>
);

export const NestedGroups = () => (
  <div style={shell}>
    <AppSidebar>
      <div style={nav}>
        <SidebarItem label="Přehled" icon={<HouseIcon size={18} />} />
        <SidebarItem label="Projekty" icon={<FolderIcon size={18} />} defaultExpanded>
          <SidebarItem label="Aktivní" active />
          <SidebarItem label="Archivované" />
          <SidebarItem label="Šablony" />
        </SidebarItem>
        <SidebarItem label="Nastavení" icon={<GearIcon size={18} />} defaultExpanded>
          <SidebarItem label="Zabezpečení" icon={<ShieldIcon size={16} />} />
          <SidebarItem label="Notifikace" icon={<BellIcon size={16} />} />
        </SidebarItem>
      </div>
    </AppSidebar>
  </div>
);

export const States = () => (
  <div style={shell}>
    <AppSidebar>
      <div style={nav}>
        <SidebarItem label="Aktivní položka" icon={<HouseIcon size={18} />} active />
        <SidebarItem label="Výchozí položka" icon={<ReceiptIcon size={18} />} />
        <SidebarItem label="Nedostupné" icon={<ChartBarIcon size={18} />} disabled />
        <SidebarItem label="Bez ikony" />
      </div>
    </AppSidebar>
  </div>
);

export const Collapsed = () => (
  <div style={shell}>
    <AppSidebar collapsed>
      <div style={nav}>
        <SidebarItem label="Přehled" icon={<HouseIcon size={18} />} active collapsed />
        <SidebarItem label="Objednávky" icon={<ReceiptIcon size={18} />} collapsed />
        <SidebarItem label="Zákazníci" icon={<UsersIcon size={18} />} collapsed />
        <SidebarItem label="Nastavení" icon={<GearIcon size={18} />} collapsed />
      </div>
    </AppSidebar>
  </div>
);
