import React from 'react';
import { Tree } from '@smworks-cz/ui-kit';
import {
  FolderIcon,
  FolderOpenIcon,
  FilePdfIcon,
  FileXlsIcon,
  FileTextIcon,
  ImageIcon,
} from '@phosphor-icons/react';

const frame: React.CSSProperties = { width: '100%', maxWidth: 320 };

const sklad = [
  {
    id: 'naradi',
    label: 'Ruční nářadí',
    children: [
      {
        id: 'vrtacky',
        label: 'Vrtačky a šroubováky',
        children: [
          { id: 'v-narex', label: 'Narex EVP 13 G-2H3' },
          { id: 'v-bosch', label: 'Bosch GSR 18V-55' },
          { id: 'v-makita', label: 'Makita DHP484Z' },
        ],
      },
      {
        id: 'klice',
        label: 'Klíče a sady',
        children: [
          { id: 'k-tona', label: 'Tona Expert 24 ks' },
          { id: 'k-wera', label: 'Wera Joker 8 ks' },
        ],
      },
    ],
  },
  {
    id: 'elektro',
    label: 'Elektronářadí',
    children: [
      { id: 'e-bruska', label: 'Úhlová bruska Makita' },
      { id: 'e-pila', label: 'Okružní pila DeWalt' },
    ],
  },
  { id: 'spojovaci', label: 'Spojovací materiál' },
  { id: 'ochrana', label: 'Ochranné pomůcky' },
];

const dokumenty = [
  {
    id: 'smlouvy',
    label: 'Smlouvy 2026',
    icon: <FolderOpenIcon size={16} />,
    children: [
      { id: 's-novak', label: 'Novák s.r.o. — rámcová.pdf', icon: <FilePdfIcon size={16} /> },
      { id: 's-dvorak', label: 'Dvořák a syn — dodatek 1.pdf', icon: <FilePdfIcon size={16} /> },
    ],
  },
  {
    id: 'fakturace',
    label: 'Fakturace',
    icon: <FolderIcon size={16} />,
    children: [
      { id: 'f-prehled', label: 'Přehled Q2.xlsx', icon: <FileXlsIcon size={16} /> },
      { id: 'f-podklady', label: 'Podklady k DPH.docx', icon: <FileTextIcon size={16} /> },
    ],
  },
  { id: 'logo', label: 'Logo — nová verze.png', icon: <ImageIcon size={16} /> },
];

export const Basic = () => (
  <div style={frame}>
    <Tree data={sklad} defaultExpanded={['naradi', 'vrtacky']} selectedId="v-bosch" />
  </div>
);

export const Collapsed = () => (
  <div style={frame}>
    <Tree data={sklad} />
  </div>
);

export const WithIcons = () => (
  <div style={frame}>
    <Tree data={dokumenty} defaultExpanded={['smlouvy', 'fakturace']} selectedId="f-prehled" />
  </div>
);
