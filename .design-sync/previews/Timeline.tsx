import React from 'react';
import { Timeline } from '@smworks-cz/ui-kit';
import {
  CheckCircleIcon,
  PackageIcon,
  TruckIcon,
  MapPinIcon,
} from '@phosphor-icons/react';

const objednavka = [
  {
    title: 'Objednávka přijata',
    date: '12. 8. · 09:14',
    description: 'Objednávka OBJ-2481 byla zaevidována do systému.',
  },
  {
    title: 'Platba potvrzena',
    date: '12. 8. · 09:21',
    description: 'Úhrada kartou ve výši 48 250 Kč byla autorizována.',
    color: '#00A205',
  },
  { title: 'Připraveno k expedici', date: '12. 8. · 15:40' },
  {
    title: 'Předáno dopravci',
    date: '13. 8. · 07:05',
    description: 'Zásilku převzal dopravce PPL, číslo 04123998817.',
    color: '#2D7FF9',
  },
  { title: 'Doručeno', date: '14. 8. · 11:32', color: '#9C27B0' },
];

const sIkonami = [
  { title: 'Objednávka potvrzena', date: '12. 8.', icon: <CheckCircleIcon size={16} weight="fill" />, color: '#00A205' },
  {
    title: 'Zabaleno',
    date: '12. 8.',
    icon: <PackageIcon size={16} weight="fill" />,
    description: 'Zásilka zabalena a označena štítkem.',
  },
  { title: 'Na cestě', date: '13. 8.', icon: <TruckIcon size={16} weight="fill" />, color: '#2D7FF9' },
  {
    title: 'Doručeno',
    date: '14. 8.',
    icon: <MapPinIcon size={16} weight="fill" />,
    color: '#9C27B0',
    description: 'Předáno na adrese Václavské náměstí 1, Praha.',
  },
];

export const Vertical = () => <Timeline items={objednavka} style={{ width: '100%', maxWidth: 460 }} />;

export const WithIcons = () => <Timeline items={sIkonami} style={{ width: '100%', maxWidth: 460 }} />;

export const Horizontal = () => (
  <Timeline items={sIkonami} orientation="horizontal" style={{ width: '100%', maxWidth: 660 }} />
);
