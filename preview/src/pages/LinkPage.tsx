import React from 'react';
import { Link } from '../../../src';
import { ArrowSquareOut } from '@phosphor-icons/react';
import { PageLayout, H1, H2, Paragraph, PropsTable, VariantShowcase } from './shared';
import type { PropDef } from './shared';

const propDefs: PropDef[] = [
  { name: 'variant', type: "'default' | 'danger' | 'primary' | 'muted'", defaultValue: "'default'", description: 'Barevná varianta: primary = brand oranžová (primární akce v textu), muted = tlumená šedá.' },
  { name: 'showIcon', type: 'boolean', defaultValue: 'true', description: 'Podmíněně skryje ikonu bez odebrání prop.' },
  { name: 'icon', type: 'ReactNode', description: 'Ikona vedle textu.' },
  { name: 'iconPosition', type: "'left' | 'right'", defaultValue: "'left'", description: 'Pozice ikony.' },
  { name: 'className', type: 'string', description: 'Dodatečná CSS třída pro <a> element.' },
  { name: 'style', type: 'CSSProperties', description: 'Dodatečné inline styly pro <a> element.' },
  { name: '...rest', type: 'AnchorHTMLAttributes<HTMLAnchorElement>', description: 'Ostatní atributy odkazu, např. href, target, rel, onClick (kromě color).' },
];

export const LinkPage: React.FC = () => (
  <PageLayout>
    <H1>Link</H1>
    <Paragraph large>Stylovaný odkaz s podporou ikon a variant default, primary, muted a danger.</Paragraph>

    <H2>Varianty</H2>
    <VariantShowcase label="Styly">
      <Link href="#">Výchozí odkaz</Link>
      <Link href="#" variant="primary">Primární odkaz</Link>
      <Link href="#" variant="muted">Tlumený odkaz</Link>
      <Link href="#" variant="danger">Nebezpečný odkaz</Link>
    </VariantShowcase>
    <VariantShowcase label="S ikonou">
      <Link href="#" icon={<ArrowSquareOut size={14} />} iconPosition="right">Otevřít</Link>
    </VariantShowcase>

    <H2>Props</H2>
    <PropsTable props={propDefs} />
  </PageLayout>
);
