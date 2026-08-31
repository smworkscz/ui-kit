import React from 'react';
import { Textarea } from '@smworks-cz/ui-kit';

const col: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 16, width: 340 };
const noop = () => {};

export const Default = () => (
  <div style={col}>
    <Textarea
      label="Poznámka k objednávce"
      placeholder="Napište, kam máme zásilku doručit..."
      helperText="Poznámku uvidí pouze pracovník skladu."
      rows={4}
      fullWidth
    />
  </div>
);

export const Sizes = () => (
  <div style={col}>
    <Textarea size="sm" label="Malé" rows={2} placeholder="Kompaktní pole" fullWidth />
    <Textarea size="md" label="Střední" rows={3} placeholder="Výchozí pole" fullWidth />
    <Textarea size="lg" label="Velké" rows={3} placeholder="Zvýrazněné pole" fullWidth />
  </div>
);

export const WithCounter = () => (
  <div style={col}>
    <Textarea
      label="Popis produktu"
      maxLength={200}
      rows={4}
      fullWidth
      value="Ručně šitá kožená brašna z italské usně. Vhodná pro notebook do 14 palců."
      onChange={noop}
    />
  </div>
);

export const States = () => (
  <div style={col}>
    <Textarea
      label="Důvod reklamace"
      required
      error="Popište prosím závadu alespoň jednou větou"
      rows={3}
      fullWidth
      placeholder="Zboží dorazilo poškozené..."
    />
    <Textarea
      label="Odesíláme"
      loading
      rows={3}
      fullWidth
      value="Zásilka byla předána dopravci."
      onChange={noop}
    />
    <Textarea
      label="Archivovaná poznámka"
      disabled
      rows={3}
      fullWidth
      value="Objednávka byla stornována zákazníkem 12. 3. 2025."
      onChange={noop}
    />
  </div>
);
