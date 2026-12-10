import React, { useState } from 'react';
import { Tooltip, Button, Switch, SidebarItem } from '../../../src';
import { House } from '@phosphor-icons/react';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable, VariantShowcase } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

const controls: PlaygroundControl[] = [
  { type: 'select', prop: 'position', label: 'Pozice', options: ['top', 'bottom', 'left', 'right'], defaultValue: 'top' },
  { type: 'text', prop: 'content', label: 'Obsah', defaultValue: 'Nápověda k tlačítku' },
  { type: 'select', prop: 'mode', label: 'Mode', options: ['anchor', 'cursor'], defaultValue: 'anchor' },
  { type: 'boolean', prop: 'autoFlip', label: 'Auto flip', defaultValue: true },
];

const propDefs: PropDef[] = [
  { name: 'content', type: 'string | ReactNode', description: 'Obsah tooltipu. undefined / null / "" / false = bublina se nezobrazí (podmíněná nápověda).' },
  { name: 'children', type: 'ReactElement', required: true, description: 'Trigger element. Komponenta bez forwardRef se obalí neviditelným obalem (display: contents).' },
  { name: 'position', type: "'top' | 'bottom' | 'left' | 'right'", defaultValue: "'top'", description: 'Pozice vůči triggeru.' },
  { name: 'delay', type: 'number', defaultValue: '0', description: 'Zpoždění zobrazení v ms.' },
  { name: 'mode', type: "'anchor' | 'cursor'", defaultValue: "'anchor'", description: 'Režim pozicování. cursor sleduje myš.' },
  { name: 'autoFlip', type: 'boolean', defaultValue: 'true', description: 'Automaticky otočí pozici při přetečení viewportu.' },
  { name: 'offset', type: '[number, number]', defaultValue: '[0, 0]', description: 'Posun od triggeru/kurzoru v px.' },
  { name: 'openDelay', type: 'number', description: 'Prodleva otevření (ms). Přepíše delay.' },
  { name: 'closeDelay', type: 'number', defaultValue: '0', description: 'Prodleva zavření (ms) pro hover-out grace.' },
  { name: 'className', type: 'string', description: 'Dodatečná CSS třída pro tooltip.' },
  { name: 'style', type: 'CSSProperties', description: 'Další inline styly pro tooltip.' },
];

const ConditionalDemo: React.FC = () => {
  const [canBuild, setCanBuild] = useState(false);
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <Switch label="Build je možný" checked={canBuild} onChange={setCanBuild} />
      <Tooltip content={canBuild ? undefined : 'Chybí přiřazený server'}>
        <Button disabled={!canBuild}>Postavit</Button>
      </Tooltip>
      <span style={{ fontSize: 12, opacity: 0.6 }}>content={canBuild ? 'undefined' : "'Chybí přiřazený server'"}</span>
    </div>
  );
};

export const TooltipPage: React.FC = () => (
  <PageLayout>
    <H1>Tooltip</H1>
    <Paragraph large>Informační bublina zobrazená při najetí myší na element.</Paragraph>

    <Playground
      controls={controls}
      render={(props) => (
        <Tooltip content={props.content} position={props.position} mode={props.mode} autoFlip={props.autoFlip as boolean} delay={0}>
          <Button>Najeďte myší</Button>
        </Tooltip>
      )}
    />

    <H2>Pozice</H2>
    <VariantShowcase label="Všechny směry">
      <Tooltip content="Nahoře" position="top"><Button variant="outline" size="sm">Top</Button></Tooltip>
      <Tooltip content="Dole" position="bottom"><Button variant="outline" size="sm">Bottom</Button></Tooltip>
      <Tooltip content="Vlevo" position="left"><Button variant="outline" size="sm">Left</Button></Tooltip>
      <Tooltip content="Vpravo" position="right"><Button variant="outline" size="sm">Right</Button></Tooltip>
    </VariantShowcase>

    <H2>Cursor mode</H2>
    <VariantShowcase label="Tooltip sleduje kurzor myši - ideální pro široké prvky (Gantt bary)">
      <Tooltip content="Detail úkolu #42" mode="cursor" delay={0}>
        <div style={{ width: 600, padding: '16px 24px', background: 'rgba(252,79,0,0.15)', borderRadius: 8, fontFamily: "'Zalando Sans', sans-serif", fontSize: 14, cursor: 'default' }}>
          Široký Gantt bar - najeďte kamkoli
        </div>
      </Tooltip>
    </VariantShowcase>

    <H2>Podmíněná nápověda</H2>
    <Paragraph>
      Tlačítko se neschovává, jen zešedne s důvodem. Když důvod není, <code>content</code> je <code>undefined</code>
      a žádná bublina nevznikne - není nutné podmíněně obalovat.
    </Paragraph>
    <VariantShowcase label="content={muze ? undefined : 'proč ne'}">
      <ConditionalDemo />
    </VariantShowcase>

    <H2>Komponenta bez refu</H2>
    <VariantShowcase label="Tooltip obalí i komponentu, která neforwarduje ref, bez blokového obalu">
      <div style={{ width: 200 }}>
        <Tooltip content="Přehled projektů" position="right">
          <SidebarItem label="Dashboard" icon={<House size={18} />} active />
        </Tooltip>
      </div>
    </VariantShowcase>

    <H2>Zakázaný potomek</H2>
    <VariantShowcase label="disabled / aria-disabled potomek se obalí inline-flex spanem, který nese hover handlery">
      <Tooltip content="Nelze: chybí oprávnění">
        <Button variant="outline" disabled>Zakázané tlačítko</Button>
      </Tooltip>
    </VariantShowcase>

    <H2>Close delay</H2>
    <VariantShowcase label="Prodleva zavření 300 ms - hover-out grace perioda">
      <Tooltip content="Zmizím se zpožděním" closeDelay={300} delay={0}>
        <Button variant="outline" size="sm">Hover a odjeďte pomalu</Button>
      </Tooltip>
    </VariantShowcase>

    <H2>Props</H2>
    <PropsTable props={propDefs} />
  </PageLayout>
);
