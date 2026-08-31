import React from 'react';
import { FormField, Input, Textarea, Switch, Select } from '@smworks-cz/ui-kit';

const col: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 20, width: 380 };
const noop = () => {};

export const Default = () => (
  <div style={col}>
    <FormField label="E-mail" required helperText="Zadejte pracovní e-mail.">
      <Input placeholder="jan.novak@firma.cz" fullWidth />
    </FormField>
    <FormField label="Poznámka" helperText="Nepovinné, maximálně pár vět.">
      <Textarea rows={3} placeholder="Doplňující informace..." fullWidth />
    </FormField>
  </div>
);

export const Inline = () => (
  <div style={col}>
    <FormField label="Jméno" inline labelWidth={120}>
      <Input placeholder="Jan Novák" fullWidth />
    </FormField>
    <FormField label="E-mail" inline labelWidth={120} required>
      <Input placeholder="jan.novak@firma.cz" fullWidth />
    </FormField>
    <FormField label="Newsletter" inline labelWidth={120}>
      <Switch checked onChange={noop} label="Odebírat novinky" />
    </FormField>
  </div>
);

export const WithError = () => (
  <div style={col}>
    <FormField label="E-mail" required error="Neplatná e-mailová adresa">
      <Input defaultValue="jan.novak@firma" fullWidth />
    </FormField>
    <FormField label="Heslo" required error="Heslo musí mít alespoň 8 znaků">
      <Input type="password" defaultValue="1234" fullWidth />
    </FormField>
  </div>
);

export const WithSelect = () => (
  <div style={col}>
    <FormField label="Způsob dopravy" required helperText="Doručení do 2 pracovních dnů.">
      <Select
        value="ppl"
        onChange={noop}
        options={[
          { value: 'ppl', label: 'PPL - doručení na adresu' },
          { value: 'zasilkovna', label: 'Zásilkovna - výdejní místo' },
          { value: 'osobne', label: 'Osobní odběr v Brně' },
        ]}
        style={{ width: '100%' }}
      />
    </FormField>
  </div>
);
