import React from 'react';
import { AppSidebar, SidebarItem } from '@smworks-cz/ui-kit';
import {
  HouseIcon,
  ReceiptIcon,
  UsersIcon,
  ChartBarIcon,
  FolderIcon,
  GearIcon,
} from '@phosphor-icons/react';

const shell: React.CSSProperties = {
  display: 'flex',
  height: 380,
  borderRadius: 12,
  overflow: 'hidden',
  border: '1px solid rgba(0,0,0,0.08)',
};

const canvas: React.CSSProperties = {
  flex: 1,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontFamily: "'Zalando Sans', sans-serif",
  fontSize: 14,
  color: 'rgba(0,0,0,0.35)',
  backgroundColor: 'rgba(0,0,0,0.015)',
};

const brand: React.CSSProperties = {
  fontFamily: "'Zalando Sans Expanded', sans-serif",
  fontWeight: 700,
  fontSize: 14,
  letterSpacing: '0.02em',
  padding: '6px 10px 14px',
};

const nav: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 2 };

export const Basic = () => (
  <div style={shell}>
    <AppSidebar>
      <div style={brand}>SMWORKS</div>
      <div style={nav}>
        <SidebarItem label="Přehled" icon={<HouseIcon size={18} />} active />
        <SidebarItem label="Objednávky" icon={<ReceiptIcon size={18} />} />
        <SidebarItem label="Zákazníci" icon={<UsersIcon size={18} />} />
        <SidebarItem label="Statistiky" icon={<ChartBarIcon size={18} />} />
        <SidebarItem label="Nastavení" icon={<GearIcon size={18} />} />
      </div>
    </AppSidebar>
    <div style={canvas}>Obsah stránky</div>
  </div>
);

export const WithGroups = () => (
  <div style={shell}>
    <AppSidebar width={280}>
      <div style={brand}>SMWORKS</div>
      <div style={nav}>
        <SidebarItem label="Přehled" icon={<HouseIcon size={18} />} />
        <SidebarItem label="Projekty" icon={<FolderIcon size={18} />} defaultExpanded>
          <SidebarItem label="Aktivní" active />
          <SidebarItem label="Archivované" />
          <SidebarItem label="Šablony" />
        </SidebarItem>
        <SidebarItem label="Zákazníci" icon={<UsersIcon size={18} />} />
        <SidebarItem label="Nastavení" icon={<GearIcon size={18} />} />
      </div>
    </AppSidebar>
    <div style={canvas}>Detail projektu</div>
  </div>
);

export const Collapsed = () => (
  <div style={shell}>
    <AppSidebar collapsed>
      <div style={nav}>
        <SidebarItem label="Přehled" icon={<HouseIcon size={18} />} active collapsed />
        <SidebarItem label="Objednávky" icon={<ReceiptIcon size={18} />} collapsed />
        <SidebarItem label="Zákazníci" icon={<UsersIcon size={18} />} collapsed />
        <SidebarItem label="Statistiky" icon={<ChartBarIcon size={18} />} collapsed />
        <SidebarItem label="Nastavení" icon={<GearIcon size={18} />} collapsed />
      </div>
    </AppSidebar>
    <div style={canvas}>Obsah stránky</div>
  </div>
);
