import React, { useState } from 'react';
import { FileUpload } from '../../../src';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable, VariantShowcase } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

const controls: PlaygroundControl[] = [
  { type: 'select', prop: 'variant', label: 'Varianta', options: ['dropzone', 'button'], defaultValue: 'dropzone' },
  { type: 'select', prop: 'buttonStyle', label: 'Styl tlačítka', options: ['default', 'primary'], defaultValue: 'default' },
  { type: 'boolean', prop: 'multiple', label: 'Multiple', defaultValue: false },
  { type: 'boolean', prop: 'showFileList', label: 'Seznam souborů', defaultValue: true },
  { type: 'boolean', prop: 'disabled', label: 'Disabled', defaultValue: false },
  { type: 'boolean', prop: 'error', label: 'Chyba', defaultValue: false },
];

const propDefs: PropDef[] = [
  { name: 'variant', type: "'dropzone' | 'button'", defaultValue: "'dropzone'", description: 'Vizuální varianta - velká zóna nebo kompaktní tlačítko.' },
  { name: 'buttonStyle', type: "'default' | 'primary'", defaultValue: "'default'", description: 'Styl button varianty - neutrální pole nebo primární tlačítko.' },
  { name: 'showFileList', type: 'boolean', defaultValue: 'true', description: 'Zobrazí seznam nahraných souborů.' },
  { name: 'value', type: 'File[]', description: 'Řízená hodnota — pole souborů. Předejte [] pro skrytí souborů (např. po zpracování uploadu jinde).' },
  { name: 'onFiles', type: '(files: File[]) => void', description: 'Callback s vybranými soubory.' },
  { name: 'onReject', type: '(rejected: { file, reason }[]) => void', description: "Soubory, které kit odmítl: reason 'size' (nad maxSize) nebo 'duplicate'. Zbytek dávky se přijme." },
  { name: 'accept', type: 'string', description: "Povolené typy souborů (např. 'image/*,.pdf')." },
  { name: 'multiple', type: 'boolean', defaultValue: 'false', description: 'Více souborů najednou.' },
  { name: 'maxSize', type: 'number', description: 'Maximální velikost v bajtech. Odmítne jen soubory nad limit, ne celou dávku.' },
  { name: 'dedupe', type: 'boolean', defaultValue: 'true', description: 'V multiple přeskočí soubory, které už v seznamu jsou (name + size + lastModified).' },
  { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Zakáže nahrávání.' },
  { name: 'label', type: 'string', description: 'Popisek.' },
  { name: 'helperText', type: 'string', description: 'Nápovědný text pod zónou.' },
  { name: 'buttonLabel', type: 'string', description: 'Text tlačítka u button varianty (místo názvu souboru).' },
  { name: 'error', type: 'boolean | string', description: 'Chybový stav.' },
  { name: '...rest', type: 'HTMLAttributes<div>', description: 'aria-*, data-*, role a další atributy prochází na kořenový element.' },
  { name: 'style', type: 'CSSProperties', description: 'Inline styly.' },
  { name: 'className', type: 'string', description: 'CSS třída.' },
];

const RejectDemo: React.FC = () => {
  const [rejected, setRejected] = useState<string[]>([]);
  return (
    <div style={{ width: 360, display: 'flex', flexDirection: 'column', gap: 8 }}>
      <FileUpload
        label="Přílohy (max 200 kB na soubor)"
        multiple
        maxSize={200 * 1024}
        helperText="Větší soubory se odmítnou, ostatní z dávky se přijmou. Duplicity se přeskočí."
        onReject={(items) => setRejected(items.map((r) => `${r.file.name} (${r.reason})`))}
      />
      {rejected.length > 0 && <span style={{ fontSize: 12, opacity: 0.6 }}>onReject: {rejected.join(', ')}</span>}
    </div>
  );
};

export const FileUploadPage: React.FC = () => (
  <PageLayout>
    <H1>FileUpload</H1>
    <Paragraph large>
      Nahrání souborů přetažením nebo kliknutím. Tři styly - velká dropzone,
      kompaktní vstup a primární tlačítko.
    </Paragraph>

    <Playground
      controls={controls}
      render={(props) => (
        <div style={{ width: 360 }}>
          <FileUpload
            variant={props.variant}
            buttonStyle={props.buttonStyle}
            multiple={props.multiple}
            showFileList={props.showFileList}
            disabled={props.disabled}
            error={props.error ? 'Soubor je příliš velký' : false}
            label="Dokumenty"
            accept="image/*,.pdf"
          />
        </div>
      )}
    />

    <H2>Varianty</H2>
    <VariantShowcase label="Dropzone (výchozí)">
      <div style={{ width: 340 }}>
        <FileUpload variant="dropzone" label="Přílohy" accept="image/*,.pdf" />
      </div>
    </VariantShowcase>
    <VariantShowcase label="Button - kompaktní vstup">
      <div style={{ width: 340 }}>
        <FileUpload variant="button" label="Profilový obrázek" accept="image/*" />
      </div>
    </VariantShowcase>
    <VariantShowcase label="Button - primární tlačítko">
      <FileUpload variant="button" buttonStyle="primary" label="Přílohy" accept="image/*,.pdf" />
    </VariantShowcase>
    <VariantShowcase label="Bez seznamu souborů">
      <div style={{ width: 340 }}>
        <FileUpload variant="button" label="Avatar" accept="image/*" showFileList={false} />
      </div>
    </VariantShowcase>

    <H2>Odmítnuté soubory</H2>
    <VariantShowcase label="maxSize po souborech + onReject + dedupe">
      <RejectDemo />
    </VariantShowcase>

    <H2>Props</H2>
    <PropsTable props={propDefs} />
  </PageLayout>
);
