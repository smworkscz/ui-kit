import React from 'react';
import { Markdown } from '../../../src';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable, VariantShowcase, CodeBlock } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

const sample = `# Nadpis první úrovně

Odstavec s **tučným**, *kurzívou*, \`inline kódem\` a [odkazem](https://smworks.cz).
Druhý řádek odstavce je zalomen.

## Seznamy

- První položka
- Druhá položka
  - Vnořená položka
  - Další vnořená
- Třetí položka

1. Krok jedna
2. Krok dva

> Citace s důležitou poznámkou.

---

| Název | Počet | Stav |
|-------|------:|:----:|
| Alfa | 12 | OK |
| Beta | 3 | Chyba |

\`\`\`ts
const sum = (a: number, b: number) => a + b;
\`\`\``;

const streamingSamples: Record<string, string> = {
  'Nezavřený blok kódu': 'Ukázka:\n\n```js\nconst x = 1;\nconsole.log(x',
  'Nezavřené tučné': 'Toto je **tučný text, který ještě nebyl dokončen',
  'Neúplný odkaz': 'Více v [dokumentaci](https://smworks',
};

const controls: PlaygroundControl[] = [
  { type: 'boolean', prop: 'full', label: 'Celý ukázkový text', defaultValue: true },
];

const propDefs: PropDef[] = [
  { name: 'content', type: 'string', required: true, description: 'Markdown text k vykreslení. Neúplný vstup (nezavřený ``` blok, **, odkaz) se vykreslí rozumně a nevyhodí chybu, takže je vhodný pro streamované odpovědi.' },
  { name: 'className', type: 'string', description: 'CSS třída kořenového prvku.' },
  { name: 'style', type: 'CSSProperties', description: 'Inline styly kořenového prvku.' },
  { name: '...rest', type: 'HTMLAttributes<div>', description: 'Ostatní atributy (data-*, aria-*, id) prochází na kořenový prvek.' },
];

export const MarkdownPage: React.FC = () => (
  <PageLayout>
    <H1>Markdown</H1>
    <Paragraph large>
      Malý vestavěný renderer Markdownu bez závislostí. Vstup převádí na React prvky
      (bez dangerouslySetInnerHTML), odkazy povoluje jen http(s), mailto a relativní.
      Používá ho Chat pro zprávy asistenta.
    </Paragraph>

    <Playground
      controls={controls}
      render={(props) => (
        <div style={{ width: 460, maxWidth: '100%' }}>
          <Markdown content={props.full ? sample : 'Krátký text s **tučným** písmem.'} />
        </div>
      )}
    />

    <H2>Podporovaná syntaxe</H2>
    <Paragraph>
      Nadpisy (# až ######), odstavce a zalomení řádku, tučné, kurzíva, inline kód, bloky kódu
      s popiskem jazyka, odrážkové a číslované seznamy s vnořením, odkazy, citace,
      oddělovač a jednoduché GFM tabulky (včetně zarovnání sloupců).
    </Paragraph>

    <H2>Neúplný vstup (streamování)</H2>
    {Object.entries(streamingSamples).map(([label, text]) => (
      <VariantShowcase key={label} label={label}>
        <div style={{ width: 420, maxWidth: '100%' }}>
          <Markdown content={text} />
        </div>
      </VariantShowcase>
    ))}

    <H2>Bezpečnost odkazů</H2>
    <VariantShowcase label="javascript: a data: odkazy se vykreslí jen jako text">
      <Markdown content="[Bezpečný](https://smworks.cz) a [nebezpečný](javascript:alert(1))" />
    </VariantShowcase>

    <H2>Použití</H2>
    <CodeBlock language="tsx">{`<Markdown content={answer} />`}</CodeBlock>

    <H2>Props</H2>
    <PropsTable props={propDefs} />
  </PageLayout>
);
