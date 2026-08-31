import React from 'react';
import { FormWizard, Input } from '@smworks-cz/ui-kit';

const noop = () => {};

const heading: React.CSSProperties = {
  margin: '0 0 14px',
  fontFamily: "'Zalando Sans Expanded', sans-serif",
  fontSize: 15,
  fontWeight: 600,
};

const fields: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 12,
  maxWidth: 380,
};

const Contact = () => (
  <div>
    <h3 style={heading}>Kontaktní údaje</h3>
    <div style={fields}>
      <Input label="Jméno a příjmení" placeholder="Jan Novák" />
      <Input label="E-mail" placeholder="jan.novak@firma.cz" />
    </div>
  </div>
);

const Delivery = () => (
  <div>
    <h3 style={heading}>Doručovací adresa</h3>
    <div style={fields}>
      <Input label="Ulice a číslo popisné" placeholder="Bezručova 12" />
      <Input label="Město" placeholder="Brno" />
      <Input label="PSČ" placeholder="602 00" />
    </div>
  </div>
);

const Summary = () => (
  <div>
    <h3 style={heading}>Souhrn objednávky</h3>
    <div style={{ fontFamily: "'Zalando Sans', sans-serif", fontSize: 14, lineHeight: 1.7 }}>
      Jan Novák, jan.novak@firma.cz<br />
      Bezručova 12, 602 00 Brno<br />
      Doprava: PPL do 2 pracovních dnů
    </div>
  </div>
);

const steps = [
  { label: 'Kontakt', description: 'Osobní údaje', content: <Contact /> },
  { label: 'Adresa', description: 'Doručení', content: <Delivery /> },
  { label: 'Souhrn', description: 'Odeslání', content: <Summary /> },
];

export const Basic = () => (
  <div style={{ width: '100%' }}>
    <FormWizard steps={steps} activeStep={0} onStepChange={noop} />
  </div>
);

export const Vertical = () => (
  <div style={{ width: '100%' }}>
    <FormWizard steps={steps} activeStep={1} orientation="vertical" onStepChange={noop} />
  </div>
);

export const LastStep = () => (
  <div style={{ width: '100%' }}>
    <FormWizard
      steps={steps}
      activeStep={2}
      onStepChange={noop}
      finishLabel="Odeslat objednávku"
    />
  </div>
);

export const WithoutNavigation = () => (
  <div style={{ width: '100%' }}>
    <FormWizard steps={steps} activeStep={1} onStepChange={noop} showNavigation={false} />
  </div>
);
