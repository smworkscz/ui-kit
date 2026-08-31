import React from 'react';
import { FileUpload } from '@smworks-cz/ui-kit';

const col: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 20, width: 340 };
const noop = () => {};

const mkFile = (name: string, kb: number, type: string) =>
  new File([new Uint8Array(Math.round(kb * 1024))], name, { type });

const smlouva = mkFile('smlouva-2025-0148.pdf', 248, 'application/pdf');
const priloha = mkFile('priloha-technicka-zprava.pdf', 1340, 'application/pdf');
const foto = mkFile('fotografie-provozovny.jpg', 812, 'image/jpeg');

export const Default = () => (
  <div style={col}>
    <FileUpload
      label="Přílohy objednávky"
      accept="image/*,.pdf"
      multiple
      helperText="PDF nebo obrázky, maximálně 5 MB na soubor."
      onFiles={noop}
    />
  </div>
);

export const Variants = () => (
  <div style={col}>
    <FileUpload variant="dropzone" label="Dokumenty" accept=".pdf,.docx" onFiles={noop} />
    <FileUpload variant="button" label="Profilová fotografie" accept="image/*" onFiles={noop} />
    <FileUpload
      variant="button"
      buttonStyle="primary"
      label="Import dat"
      buttonLabel="Nahrát CSV soubor"
      accept=".csv"
      onFiles={noop}
    />
  </div>
);

export const WithFiles = () => (
  <div style={col}>
    <FileUpload
      label="Přílohy objednávky"
      multiple
      value={[smlouva, priloha, foto]}
      onFiles={noop}
      helperText="3 soubory připravené k odeslání."
    />
    <FileUpload
      variant="button"
      label="Podepsaná smlouva"
      value={[smlouva]}
      onFiles={noop}
      showFileList={false}
    />
  </div>
);

export const States = () => (
  <div style={col}>
    <FileUpload
      label="Sken občanského průkazu"
      accept="image/*"
      error="Soubor překračuje maximální velikost 5 MB."
      onFiles={noop}
    />
    <FileUpload
      variant="button"
      label="Import dat"
      disabled
      buttonLabel="Import je uzamčen"
      onFiles={noop}
    />
  </div>
);
