import React from 'react';
import { FieldLabel, Switch, Badge } from '../../../src';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable, VariantShowcase, CodeBlock } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

const controls: PlaygroundControl[] = [
  { type: 'text', prop: 'children', label: 'Text', defaultValue: 'Barva projektu' },
  { type: 'boolean', prop: 'required', label: 'Required', defaultValue: false },
  { type: 'select', prop: 'as', label: 'Element', options: ['label', 'span'], defaultValue: 'label' },
];

const propDefs: PropDef[] = [
  { name: 'children', type: 'ReactNode', required: true, description: 'Text popisku.' },
  { name: 'required', type: 'boolean', defaultValue: 'false', description: 'Zobrazí hvězdičku povinného pole.' },
  { name: 'as', type: "'label' | 'span'", defaultValue: "'label'", description: 'Vykreslit jako <label> (s htmlFor) nebo <span> pro prvky, které nejsou formulářové.' },
  { name: '...rest', type: 'LabelHTMLAttributes', description: 'Nativní atributy (htmlFor, id, style, className, data-*).' },
];

export const FieldLabelPage: React.FC = () => (
  <PageLayout>
    <H1>FieldLabel</H1>
    <Paragraph large>
      Samostatný popisek pole ve stylu kitu (Zalando Sans Expanded, 10px, verzálky). Stejná typografie, jakou
      používá <code>label</code> prop u Input, Select nebo Textarea - pro vlastní prvky, kde label prop není.
    </Paragraph>

    <Playground
      controls={controls}
      render={(props) => (
        <FieldLabel required={props.required} as={props.as}>{props.children}</FieldLabel>
      )}
    />

    <H2>Použití</H2>
    <VariantShowcase label="Popisek nad vlastním prvkem">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <FieldLabel as="span">Stav projektu</FieldLabel>
        <div style={{ display: 'flex', gap: 8 }}>
          <Badge label="Aktivní" variant="success" />
          <Badge label="Interní" variant="neutral" />
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <FieldLabel htmlFor="notif-switch" required>Notifikace</FieldLabel>
        <Switch id="notif-switch" label="E-mailem" />
      </div>
    </VariantShowcase>
    <CodeBlock>{`import { FieldLabel } from '@smworks-cz/ui-kit';

<FieldLabel htmlFor="color" required>Barva</FieldLabel>
<ColorSwatches id="color" ... />

// Pro nadpis skupiny bez formulářového prvku
<FieldLabel as="span">Nastavení</FieldLabel>`}</CodeBlock>

    <H2>Props</H2>
    <PropsTable props={propDefs} />
  </PageLayout>
);
