import React, { useState } from 'react';
import { SidebarItem, Badge, useTheme } from '../../../src';
import { HouseIcon, GearIcon, UsersIcon, ChartBarIcon, FolderIcon, BellIcon, ShieldIcon, PaletteIcon, LockIcon } from '@phosphor-icons/react';
import { PageLayout, H1, H2, Paragraph, PropsTable, CodeBlock, VariantShowcase, InfoBox } from './shared';
import type { PropDef } from './shared';

const propDefs: PropDef[] = [
  { name: 'label', type: 'string', required: true, description: 'Textový popisek položky. Ve sbaleném režimu slouží jako aria-label a tooltip.' },
  { name: 'icon', type: 'ReactNode', description: 'Ikona zobrazená před textem.' },
  { name: 'active', type: 'boolean', defaultValue: 'false', description: 'Aktivní (vybraný) stav (aria-current="page").' },
  { name: 'href', type: 'string', description: 'URL - položka se vykreslí jako <a href> (middle-click, kopírování adresy).' },
  { name: 'target', type: 'HTMLAttributeAnchorTarget', description: 'Cíl odkazu (např. _blank). Předá se jen u položky s href.' },
  { name: 'rel', type: 'string', description: 'Atribut rel odkazu. Předá se jen u položky s href; pro target="_blank" se bez zadání doplní noopener noreferrer.' },
  { name: 'suffix', type: 'ReactNode', description: 'Slot vpravo za popiskem (počet, štítek, stav). Ve sbaleném sidebaru se nezobrazuje.' },
  { name: 'as', type: 'ElementType', defaultValue: "'a'", description: 'Komponenta pro vykreslení položky s href (Inertia / react-router Link).' },
  { name: 'size', type: "'sm' | 'md'", defaultValue: "'sm'", description: 'sm = 13px písmo, md = 14px písmo a větší odsazení.' },
  { name: 'defaultExpanded', type: 'boolean', defaultValue: 'false', description: 'Výchozí rozbalení (neřízené).' },
  { name: 'expanded', type: 'boolean', description: 'Řízené rozbalení. Přepíše defaultExpanded.' },
  { name: 'onExpandedChange', type: '(expanded: boolean) => void', description: 'Callback při změně rozbalení.' },
  { name: 'onClick', type: '(e: React.MouseEvent<HTMLElement>) => void', description: 'Callback při kliknutí na položku (ne na chevron).' },
  { name: 'children', type: 'ReactNode', description: 'Vnořené položky - aktivuje rozbalovací režim. Ve sbaleném sidebaru se otevírají ve flyoutu vpravo.' },
  { name: 'collapsed', type: 'boolean', defaultValue: 'false', description: 'Režim sbalené lišty (jen ikona, tooltip vpravo, přístupný název).' },
  { name: 'collapsedTooltip', type: 'boolean', defaultValue: 'true', description: 'Zobrazit ve sbaleném režimu tooltip s popiskem.' },
  { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Zakáže interakci (tlumená barva textu i ikony).' },
  { name: 'ref', type: 'Ref<HTMLElement>', description: 'Forwardovaný ref na kořen (použitelný jako trigger Tooltipu / Popoveru).' },
  { name: '...rest', type: 'HTMLAttributes', description: 'data-*, aria-* a další atributy prochází na položku.' },
  { name: 'style', type: 'CSSProperties', description: 'Další inline styly.' },
  { name: 'className', type: 'string', description: 'Dodatečná CSS třída.' },
];

const SidebarDemo: React.FC = () => {
  const [activeId, setActiveId] = useState('dashboard');
  const theme = useTheme();

  return (
    <div
      style={{
        width: 240,
        padding: '12px',
        borderRadius: 12,
        backgroundColor: theme === 'dark' ? 'rgba(24,24,24,0.8)' : 'rgba(255,255,255,0.8)',
        border: `1px solid ${theme === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)'}`,
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
      }}
    >
      <SidebarItem label="Dashboard" icon={<HouseIcon size={18} />} active={activeId === 'dashboard'} onClick={() => setActiveId('dashboard')} />
      <SidebarItem label="Uživatelé" icon={<UsersIcon size={18} />} active={activeId === 'users'} onClick={() => setActiveId('users')} suffix={<Badge label="12" size="sm" variant="neutral" />} />
      <SidebarItem label="Dokumentace" icon={<FolderIcon size={18} />} href="https://example.com" target="_blank" />
      <SidebarItem label="Statistiky" icon={<ChartBarIcon size={18} />} active={activeId === 'stats'} onClick={() => setActiveId('stats')} />
      <SidebarItem label="Projekty" icon={<FolderIcon size={18} />} defaultExpanded>
        <SidebarItem label="Aktivní" active={activeId === 'active'} onClick={() => setActiveId('active')} />
        <SidebarItem label="Archivované" active={activeId === 'archived'} onClick={() => setActiveId('archived')} />
        <SidebarItem label="Šablony" active={activeId === 'templates'} onClick={() => setActiveId('templates')} />
      </SidebarItem>
      <SidebarItem label="Nastavení" icon={<GearIcon size={18} />}>
        <SidebarItem label="Obecné" active={activeId === 'general'} onClick={() => setActiveId('general')} />
        <SidebarItem label="Zabezpečení" icon={<ShieldIcon size={16} />} active={activeId === 'security'} onClick={() => setActiveId('security')} />
        <SidebarItem label="Notifikace" icon={<BellIcon size={16} />} active={activeId === 'notifications'} onClick={() => setActiveId('notifications')} />
        <SidebarItem label="Vzhled" icon={<PaletteIcon size={16} />} active={activeId === 'appearance'} onClick={() => setActiveId('appearance')} />
      </SidebarItem>
      <SidebarItem label="Výpůjčky (brzy)" icon={<LockIcon size={18} />} disabled />
    </div>
  );
};

const CollapsedDemo: React.FC = () => {
  const theme = useTheme();
  const [activeId, setActiveId] = useState('dashboard');

  return (
    <div
      style={{
        width: 56,
        padding: '8px',
        borderRadius: 12,
        backgroundColor: theme === 'dark' ? 'rgba(24,24,24,0.8)' : 'rgba(255,255,255,0.8)',
        border: `1px solid ${theme === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)'}`,
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        alignItems: 'center',
      }}
    >
      <SidebarItem label="Dashboard" icon={<HouseIcon size={18} />} active={activeId === 'dashboard'} onClick={() => setActiveId('dashboard')} collapsed />
      <SidebarItem label="Uživatelé" icon={<UsersIcon size={18} />} active={activeId === 'users'} onClick={() => setActiveId('users')} collapsed />
      <SidebarItem label="Statistiky" icon={<ChartBarIcon size={18} />} active={activeId === 'stats'} onClick={() => setActiveId('stats')} collapsed />
      <SidebarItem label="Nastavení" icon={<GearIcon size={18} />} collapsed active={['general', 'security'].includes(activeId)} data-testid="collapsed-group">
        <SidebarItem label="Obecné" active={activeId === 'general'} onClick={() => setActiveId('general')} />
        <SidebarItem label="Zabezpečení" icon={<ShieldIcon size={16} />} active={activeId === 'security'} onClick={() => setActiveId('security')} />
        <SidebarItem label="Notifikace" icon={<BellIcon size={16} />} onClick={() => setActiveId('notifications')} />
      </SidebarItem>
      <SidebarItem label="Výpůjčky (brzy)" icon={<LockIcon size={18} />} collapsed disabled />
    </div>
  );
};

const LinkDemo: React.FC = () => {
  const theme = useTheme();
  const FakeRouterLink = ({ href, children, ...rest }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a href={href} {...rest} onClick={(e) => { e.preventDefault(); rest.onClick?.(e); alert(`router.visit(${href})`); }}>{children}</a>
  );
  return (
    <div
      style={{
        width: 240,
        padding: '12px',
        borderRadius: 12,
        backgroundColor: theme === 'dark' ? 'rgba(24,24,24,0.8)' : 'rgba(255,255,255,0.8)',
        border: `1px solid ${theme === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)'}`,
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
      }}
    >
      <SidebarItem label="Projekty (href + as)" icon={<FolderIcon size={18} />} href="/projekty" as={FakeRouterLink} size="md" active />
      <SidebarItem label="Uživatelé (href)" icon={<UsersIcon size={18} />} href="#uzivatele" size="md" />
      <SidebarItem label="Statistiky (onClick)" icon={<ChartBarIcon size={18} />} size="md" onClick={() => {}} />
    </div>
  );
};

export const SidebarItemPage: React.FC = () => (
  <PageLayout>
    <H1>SidebarItem</H1>
    <Paragraph large>
      Navigační položka pro AppSidebar. Podporuje ikonu, aktivní stav, hover efekt
      a vnořené položky s animovaným rozbalováním.
    </Paragraph>

    <H2>Ukázka</H2>
    <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', marginBottom: 32 }}>
      <SidebarDemo />
      <CollapsedDemo />
    </div>
    <InfoBox>
      Sbalená položka má <code>aria-label</code> a tooltip vpravo; sbalená skupina se po kliknutí otevře ve flyoutu
      s nadpisem a podpoložkami, který se po výběru zavře. Zakázaná položka je tlumená (dřív svítila víc než aktivní).
    </InfoBox>

    <H2>Odkaz a velikost</H2>
    <VariantShowcase label="href + as (klientský router), size=&quot;md&quot;">
      <LinkDemo />
    </VariantShowcase>

    <H2>Použití</H2>
    <CodeBlock>{`import { AppSidebar, SidebarItem } from '@smworks-cz/ui-kit';
import { HouseIcon, GearIcon, FolderIcon } from '@phosphor-icons/react';

function Navigation() {
  const [active, setActive] = useState('dashboard');

  return (
    <AppSidebar>
      <SidebarItem
        label="Dashboard"
        icon={<HouseIcon size={18} />}
        active={active === 'dashboard'}
        onClick={() => setActive('dashboard')}
      />

      {/* S vnořenými položkami */}
      <SidebarItem label="Projekty" icon={<FolderIcon size={18} />} defaultExpanded>
        <SidebarItem label="Aktivní" onClick={() => setActive('active')} />
        <SidebarItem label="Archivované" onClick={() => setActive('archived')} />
      </SidebarItem>

      <SidebarItem label="Nastavení" icon={<GearIcon size={18} />}>
        <SidebarItem label="Obecné" />
        <SidebarItem label="Zabezpečení" />
      </SidebarItem>

      {/* Odkaz přes klientský router */}
      <SidebarItem label="Projekty" icon={<FolderIcon size={18} />} href="/projekty" as={Link} />
    </AppSidebar>
  );
}`}</CodeBlock>

    <H2>Props</H2>
    <PropsTable props={propDefs} />
  </PageLayout>
);
