import React, { useState } from 'react';
import { Breadcrumb } from '../../../src';
import { House } from '@phosphor-icons/react';
import { PageLayout, H1, H2, Paragraph, PropsTable, VariantShowcase, CodeBlock } from './shared';
import type { PropDef } from './shared';

const propDefs: PropDef[] = [
  { name: 'items', type: 'BreadcrumbItem[]', required: true, description: 'Seznam položek: { label, href?, onClick?, icon? }. Položka bez href se vykreslí jako tlačítko (žádné href="#").' },
  { name: 'separator', type: 'ReactNode', defaultValue: "'/'", description: 'Oddělovač mezi položkami.' },
  { name: 'linkComponent', type: 'ElementType', defaultValue: "'a'", description: 'Komponenta pro položky s href (Inertia / react-router Link). Dostane href, onClick, style, children.' },
  { name: 'className', type: 'string', description: 'Dodatečná CSS třída pro obalový element.' },
  { name: 'style', type: 'CSSProperties', description: 'Další inline styly pro obalový element.' },
];

const itemPropDefs: PropDef[] = [
  { name: 'label', type: 'string', required: true, description: 'Zobrazovaný text položky.' },
  { name: 'href', type: 'string', description: 'URL odkazu. Bez něj se položka vykreslí jako tlačítko.' },
  { name: 'onClick', type: '(e: MouseEvent) => void', description: 'Voláno při kliknutí na položku.' },
  { name: 'icon', type: 'ReactNode', description: 'Ikona před textem.' },
];

// Náhrada za router Link: přebere href a navigaci udělá bez reloadu
const RouterLink = ({ href, onClick, children, ...rest }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
  <a
    href={href}
    {...rest}
    onClick={(e) => {
      e.preventDefault();
      onClick?.(e);
      (window as any).__lastVisit = href;
      document.getElementById('breadcrumb-visit')!.textContent = `router.visit(${href})`;
    }}
  >
    {children}
  </a>
);

const RouterDemo: React.FC = () => {
  const [items] = useState([
    { label: 'Domů', href: '/', icon: <House size={14} /> },
    { label: 'Projekty', href: '/projekty' },
    { label: 'Klínovka', href: '/projekty/klinovka' },
    { label: 'Úkoly' },
  ]);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <Breadcrumb items={items} linkComponent={RouterLink} />
      <span id="breadcrumb-visit" style={{ fontSize: 12, opacity: 0.6 }}>Klikněte na drobeček - navigace projde routerem, ne reloadem.</span>
    </div>
  );
};

export const BreadcrumbPage: React.FC = () => (
  <PageLayout>
    <H1>Breadcrumb</H1>
    <Paragraph large>Drobečková navigace pro zobrazení hierarchie stránek.</Paragraph>

    <H2>Ukázky</H2>
    <VariantShowcase label="Základní">
      <Breadcrumb items={[{ label: 'Domů', href: '#' }, { label: 'Projekty', href: '#' }, { label: 'UI KIT' }]} />
    </VariantShowcase>
    <VariantShowcase label="Položky bez href jako tlačítka s onClick">
      <Breadcrumb items={[{ label: 'Domů', onClick: () => alert('Domů') }, { label: 'Projekty', onClick: () => alert('Projekty') }, { label: 'Detail' }]} />
    </VariantShowcase>

    <H2>Klientský router</H2>
    <VariantShowcase label="linkComponent - Inertia / react-router Link místo <a>">
      <RouterDemo />
    </VariantShowcase>
    <CodeBlock>{`import { Link } from '@inertiajs/react';

<Breadcrumb linkComponent={Link} items={[
  { label: 'Domů', href: '/' },
  { label: 'Projekty', href: '/projekty' },
  { label: 'Detail' },
]} />`}</CodeBlock>

    <H2>Props</H2>
    <PropsTable props={propDefs} />
    <H2>BreadcrumbItem Props</H2>
    <PropsTable props={itemPropDefs} />
  </PageLayout>
);
