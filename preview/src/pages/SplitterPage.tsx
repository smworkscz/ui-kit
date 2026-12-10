import React from 'react';
import { Splitter } from '../../../src';
import { useTheme } from '../../../src';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable, VariantShowcase } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

const controls: PlaygroundControl[] = [
  { type: 'select', prop: 'orientation', label: 'Orientace', options: ['horizontal', 'vertical'], defaultValue: 'horizontal' },
  { type: 'boolean', prop: 'disabled', label: 'Disabled', defaultValue: false },
];

const propDefs: PropDef[] = [
  { name: 'orientation', type: "'horizontal' | 'vertical'", defaultValue: "'horizontal'", description: 'Směr rozdělení. horizontal = vertikální oddělovač.' },
  { name: 'children', type: 'ReactNode[]', required: true, description: 'Dva nebo více panelů k rozdělení.' },
  { name: 'defaultSizes', type: 'number[]', description: 'Výchozí velikosti panelů v procentech (např. [30, 70]). Výchozí je rovnoměrně.' },
  { name: 'minSizes', type: 'number[]', description: 'Minimální velikost každého panelu v px.' },
  { name: 'maxSizes', type: 'number[]', description: 'Maximální velikost každého panelu v px.' },
  { name: 'onResize', type: '(sizes: number[]) => void', description: 'Callback s aktuálními velikostmi (px) během tažení.' },
  { name: 'persistKey', type: 'string', description: 'Klíč localStorage pro uložení a obnovení velikostí.' },
  { name: 'dividerSize', type: 'number', defaultValue: '4', description: 'Šířka oddělovače v px.' },
  { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Vypne změnu velikosti.' },
  { name: 'style', type: 'CSSProperties', description: 'Další inline styly.' },
  { name: 'className', type: 'string', description: 'Dodatečná CSS třída.' },
];

const PanelContent: React.FC<{ label: string }> = ({ label }) => {
  const theme = useTheme();
  return (
    <div style={{
      padding: 16,
      height: '100%',
      fontFamily: "'Zalando Sans', sans-serif",
      fontSize: 14,
      color: theme === 'dark' ? '#eaeaea' : '#333333',
      backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
    }}>
      {label}
    </div>
  );
};

export const SplitterPage: React.FC = () => (
  <PageLayout>
    <H1>Splitter</H1>
    <Paragraph large>
      Rozdělovač panelů s přetahovatelným oddělovačem. Podporuje horizontální
      i vertikální orientaci a uložení velikostí.
    </Paragraph>

    <Playground
      controls={controls}
      render={(props) => (
        <div style={{ height: 300, border: '1px solid rgba(128,128,128,0.2)', borderRadius: 8, overflow: 'hidden' }}>
          <Splitter
            orientation={props.orientation}
            disabled={props.disabled}
          >
            <PanelContent label="Sidebar" />
            <PanelContent label="Content" />
          </Splitter>
        </div>
      )}
    />

    <H2>Varianty</H2>
    <VariantShowcase label="Horizontální rozdělení">
      <div style={{ height: 300, width: '100%', border: '1px solid rgba(128,128,128,0.2)', borderRadius: 8, overflow: 'hidden' }}>
        <Splitter orientation="horizontal">
          <PanelContent label="Sidebar" />
          <PanelContent label="Content" />
        </Splitter>
      </div>
    </VariantShowcase>

    <VariantShowcase label="Vertikální rozdělení">
      <div style={{ height: 300, width: '100%', border: '1px solid rgba(128,128,128,0.2)', borderRadius: 8, overflow: 'hidden' }}>
        <Splitter orientation="vertical">
          <PanelContent label="Horní panel" />
          <PanelContent label="Dolní panel" />
        </Splitter>
      </div>
    </VariantShowcase>

    <H2>Props</H2>
    <PropsTable props={propDefs} />
  </PageLayout>
);
