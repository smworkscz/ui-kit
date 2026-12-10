import React, { useState } from 'react';
import { ConfirmDialog, ConfirmProvider, useConfirm, Button, Input } from '../../../src';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable, VariantShowcase, CodeBlock } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

const controls: PlaygroundControl[] = [
  { type: 'select', prop: 'variant', label: 'Varianta', options: ['default', 'danger'], defaultValue: 'default' },
  { type: 'boolean', prop: 'loading', label: 'Načítání', defaultValue: false },
  { type: 'boolean', prop: 'dismissable', label: 'Dismissable', defaultValue: true },
];

const optionsDefs: PropDef[] = [
  { name: 'title', type: 'string', required: true, description: 'Titulek dialogu.' },
  { name: 'description', type: 'ReactNode', description: 'Popis akce. Text nebo ReactNode.' },
  { name: 'content', type: 'ReactNode | (ctx) => ReactNode', description: 'Vlastní obsah pod popisem. Funkce dostane { confirm, cancel, setConfirmDisabled }.' },
  { name: 'confirmDisabled', type: 'boolean', defaultValue: 'false', description: 'Počáteční stav potvrzovacího tlačítka.' },
  { name: 'confirmLabel', type: 'string', defaultValue: "'Potvrdit'", description: 'Text potvrzovacího tlačítka.' },
  { name: 'cancelLabel', type: 'string', defaultValue: "'Zrušit'", description: 'Text zrušovacího tlačítka.' },
  { name: 'variant', type: "'default' | 'danger'", defaultValue: "'default'", description: 'Varianta dialogu. danger zvýrazní potvrzovací tlačítko červeně.' },
  { name: 'dismissable', type: 'boolean', defaultValue: 'true', description: 'Zavření overlay klikem nebo Escape se chová jako zrušení.' },
];

const propDefs: PropDef[] = [
  { name: 'open', type: 'boolean', required: true, description: 'Řídí zobrazení dialogu.' },
  { name: 'onConfirm', type: '() => void', required: true, description: 'Voláno při potvrzení akce.' },
  { name: 'onCancel', type: '() => void', required: true, description: 'Voláno při zrušení (zavření) dialogu.' },
  { name: 'title', type: 'string', required: true, description: 'Titulek dialogu.' },
  { name: 'description', type: 'ReactNode', description: 'Volitelný popis akce. Text nebo ReactNode (seznam položek, zvýraznění).' },
  { name: 'content', type: 'ReactNode | (ctx: ConfirmContentContext) => ReactNode', description: 'Vlastní obsah pod popisem (např. type-to-confirm). Funkce dostane { confirm, cancel, setConfirmDisabled }.' },
  { name: 'confirmDisabled', type: 'boolean', defaultValue: 'false', description: 'Zakáže potvrzovací tlačítko.' },
  { name: 'confirmLabel', type: 'string', defaultValue: "'Potvrdit'", description: 'Text potvrzovacího tlačítka.' },
  { name: 'cancelLabel', type: 'string', defaultValue: "'Zrušit'", description: 'Text zrušovacího tlačítka.' },
  { name: 'variant', type: "'default' | 'danger'", defaultValue: "'default'", description: 'Varianta dialogu - danger zvýrazní tlačítko červeně.' },
  { name: 'loading', type: 'boolean', defaultValue: 'false', description: 'Stav načítání potvrzovacího tlačítka.' },
  { name: 'zIndex', type: 'number', description: 'Přepíše z-index. Výchozí se počítá nad nadřazený overlay (Drawer, Modal).' },
  { name: 'closeOnOverlay', type: 'boolean', defaultValue: 'true', description: 'Zavřít kliknutím na overlay.' },
  { name: 'closeOnEscape', type: 'boolean', defaultValue: 'true', description: 'Zavřít klávesou Escape.' },
  { name: 'dismissable', type: 'boolean', defaultValue: 'true', description: 'Umožní zavření jinak než tlačítky.' },
  { name: 'style', type: 'CSSProperties', description: 'Další inline styly.' },
  { name: 'className', type: 'string', description: 'Dodatečná CSS třída.' },
];

const ConfirmDialogDemo: React.FC<{ variant: string; loading: boolean; dismissable: boolean }> = ({ variant, loading, dismissable }) => {
  const [open, setOpen] = useState(false);

  const isDanger = variant === 'danger';

  return (
    <>
      <Button onClick={() => setOpen(true)}>
        {isDanger ? 'Smazat položku' : 'Potvrdit akci'}
      </Button>
      <ConfirmDialog
        open={open}
        onConfirm={() => setOpen(false)}
        onCancel={() => setOpen(false)}
        title={isDanger ? 'Smazat položku?' : 'Potvrdit změny?'}
        description={isDanger ? 'Tato akce je nevratná. Položka bude trvale odstraněna.' : 'Opravdu chcete uložit provedené změny?'}
        variant={variant as any}
        loading={loading}
        dismissable={dismissable}
        confirmLabel={isDanger ? 'Smazat' : 'Potvrdit'}
      />
    </>
  );
};

const ListDescriptionDemo: React.FC = () => {
  const [open, setOpen] = useState(false);
  const domains = ['app.smworks.cz', 'api.smworks.cz', 'docs.smworks.cz'];
  return (
    <>
      <Button variant="danger-outline" onClick={() => setOpen(true)}>Stáhnout 3 domény</Button>
      <ConfirmDialog
        open={open}
        onConfirm={() => setOpen(false)}
        onCancel={() => setOpen(false)}
        title="Stáhnout domény z internetu?"
        variant="danger"
        confirmLabel="Stáhnout"
        description={
          <>
            <p style={{ margin: '0 0 8px' }}>Následující domény přestanou být dostupné:</p>
            <ul style={{ margin: 0, paddingLeft: 18, fontFamily: "'SF Mono', monospace", fontSize: 13 }}>
              {domains.map((d) => <li key={d}>{d}</li>)}
            </ul>
          </>
        }
      />
    </>
  );
};

const TypeToConfirmDemo: React.FC = () => {
  const [open, setOpen] = useState(false);
  const slug = 'projekt-klinovka';
  return (
    <>
      <Button variant="danger-outline" onClick={() => setOpen(true)}>Smazat projekt (type-to-confirm)</Button>
      <ConfirmDialog
        open={open}
        onConfirm={() => setOpen(false)}
        onCancel={() => setOpen(false)}
        title="Smazat projekt?"
        variant="danger"
        confirmLabel="Smazat projekt"
        confirmDisabled
        description={<>Pro potvrzení napište <strong>{slug}</strong>.</>}
        content={({ setConfirmDisabled }) => (
          <Input fullWidth placeholder={slug} onChange={(e) => setConfirmDisabled(e.target.value !== slug)} />
        )}
      />
    </>
  );
};

const ImperativeDemo: React.FC = () => {
  const confirm = useConfirm();
  const [result, setResult] = useState<string | null>(null);

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <Button
        variant="danger-outline"
        onClick={async () => {
          const ok = await confirm({
            title: 'Smazat položku?',
            description: 'Tato akce je nevratná. Položka bude trvale odstraněna.',
            variant: 'danger',
            confirmLabel: 'Smazat',
          });
          setResult(ok ? 'Potvrzeno' : 'Zrušeno');
        }}
      >
        Smazat položku
      </Button>
      {result && <span style={{ fontFamily: "'Zalando Sans', sans-serif", fontSize: 14 }}>Výsledek: {result}</span>}
    </div>
  );
};

export const ConfirmDialogPage: React.FC = () => (
  <PageLayout>
    <H1>ConfirmDialog</H1>
    <Paragraph large>
      Předpřipravený modální dialog pro potvrzení akce. Interně používá komponentu Modal a podporuje standardní i danger variantu s volitelným stavem načítání.
      Otevřený z Draweru nebo Modalu se vždy vykreslí nad ním.
    </Paragraph>

    <Playground controls={controls} render={(props) => <ConfirmDialogDemo variant={props.variant} loading={props.loading} dismissable={props.dismissable as boolean} />} />

    <H2>Popis jako ReactNode</H2>
    <VariantShowcase label="description se seznamem položek hromadné akce">
      <ListDescriptionDemo />
    </VariantShowcase>

    <H2>Vlastní obsah (type-to-confirm)</H2>
    <VariantShowcase label="content dostane { confirm, cancel, setConfirmDisabled }">
      <TypeToConfirmDemo />
    </VariantShowcase>
    <CodeBlock>{`<ConfirmDialog
  title="Smazat projekt?"
  variant="danger"
  confirmDisabled
  content={({ setConfirmDisabled }) => (
    <Input placeholder={slug} onChange={(e) => setConfirmDisabled(e.target.value !== slug)} />
  )}
  ...
/>`}</CodeBlock>

    <H2>Imperativní API - useConfirm()</H2>
    <Paragraph>
      Pro jednorázová potvrzení obalte aplikaci jednou do <code>ConfirmProvider</code> a volejte
      <code> const ok = await confirm(...)</code>. Vrací <code>Promise&lt;boolean&gt;</code> (true = potvrzeno).
      ConfirmOptions přijímá i <code>description</code> jako ReactNode, <code>content</code>, <code>confirmDisabled</code> a <code>dismissable</code>.
    </Paragraph>
    <VariantShowcase label="confirm() vrací Promise<boolean>">
      <ConfirmProvider>
        <ImperativeDemo />
      </ConfirmProvider>
    </VariantShowcase>

    <H2>Props</H2>
    <PropsTable props={propDefs} />
    <H2>ConfirmOptions</H2>
    <Paragraph>Parametr funkce <code>confirm(options)</code> z <code>useConfirm()</code>.</Paragraph>
    <PropsTable props={optionsDefs} />
  </PageLayout>
);
