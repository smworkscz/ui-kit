import React from 'react';
import { ToasterProvider, useToast, Button, Card } from '@smworks-cz/ui-kit';

type Raised = { variant?: 'info' | 'success' | 'error'; title: string; content?: string };

// ToasterProvider is a context provider - it only paints once something in
// its tree calls toast(). These stories render the real composition: a card
// whose button raises toasts, plus toasts already on screen (duration 0 so
// the auto-dismiss timer cannot empty the card mid-capture).
const RaiseOnMount: React.FC<{ items: Raised[] }> = ({ items }) => {
  const { toast } = useToast();
  React.useEffect(() => {
    items.forEach((i) => toast({ ...i, duration: 0 }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
};

// The card html gives the story root a transform (translateZ), which makes it
// the containing block for the toaster's position:fixed stack. A screen-sized
// frame keeps the toasts anchored where the product puts them.
const PriceListCard: React.FC<{ topPad?: number }> = ({ topPad = 0 }) => {
  const { toast } = useToast();
  return (
    <div style={{ width: 420, minHeight: 620, paddingTop: topPad, boxSizing: 'border-box' }}>
      <Card
        bordered
        title="Ceník 2026"
        subtitle="Naposledy upraveno 14. 5. v 8:20"
        footer={
          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
            <Button size="sm" variant="outline">Zahodit</Button>
            <Button
              size="sm"
              onClick={() => toast({ variant: 'success', title: 'Uloženo', content: 'Ceník 2026 byl uložen.' })}
            >
              Uložit změny
            </Button>
          </div>
        }
      >
        <p style={{ fontFamily: "'Zalando Sans', sans-serif", fontSize: 14, lineHeight: 1.6, margin: 0, color: '#333' }}>
          Změna se projeví ve všech otevřených objednávkách. Uložení potvrdí notifikace.
        </p>
      </Card>
    </div>
  );
};

export const Default = () => (
  <ToasterProvider>
    <PriceListCard />
    <RaiseOnMount items={[{ variant: 'success', title: 'Uloženo', content: 'Ceník 2026 byl uložen.' }]} />
  </ToasterProvider>
);

export const Stacked = () => (
  <ToasterProvider>
    <PriceListCard />
    <RaiseOnMount
      items={[
        { variant: 'info', title: 'Export běží', content: 'Připravujeme XLSX se 1 240 objednávkami.' },
        { variant: 'error', title: 'Chyba připojení', content: 'Objednávku se nepodařilo odeslat.' },
        { variant: 'success', title: 'Uloženo', content: 'Ceník 2026 byl uložen.' },
      ]}
    />
  </ToasterProvider>
);

export const TopCenter = () => (
  <ToasterProvider position="top-center" toastWidth={420}>
    <PriceListCard topPad={160} />
    <RaiseOnMount items={[{ variant: 'info', title: 'Synchronizace skladu', content: 'Zpracováno 640 z 1 240 položek.' }]} />
  </ToasterProvider>
);
