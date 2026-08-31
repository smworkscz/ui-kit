import React from 'react';
import { ConfirmDialog, Button } from '@smworks-cz/ui-kit';

const noop = () => {};

export const Default = () => (
  <>
    <Button>Uložit změny</Button>
    <ConfirmDialog
      open
      onConfirm={noop}
      onCancel={noop}
      title="Potvrdit změny?"
      description="Nový ceník se okamžitě projeví ve všech otevřených objednávkách."
      confirmLabel="Uložit"
      cancelLabel="Zpět"
    />
  </>
);

export const Danger = () => (
  <>
    <Button variant="danger-outline">Smazat položku</Button>
    <ConfirmDialog
      open
      onConfirm={noop}
      onCancel={noop}
      title="Smazat položku?"
      description="Tato akce je nevratná. Položka bude trvale odstraněna z katalogu."
      variant="danger"
      confirmLabel="Smazat"
    />
  </>
);

export const Loading = () => (
  <>
    <Button variant="outline">Odeslat objednávku</Button>
    <ConfirmDialog
      open
      loading
      onConfirm={noop}
      onCancel={noop}
      title="Odeslat objednávku dopravci?"
      description="Objednávka OBJ-2481 bude předána dopravci a zákazník obdrží potvrzení e-mailem."
      confirmLabel="Odeslat"
    />
  </>
);
