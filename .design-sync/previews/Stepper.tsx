import React from 'react';
import { Stepper } from '@smworks-cz/ui-kit';

const steps = [
  { label: 'Košík', description: 'Kontrola položek' },
  { label: 'Doprava', description: 'Způsob doručení' },
  { label: 'Platba', description: 'Fakturační údaje' },
  { label: 'Souhrn', description: 'Dokončení objednávky' },
];

export const Horizontal = () => (
  <div style={{ width: '100%' }}>
    <Stepper steps={steps} activeStep={1} />
  </div>
);

export const Vertical = () => (
  <div style={{ width: 280 }}>
    <Stepper steps={steps} activeStep={2} orientation="vertical" />
  </div>
);

export const WithoutDescriptions = () => (
  <div style={{ width: '100%' }}>
    <Stepper
      steps={[{ label: 'Údaje' }, { label: 'Ověření' }, { label: 'Hotovo' }]}
      activeStep={0}
    />
  </div>
);

export const AllCompleted = () => (
  <div style={{ width: '100%' }}>
    <Stepper steps={steps} activeStep={steps.length} />
  </div>
);
