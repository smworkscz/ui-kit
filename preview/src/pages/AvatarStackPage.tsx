import React from 'react';
import { AvatarStack, Avatar } from '../../../src';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable, VariantShowcase } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

const controls: PlaygroundControl[] = [
  { type: 'text', prop: 'max', label: 'Max', defaultValue: '3' },
  { type: 'select', prop: 'size', label: 'Velikost', options: ['2xs', 'xs', 'sm', 'md', 'lg', 'xl'], defaultValue: 'sm' },
  { type: 'select', prop: 'shape', label: 'Tvar', options: ['circle', 'square'], defaultValue: 'circle' },
  { type: 'boolean', prop: 'overlap', label: 'Překryv', defaultValue: true },
  { type: 'select', prop: 'spacing', label: 'Spacing', options: ['tight', 'normal', 'loose'], defaultValue: 'normal' },
];

const propDefs: PropDef[] = [
  { name: 'children', type: 'ReactNode', required: true, description: 'Avatar komponenty jako potomci.' },
  { name: 'max', type: 'number', defaultValue: '3', description: 'Maximální počet zobrazených avatarů. Zbytek se schová do "+N".' },
  { name: 'size', type: 'AvatarSize', defaultValue: "'sm'", description: 'Velikost všech avatarů ve stacku: 2xs, xs, sm, md, lg, xl nebo číslo v px.' },
  { name: 'spacing', type: "'tight' | 'normal' | 'loose'", defaultValue: "'normal'", description: 'Míra překryvu mezi avatary.' },
  { name: 'overlap', type: 'boolean', defaultValue: 'true', description: 'Překrývat avatary. Při false jsou vedle sebe s mezerou 4 px a bez okraje.' },
  { name: 'shape', type: "'circle' | 'square'", defaultValue: "'circle'", description: 'Tvar avatarů a "+N" badge. Čtverec má zaoblení rohů přibližně 20 % velikosti (min. 4 px).' },
  { name: 'direction', type: "'ltr' | 'rtl'", defaultValue: "'ltr'", description: 'Směr překryvu, tedy který avatar je nahoře.' },
  { name: 'overflowTooltip', type: 'string | ((hiddenCount: number) => string)', description: 'Tooltip nad "+N" badge. Funkce dostane počet skrytých avatarů.' },
  { name: 'style', type: 'CSSProperties', description: 'Další inline styly.' },
  { name: 'className', type: 'string', description: 'Dodatečná CSS třída.' },
];

export const AvatarStackPage: React.FC = () => (
  <PageLayout>
    <H1>AvatarStack</H1>
    <Paragraph large>
      Seskupení avatarů s překryvem a automatickým indikátorem "+N" pro přetečení.
    </Paragraph>

    <Playground
      controls={controls}
      render={(props) => (
        <AvatarStack
          max={Number(props.max) || 3}
          size={props.size}
          spacing={props.spacing}
          shape={props.shape}
          overlap={props.overlap}
        >
          <Avatar initials="JN" />
          <Avatar initials="PD" />
          <Avatar initials="KS" />
          <Avatar initials="MC" />
          <Avatar initials="TH" />
        </AvatarStack>
      )}
    />

    <H2>Varianty</H2>
    <VariantShowcase label="5 avatarů, max=3 (zobrazí +2)">
      <AvatarStack max={3} size="sm">
        <Avatar initials="JN" />
        <Avatar initials="PD" />
        <Avatar initials="KS" />
        <Avatar initials="MC" />
        <Avatar initials="TH" />
      </AvatarStack>
    </VariantShowcase>

    <VariantShowcase label="Čtvercový bez překryvu (shape='square', overlap={false})">
      <AvatarStack max={3} size="sm" shape="square" overlap={false}>
        <Avatar initials="JN" />
        <Avatar initials="PD" />
        <Avatar initials="KS" />
        <Avatar initials="MC" />
        <Avatar initials="TH" />
      </AvatarStack>
    </VariantShowcase>

    <VariantShowcase label="Všechny velikosti">
      <AvatarStack max={4} size="2xs">
        <Avatar initials="A" />
        <Avatar initials="B" />
        <Avatar initials="C" />
        <Avatar initials="D" />
        <Avatar initials="E" />
      </AvatarStack>
      <AvatarStack max={4} size="xs">
        <Avatar initials="A" />
        <Avatar initials="B" />
        <Avatar initials="C" />
        <Avatar initials="D" />
        <Avatar initials="E" />
      </AvatarStack>
      <AvatarStack max={4} size="sm">
        <Avatar initials="A" />
        <Avatar initials="B" />
        <Avatar initials="C" />
        <Avatar initials="D" />
        <Avatar initials="E" />
      </AvatarStack>
      <AvatarStack max={4} size="md">
        <Avatar initials="A" />
        <Avatar initials="B" />
        <Avatar initials="C" />
        <Avatar initials="D" />
        <Avatar initials="E" />
      </AvatarStack>
      <AvatarStack max={4} size="lg">
        <Avatar initials="A" />
        <Avatar initials="B" />
        <Avatar initials="C" />
        <Avatar initials="D" />
        <Avatar initials="E" />
      </AvatarStack>
    </VariantShowcase>

    <VariantShowcase label="Varianty spacing">
      <AvatarStack max={5} size="sm" spacing="tight">
        <Avatar initials="A" />
        <Avatar initials="B" />
        <Avatar initials="C" />
        <Avatar initials="D" />
      </AvatarStack>
      <AvatarStack max={5} size="sm" spacing="normal">
        <Avatar initials="A" />
        <Avatar initials="B" />
        <Avatar initials="C" />
        <Avatar initials="D" />
      </AvatarStack>
      <AvatarStack max={5} size="sm" spacing="loose">
        <Avatar initials="A" />
        <Avatar initials="B" />
        <Avatar initials="C" />
        <Avatar initials="D" />
      </AvatarStack>
    </VariantShowcase>

    <H2>Props</H2>
    <PropsTable props={propDefs} />
  </PageLayout>
);
