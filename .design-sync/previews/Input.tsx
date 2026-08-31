import React from 'react';
import { Input } from '@smworks-cz/ui-kit';
import { MagnifyingGlass, EnvelopeSimple, Lock, Phone } from '@phosphor-icons/react';

const col: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 16, width: 300 };
const noop = () => {};

export const Default = () => (
  <div style={col}>
    <Input
      label="E-mail"
      placeholder="jan.novak@firma.cz"
      helperText="Na tuto adresu pošleme potvrzení objednávky."
    />
  </div>
);

export const Sizes = () => (
  <div style={col}>
    <Input size="sm" label="Malé" placeholder="Kompaktní pole" />
    <Input size="md" label="Střední" placeholder="Výchozí pole" />
    <Input size="lg" label="Velké" placeholder="Zvýrazněné pole" />
  </div>
);

export const WithIcon = () => (
  <div style={col}>
    <Input icon={<MagnifyingGlass size={16} />} placeholder="Hledat objednávky..." />
    <Input label="E-mail" icon={<EnvelopeSimple size={16} />} placeholder="jan.novak@firma.cz" />
    <Input label="Heslo" icon={<Lock size={16} />} type="password" defaultValue="Bezpecne2024" />
    <Input label="Telefon" icon={<Phone size={16} />} iconPosition="right" placeholder="+420 601 234 567" />
  </div>
);

export const States = () => (
  <div style={col}>
    <Input label="Město" defaultValue="Brno" />
    <Input label="IČO" error="Zadejte platné osmimístné IČO" defaultValue="1234" />
    <Input label="Ověřujeme dostupnost" loading defaultValue="jan.novak@firma.cz" />
    <Input label="Variabilní symbol" disabled defaultValue="2024001832" />
    <Input label="Zákazník" clearable value="Novák s.r.o." onChange={noop} />
  </div>
);
