import React from 'react';
import { Button } from '../../../src';
import { Plus, ArrowRight, DownloadSimple, Trash, PencilSimple, TextB } from '@phosphor-icons/react';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable, VariantShowcase } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

const variants = ['primary', 'secondary', 'outline', 'ghost', 'danger', 'danger-outline', 'danger-ghost', 'link'] as const;
const sizes = ['xs', 'sm', 'md', 'lg'] as const;

const controls: PlaygroundControl[] = [
  { type: 'select', prop: 'variant', label: 'Varianta', options: [...variants], defaultValue: 'primary' },
  { type: 'select', prop: 'size', label: 'Velikost', options: ['xs', 'sm', 'md', 'lg'], defaultValue: 'md' },
  { type: 'text', prop: 'children', label: 'Text', defaultValue: 'Tlačítko' },
  { type: 'boolean', prop: 'loading', label: 'Loading', defaultValue: false },
  { type: 'boolean', prop: 'disabled', label: 'Disabled', defaultValue: false },
  { type: 'boolean', prop: 'fullWidth', label: 'Full width', defaultValue: false },
  { type: 'boolean', prop: 'icon', label: 'S ikonou', defaultValue: false },
  { type: 'boolean', prop: 'active', label: 'Active', defaultValue: false },
  { type: 'boolean', prop: 'tooltip', label: 'Tooltip', defaultValue: false },
  { type: 'select', prop: 'loadingPosition', label: 'Loading pozice', options: ['replace', 'after-text'], defaultValue: 'replace' },
];

const propDefs: PropDef[] = [
  { name: 'variant', type: "'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'danger-outline' | 'danger-ghost' | 'link'", defaultValue: "'primary'", description: 'Vizuální styl. secondary má jemné tónované pozadí, outline rámeček, ghost pozadí až na hover, danger-ghost červenou ikonu/text, link vypadá jako odkaz (bez paddingu, podtržení na hover).' },
  { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", defaultValue: "'md'", description: 'Velikostní preset, výška 28 / 32 / 36 / 40 px.' },
  { name: 'icon', type: 'ReactNode', description: 'Volitelná ikona (SVG nebo komponenta). Bez children je tlačítko čtverec (šířka = výška) a vyžaduje aria-label.' },
  { name: 'aria-label', type: 'string', description: 'Povinný, pokud tlačítko nemá children (jen ikona). Typově: children NEBO aria-label.' },
  { name: 'iconPosition', type: "'left' | 'right'", defaultValue: "'left'", description: 'Pozice ikony vůči textu.' },
  { name: 'loading', type: 'boolean', defaultValue: 'false', description: 'Zobrazí spinner a zakáže interakci. Šířka tlačítka se nemění.' },
  { name: 'active', type: 'boolean', description: 'Sepnutý stav (toggle v toolbaru): zvýrazněné pozadí a aria-pressed. Bez zadání se aria-pressed nevykresluje.' },
  { name: 'tooltip', type: 'ReactNode', description: 'Obsah tooltipu; tlačítko se obalí Tooltipem (funguje i u zakázaného tlačítka).' },
  { name: 'fullWidth', type: 'boolean', defaultValue: 'false', description: 'Vyplní dostupnou šířku (flex: 1 1 auto, min-width: 0). Ve flex řádku vedle jiných tlačítek nepřeteče rodiče.' },
  { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Zakáže interakci s tlačítkem.' },
  { name: 'onClick', type: 'MouseEventHandler<HTMLButtonElement>', description: 'Callback při kliknutí (z nativních atributů).' },
  { name: '...rest', type: 'ButtonHTMLAttributes / AnchorHTMLAttributes', description: 'Ostatní nativní atributy (type, form, name, value, aria-*, data-*) podle toho, zda je zadáno href.' },
  { name: 'href', type: 'string', description: 'Pokud je zadáno, vykreslí se jako <a> místo <button>.' },
  { name: 'target', type: 'string', description: 'Cíl odkazu (např. "_blank"). Pouze s href. U _blank se automaticky nastaví rel="noopener noreferrer".' },
  { name: 'children', type: 'ReactNode', description: 'Textový obsah tlačítka. Povinný, pokud není zadán aria-label.' },
  { name: 'ref', type: 'Ref<HTMLButtonElement | HTMLAnchorElement>', description: 'Forwardovaný ref na kořenový <button> / <a>.' },
  { name: 'style', type: 'CSSProperties', description: 'Inline styly.' },
  { name: 'className', type: 'string', description: 'CSS třída.' },
  { name: 'loadingPosition', type: "'replace' | 'after-text'", defaultValue: "'replace'", description: 'Pozice spinneru při loading. after-text zobrazí spinner za textem a rezervuje mu místo i mimo loading (šířka se nemění).' },
];

export const ButtonPage: React.FC = () => (
  <PageLayout>
    <H1>Button</H1>
    <Paragraph large>
      Tlačítko pro primární akce, sekundární operace, obrysové, ghost, nebezpečné a odkazové varianty.
      Podporuje ikony, loading stav a může se vykreslit jako odkaz.
    </Paragraph>

    <Playground
      controls={controls}
      render={(props) => (
        <Button
          variant={props.variant}
          size={props.size}
          loading={props.loading as boolean}
          disabled={props.disabled as boolean}
          fullWidth={props.fullWidth as boolean}
          icon={props.icon ? <Plus size={16} weight="bold" /> : undefined}
          loadingPosition={props.loadingPosition as 'replace' | 'after-text'}
          active={props.active ? true : undefined}
          tooltip={props.tooltip ? 'Nápověda tlačítka' : undefined}
        >
          {props.children}
        </Button>
      )}
    />

    <H2>Varianty a velikosti</H2>
    <Paragraph>Všechny varianty ve všech velikostech (výška 28 / 32 / 36 / 40 px).</Paragraph>
    {sizes.map((sz) => (
      <VariantShowcase key={sz} label={`size="${sz}"`}>
        {variants.map((v) => (
          <Button key={v} variant={v} size={sz}>{v}</Button>
        ))}
      </VariantShowcase>
    ))}

    <H2>Čtvercové tlačítko s ikonou</H2>
    <Paragraph>Bez children je tlačítko čtverec (šířka = výška) a vyžaduje aria-label.</Paragraph>
    {sizes.map((sz) => (
      <VariantShowcase key={sz} label={`size="${sz}"`}>
        {variants.filter((v) => v !== 'link').map((v) => (
          <Button key={v} variant={v} size={sz} icon={<PencilSimple size={16} weight="bold" />} aria-label={`Upravit (${v})`} />
        ))}
      </VariantShowcase>
    ))}

    <VariantShowcase label="Active (toggle) + aria-pressed">
      <Button variant="ghost" size="sm" active icon={<TextB size={16} weight="bold" />} aria-label="Tučně" />
      <Button variant="secondary" active>Aktivní</Button>
      <Button variant="outline" active>Aktivní</Button>
      <Button variant="ghost">Neaktivní</Button>
    </VariantShowcase>

    <VariantShowcase label="Tooltip (včetně zakázaného tlačítka)">
      <Button variant="ghost" icon={<Trash size={16} weight="bold" />} aria-label="Smazat" tooltip="Smazat záznam" />
      <Button variant="outline" tooltip="Nápověda k tlačítku">S tooltipem</Button>
      <Button variant="outline" disabled tooltip="Nelze, chybí oprávnění">Zakázané</Button>
    </VariantShowcase>

    <VariantShowcase label="Link">
      <Button variant="link">Zobrazit detail</Button>
      <Button variant="link" icon={<ArrowRight size={16} weight="bold" />} iconPosition="right">Pokračovat</Button>
      <Button variant="link" href="#" size="sm">Odkaz (href)</Button>
    </VariantShowcase>

    <VariantShowcase label="S ikonou">
      <Button icon={<Plus size={16} weight="bold" />}>Přidat</Button>
      <Button variant="secondary" icon={<DownloadSimple size={16} weight="bold" />}>Stáhnout</Button>
      <Button variant="outline" icon={<ArrowRight size={16} weight="bold" />} iconPosition="right">Další</Button>
    </VariantShowcase>

    <VariantShowcase label="Stavy">
      <Button loading>Načítání</Button>
      <Button disabled>Zakázáno</Button>
      <Button icon={<Plus size={16} weight="bold" />} aria-label="Přidat" />
      <Button icon={<Plus size={16} weight="bold" />} aria-label="Přidat" loading />
    </VariantShowcase>

    <VariantShowcase label="Loading za textem">
      <Button loading loadingPosition="after-text">Ukládání</Button>
      <Button loading loadingPosition="after-text" variant="secondary">Odesílání</Button>
      <Button loading loadingPosition="after-text" variant="outline">Načítání</Button>
    </VariantShowcase>

    <VariantShowcase label="fullWidth ve flex řádku vedle jiného tlačítka - vyplní zbytek, nepřeteče">
      <div style={{ display: 'flex', gap: 8, width: 320, padding: 8, border: '1px dashed rgba(128,128,128,0.4)', borderRadius: 8 }}>
        <Button variant="outline">Znovu</Button>
        <Button fullWidth>Odeslat dokument</Button>
      </div>
    </VariantShowcase>

    <VariantShowcase label="Ikona jako potomek zůstane v řádku (i s CSS resetem svg { display: block })">
      <Button variant="outline"><Plus size={16} weight="bold" /> Přidat položku</Button>
      <Button variant="secondary">Stáhnout <DownloadSimple size={16} weight="bold" /></Button>
    </VariantShowcase>

    <H2>Props</H2>
    <PropsTable props={propDefs} />
  </PageLayout>
);
