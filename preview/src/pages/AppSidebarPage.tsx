import React, { useState } from 'react';
import { AppSidebar, Button, SidebarItem } from '../../../src';
import { HouseIcon, GearIcon, UsersIcon, ChartBarIcon, FolderIcon, CaretLeftIcon, CaretRightIcon } from '@phosphor-icons/react';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable, VariantShowcase } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

const controls: PlaygroundControl[] = [
  { type: 'boolean', prop: 'collapsed', label: 'Sbalený', defaultValue: false },
  { type: 'select', prop: 'variant', label: 'Varianta', options: ['edge', 'floating'], defaultValue: 'edge' },
  { type: 'boolean', prop: 'collapsible', label: 'Vestavěný toggle', defaultValue: true },
];

const propDefs: PropDef[] = [
  { name: 'children', type: 'ReactNode', required: true, description: 'Obsah postranního panelu (navigace, menu).' },
  { name: 'collapsed', type: 'boolean', defaultValue: 'false', description: 'Zda je panel sbalený.' },
  { name: 'onCollapse', type: '(collapsed: boolean) => void', description: 'Voláno při změně stavu sbalení.' },
  { name: 'width', type: 'number', defaultValue: '260', description: 'Šířka rozbalené postranní lišty v px.' },
  { name: 'collapsedWidth', type: 'number', defaultValue: '64', description: 'Šířka sbalené postranní lišty v px.' },
  { name: 'variant', type: "'edge' | 'floating'", defaultValue: "'edge'", description: 'edge = přilepený k okraji, floating = plovoucí karta s odsazením, zaoblením a stínem.' },
  { name: 'floatingOffset', type: 'number', defaultValue: '16', description: 'Odsazení plovoucího panelu od okrajů v px.' },
  { name: 'collapsible', type: 'boolean', defaultValue: 'false', description: 'Vestavěné tlačítko sbalení / rozbalení v patičce (volá onCollapse).' },
  { name: 'collapseLabel', type: '{ collapse: string; expand: string }', defaultValue: "{ collapse: 'Sbalit panel', expand: 'Rozbalit panel' }", description: 'Přístupné popisky vestavěného tlačítka sbalení.' },
  { name: 'header', type: 'ReactNode', description: 'Obsah hlavičky nad navigací (logo). Nescrolluje.' },
  { name: 'footer', type: 'ReactNode', description: 'Obsah patičky pod navigací (profil). Nescrolluje.' },
  { name: 'style', type: 'CSSProperties', description: 'Další inline styly.' },
  { name: 'className', type: 'string', description: 'Dodatečná CSS třída.' },
];

const navItemStyle = (isActive: boolean, collapsed: boolean): React.CSSProperties => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: collapsed ? 'center' : 'flex-start',
  gap: 10,
  padding: collapsed ? '8px' : '8px 12px',
  borderRadius: 8,
  cursor: 'pointer',
  fontSize: 14,
  fontWeight: isActive ? 500 : 400,
  fontFamily: "'Zalando Sans', sans-serif",
  backgroundColor: isActive ? 'rgba(252,79,0,0.1)' : 'transparent',
  color: isActive ? '#FC4F00' : 'inherit',
  transition: 'background-color 0.12s ease',
  whiteSpace: 'nowrap' as const,
  overflow: 'hidden' as const,
});

const SidebarDemo: React.FC<{ collapsed: boolean; variant: string; collapsible: boolean }> = ({ collapsed, variant, collapsible }) => {
  const [col, setCol] = useState(collapsed);
  const [active, setActive] = useState('dashboard');

  // Sync from playground
  React.useEffect(() => { setCol(collapsed); }, [collapsed]);

  const items = [
    { id: 'dashboard', label: 'Dashboard', icon: <HouseIcon size={18} /> },
    { id: 'analytics', label: 'Analytika', icon: <ChartBarIcon size={18} /> },
    { id: 'users', label: 'Uživatelé', icon: <UsersIcon size={18} /> },
    { id: 'files', label: 'Soubory', icon: <FolderIcon size={18} /> },
    { id: 'settings', label: 'Nastavení', icon: <GearIcon size={18} /> },
  ];

  return (
    <div style={{ display: 'flex', height: 380, borderRadius: 12, overflow: 'hidden', border: '1px solid rgba(128,128,128,0.15)' }}>
      <AppSidebar collapsed={col} onCollapse={setCol} variant={variant as any} collapsible={collapsible}>
        {/* Vlastní tlačítko pro sbalení/rozbalení (když není vestavěné) */}
        {!collapsible && (
          <div style={{ display: 'flex', justifyContent: col ? 'center' : 'flex-end', marginBottom: 8 }}>
            <Button
              variant="secondary"
              size="sm"
              style={{ padding: 6 }}
              onClick={() => setCol((c) => !c)}
              aria-label={col ? 'Rozbalit panel' : 'Sbalit panel'}
            >
              {col ? <CaretRightIcon size={16} /> : <CaretLeftIcon size={16} />}
            </Button>
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {items.map((item) => (
            <div
              key={item.id}
              style={navItemStyle(active === item.id, col)}
              onClick={() => setActive(item.id)}
            >
              {item.icon}
              {!col && <span>{item.label}</span>}
            </div>
          ))}
        </div>
      </AppSidebar>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.4, fontSize: 14 }}>
        Obsah stránky
      </div>
    </div>
  );
};

const FloatingDemo: React.FC = () => {
  const [col, setCol] = useState(false);
  const [active, setActive] = useState('dashboard');
  return (
    <div style={{ display: 'flex', height: 420, width: '100%', borderRadius: 12, overflow: 'hidden', border: '1px solid rgba(128,128,128,0.15)', background: 'rgba(128,128,128,0.06)' }}>
      <AppSidebar
        collapsed={col}
        onCollapse={setCol}
        variant="floating"
        collapsible
        header={<div style={{ fontFamily: "'Zalando Sans Expanded', sans-serif", fontWeight: 700, fontSize: col ? 12 : 14, textAlign: col ? 'center' : 'left' }}>{col ? 'SM' : 'SMWORKS'}</div>}
      >
        <SidebarItem label="Dashboard" icon={<HouseIcon size={18} />} collapsed={col} active={active === 'dashboard'} onClick={() => setActive('dashboard')} />
        <SidebarItem label="Analytika" icon={<ChartBarIcon size={18} />} collapsed={col} active={active === 'analytics'} onClick={() => setActive('analytics')} />
        <SidebarItem label="Uživatelé" icon={<UsersIcon size={18} />} collapsed={col} active={active === 'users'} onClick={() => setActive('users')} />
        <SidebarItem label="Nastavení" icon={<GearIcon size={18} />} collapsed={col} defaultExpanded>
          <SidebarItem label="Obecné" active={active === 'general'} onClick={() => setActive('general')} />
          <SidebarItem label="Zabezpečení" active={active === 'security'} onClick={() => setActive('security')} />
        </SidebarItem>
      </AppSidebar>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.4, fontSize: 14 }}>
        Obsah stránky
      </div>
    </div>
  );
};

export const AppSidebarPage: React.FC = () => (
  <PageLayout>
    <H1>AppSidebar</H1>
    <Paragraph large>
      Sbaletelný postranní panel s glass efektem pro navigaci aplikace. S <code>collapsible</code> má vestavěné
      tlačítko sbalení v patičce, jinak si konzument umístí vlastní toggle kamkoli potřebuje.
    </Paragraph>

    <Playground controls={controls} render={(props) => <SidebarDemo collapsed={props.collapsed} variant={props.variant} collapsible={props.collapsible as boolean} />} />

    <H2>Plovoucí varianta se SidebarItem</H2>
    <VariantShowcase label="variant=&quot;floating&quot; + collapsible + header; sbalené skupiny se otevírají ve flyoutu">
      <FloatingDemo />
    </VariantShowcase>

    <H2>Props</H2>
    <PropsTable props={propDefs} />
  </PageLayout>
);
