import React from 'react';
import { Navbar, Button, Avatar, IconButton } from '@smworks-cz/ui-kit';
import { MagnifyingGlassIcon, BellIcon } from '@phosphor-icons/react';

const frame: React.CSSProperties = {
  width: '100%',
  borderRadius: 12,
  overflow: 'hidden',
  border: '1px solid rgba(0,0,0,0.08)',
};

const logo: React.CSSProperties = {
  fontFamily: "'Zalando Sans Expanded', sans-serif",
  fontWeight: 700,
  fontSize: 16,
};

const link: React.CSSProperties = {
  padding: '6px 14px',
  borderRadius: 8,
  cursor: 'pointer',
  fontSize: 14,
  fontFamily: "'Zalando Sans', sans-serif",
  fontWeight: 500,
  color: 'inherit',
  opacity: 0.7,
};

const activeLink: React.CSSProperties = { ...link, opacity: 1, color: '#FC4F00' };

export const Basic = () => (
  <div style={frame}>
    <Navbar
      sticky={false}
      logo={<span style={logo}>SMWORKS</span>}
      actions={
        <>
          <IconButton label="Hledat" variant="ghost" size="sm" icon={<MagnifyingGlassIcon size={18} />} />
          <IconButton label="Oznámení" variant="ghost" size="sm" icon={<BellIcon size={18} />} />
          <Avatar initials="JN" size="sm" />
        </>
      }
    >
      <span style={activeLink}>Přehled</span>
      <span style={link}>Objednávky</span>
      <span style={link}>Zákazníci</span>
      <span style={link}>Nastavení</span>
    </Navbar>
  </div>
);

export const WithoutNav = () => (
  <div style={frame}>
    <Navbar
      sticky={false}
      logo={<span style={logo}>Zákaznický portál</span>}
      actions={<Button size="sm">Přihlásit se</Button>}
    />
  </div>
);

export const Solid = () => (
  <div style={frame}>
    <Navbar
      sticky={false}
      glass={false}
      logo={<span style={logo}>Fakturace</span>}
      actions={<Button size="sm" variant="outline">Kontakt</Button>}
    >
      <span style={activeLink}>Domů</span>
      <span style={link}>Ceník</span>
      <span style={link}>Dokumentace</span>
    </Navbar>
  </div>
);
