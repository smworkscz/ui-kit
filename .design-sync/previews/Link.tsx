import React from 'react';
import { Link } from '@smworks-cz/ui-kit';
import {
  ArrowSquareOutIcon,
  ArrowLeftIcon,
  DownloadSimpleIcon,
  ReceiptIcon,
  TruckIcon,
  GearIcon,
  SignOutIcon,
} from '@phosphor-icons/react';

const row: React.CSSProperties = { display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap' };

export const Variants = () => (
  <div style={row}>
    <Link href="#">Zobrazit fakturu</Link>
    <Link href="#" variant="danger">Zrušit objednávku</Link>
  </div>
);

export const WithIcon = () => (
  <div style={row}>
    <Link href="#" icon={<ArrowLeftIcon size={14} />}>Zpět na přehled</Link>
    <Link href="#" icon={<ArrowSquareOutIcon size={14} />} iconPosition="right">Otevřít v novém okně</Link>
    <Link href="#" icon={<DownloadSimpleIcon size={14} />}>Stáhnout PDF</Link>
  </div>
);

export const LinkList = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'flex-start' }}>
    <Link href="#" icon={<ReceiptIcon size={14} />}>Faktury a doklady</Link>
    <Link href="#" icon={<TruckIcon size={14} />}>Sledování zásilek</Link>
    <Link href="#" icon={<GearIcon size={14} />}>Nastavení účtu</Link>
    <Link href="#" variant="danger" icon={<SignOutIcon size={14} />}>Odhlásit se</Link>
  </div>
);
