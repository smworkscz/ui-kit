import React from 'react';
import { Card, Button, Link, Table, Badge } from '../../../src';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable, VariantShowcase } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

const controls: PlaygroundControl[] = [
  { type: 'text', prop: 'title', label: 'Titulek', defaultValue: 'Název karty' },
  { type: 'text', prop: 'subtitle', label: 'Podtitulek', defaultValue: 'Sekundární informace' },
  { type: 'select', prop: 'padding', label: 'Padding', options: ['none', 'sm', 'md', 'lg'], defaultValue: 'md' },
  { type: 'boolean', prop: 'hoverable', label: 'Hoverable', defaultValue: false },
  { type: 'boolean', prop: 'bordered', label: 'S okrajem', defaultValue: true },
  { type: 'boolean', prop: 'footer', label: 'S patičkou', defaultValue: false },
  { type: 'boolean', prop: 'headerActions', label: 'Akce v záhlaví', defaultValue: false },
];

const propDefs: PropDef[] = [
  { name: 'title', type: 'ReactNode', description: 'Nadpis karty.' },
  { name: 'subtitle', type: 'ReactNode', description: 'Sekundární podnadpis.' },
  { name: 'headerActions', type: 'ReactNode', description: 'Akce vpravo v záhlaví vedle titulku (odkaz, tlačítko, badge). Zachová typografii i odsazení.' },
  { name: 'header', type: 'ReactNode', description: 'Vlastní obsah celého záhlaví - nahrazuje title, subtitle i headerActions a nemá odsazení.' },
  { name: 'footer', type: 'ReactNode', description: 'Obsah patičky (odděleno čárou).' },
  { name: 'children', type: 'ReactNode', description: 'Obsah těla karty.' },
  { name: 'hoverable', type: 'boolean', defaultValue: 'false', description: 'Při hoveru se karta mírně zvedne.' },
  { name: 'bordered', type: 'boolean', defaultValue: 'true', description: 'Zobrazí okraj karty.' },
  { name: 'padding', type: "'none' | 'sm' | 'md' | 'lg'", defaultValue: "'md'", description: 'Odsazení těla a patičky. Záhlaví má při none vlastní odsazení (md) a oddělovací čáru.' },
  { name: '...rest', type: 'HTMLAttributes<div>', description: 'onClick, data-*, aria-* a další atributy prochází na kořen.' },
  { name: 'style', type: 'CSSProperties', description: 'Inline styly.' },
  { name: 'className', type: 'string', description: 'CSS třída.' },
];

const tableCols = [
  { key: 'name', header: 'Doména' },
  { key: 'status', header: 'Stav', render: (v: string) => <Badge label={v} variant={v === 'Online' ? 'success' : 'neutral'} size="sm" dot /> },
];
const tableData = [
  { name: 'app.smworks.cz', status: 'Online' },
  { name: 'api.smworks.cz', status: 'Online' },
  { name: 'staging.smworks.cz', status: 'Interní' },
];

export const CardPage: React.FC = () => (
  <PageLayout>
    <H1>Card</H1>
    <Paragraph large>
      Obsahová karta pro seskupení souvisejících informací. Podporuje
      hlavičku, patičku, hover efekt a různé úrovně paddingu.
    </Paragraph>

    <Playground
      controls={controls}
      render={(props) => (
        <div style={{ width: 320 }}>
          <Card
            title={props.title}
            subtitle={props.subtitle}
            padding={props.padding}
            hoverable={props.hoverable}
            bordered={props.bordered}
            footer={props.footer ? <Button size="sm">Akce</Button> : undefined}
            headerActions={props.headerActions ? <Link href="#" variant="muted">Vše</Link> : undefined}
          >
            <p style={{ fontSize: 14, opacity: 0.7, lineHeight: 1.6, margin: 0 }}>
              Toto je ukázkový obsah karty. Může obsahovat text,
              obrázky nebo další komponenty.
            </p>
          </Card>
        </div>
      )}
    />

    <H2>Varianty</H2>
    <VariantShowcase label="Padding">
      <Card title="None" padding="none"><p style={{ fontSize: 13, opacity: 0.6, margin: 0, padding: 8 }}>padding: none (tělo bez odsazení, titulek s ním)</p></Card>
      <Card title="Small" padding="sm"><p style={{ fontSize: 13, opacity: 0.6, margin: 0 }}>padding: sm</p></Card>
      <Card title="Medium" padding="md"><p style={{ fontSize: 13, opacity: 0.6, margin: 0 }}>padding: md</p></Card>
    </VariantShowcase>

    <H2>Titulek s akcí</H2>
    <VariantShowcase label="headerActions - odkaz vpravo, titulek písmem kitu">
      <div style={{ width: 360 }}>
        <Card title="Poslední změny" subtitle="Za posledních 24 hodin" headerActions={<Link href="#" variant="muted">Zobrazit vše</Link>}>
          <p style={{ fontSize: 14, opacity: 0.7, lineHeight: 1.6, margin: 0 }}>3 nasazení, 1 změna konfigurace.</p>
        </Card>
      </div>
    </VariantShowcase>

    <H2>Tabulka v kartě</H2>
    <Paragraph>
      <code>padding="none"</code> nechá tělo bez odsazení, titulek si své odsazení podrží a pod záhlavím se vykreslí oddělovací čára.
      Tabulka uvnitř dostane <code>bordered={'{false}'}</code>, aby se rám a pozadí nezdvojily.
    </Paragraph>
    <VariantShowcase label="Card padding=none + Table bordered=false">
      <div style={{ width: 420 }}>
        <Card title="Veřejné domény" headerActions={<Button size="sm" variant="secondary">Přidat</Button>} padding="none">
          <Table columns={tableCols} data={tableData} bordered={false} />
        </Card>
      </div>
    </VariantShowcase>

    <H2>Props</H2>
    <PropsTable props={propDefs} />
  </PageLayout>
);
