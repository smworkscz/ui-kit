import React from 'react';
import { ConfirmProvider, useConfirm, Button, Card } from '@smworks-cz/ui-kit';

type Options = {
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'default' | 'danger';
};

// ConfirmProvider is a context provider - it paints only once something in
// its tree awaits confirm(). These stories render the real composition: a
// card whose button calls confirm(), plus the dialog the provider opened.
const AskOnMount: React.FC<{ options: Options }> = ({ options }) => {
  const confirm = useConfirm();
  React.useEffect(() => {
    confirm(options);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
};

const ProductCard: React.FC<{ options: Options; actionLabel: string; danger?: boolean }> = ({
  options,
  actionLabel,
  danger,
}) => {
  const confirm = useConfirm();
  return (
    <div style={{ width: 420 }}>
      <Card
        bordered
        title="Skládací stůl DUO 120"
        subtitle="SKU 84210 · skladem 12 ks"
        footer={
          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
            <Button size="sm" variant="outline">Upravit</Button>
            <Button
              size="sm"
              variant={danger ? 'danger-outline' : 'primary'}
              onClick={() => confirm(options)}
            >
              {actionLabel}
            </Button>
          </div>
        }
      >
        <p style={{ fontFamily: "'Zalando Sans', sans-serif", fontSize: 14, lineHeight: 1.6, margin: 0, color: '#333' }}>
          Položka je součástí 4 otevřených objednávek.
        </p>
      </Card>
    </div>
  );
};

const deleteOptions: Options = {
  title: 'Smazat položku?',
  description: 'Tato akce je nevratná. Položka bude trvale odstraněna z katalogu.',
  confirmLabel: 'Smazat',
  variant: 'danger',
};

const publishOptions: Options = {
  title: 'Zveřejnit ceník 2026?',
  description: 'Nové ceny se okamžitě projeví ve všech otevřených objednávkách.',
  confirmLabel: 'Zveřejnit',
  cancelLabel: 'Zpět',
};

export const Default = () => (
  <ConfirmProvider>
    <ProductCard options={deleteOptions} actionLabel="Smazat položku" danger />
    <AskOnMount options={deleteOptions} />
  </ConfirmProvider>
);

export const DefaultVariant = () => (
  <ConfirmProvider>
    <ProductCard options={publishOptions} actionLabel="Zveřejnit ceník" />
    <AskOnMount options={publishOptions} />
  </ConfirmProvider>
);
