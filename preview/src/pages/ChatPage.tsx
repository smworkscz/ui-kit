import React, { useEffect, useRef, useState } from 'react';
import { Chat } from '../../../src';
import type { ChatMessage } from '../../../src';
import { Button } from '../../../src';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable, VariantShowcase, CodeBlock } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

const reply = `Jasně, tady je krátké shrnutí.

## Co jsem našel

- **Tržby** vzrostly o 12 %
- Počet objednávek: *1 240*
  - z toho nových zákazníků 310

| Měsíc | Tržby |
|-------|------:|
| Říjen | 1,2 M |
| Listopad | 1,4 M |

\`\`\`sql
SELECT month, SUM(total) FROM orders GROUP BY month;
\`\`\`

Více v [přehledu](https://smworks.cz).`;

const seed: ChatMessage[] = [
  { id: '1', role: 'system', content: 'Konverzace zahájena' },
  { id: '2', role: 'user', content: 'Jak si vedou tržby?', createdAt: new Date(), author: 'Jan' },
  { id: '3', role: 'assistant', content: 'Tržby jsou **stabilní**. Chcete rozpis po měsících?', createdAt: new Date(), author: 'Asistent' },
];

const controls: PlaygroundControl[] = [
  { type: 'boolean', prop: 'disabled', label: 'Zakázáno', defaultValue: false },
  { type: 'boolean', prop: 'loading', label: 'Indikátor psaní', defaultValue: false },
  { type: 'boolean', prop: 'empty', label: 'Prázdné vlákno', defaultValue: false },
  { type: 'boolean', prop: 'autoScroll', label: 'Auto-scroll', defaultValue: true },
  { type: 'text', prop: 'placeholder', label: 'Placeholder', defaultValue: 'Napište zprávu...' },
];

const propDefs: PropDef[] = [
  { name: 'messages', type: 'ChatMessage[]', required: true, description: 'Zprávy vlákna od nejstarší. Zpráva: { id, role: "user" | "assistant" | "system", content, createdAt?, author?, avatar?, status?: "streaming" | "done" | "error" }.' },
  { name: 'onSend', type: '(text: string) => void', description: 'Zavolá se po odeslání (Enter nebo tlačítko). Composer se vyprázdní.' },
  { name: 'loading', type: 'boolean', defaultValue: 'false', description: 'Ukáže indikátor psaní na konci vlákna (čekání na první token odpovědi).' },
  { name: 'placeholder', type: 'string', defaultValue: "'Napište zprávu...'", description: 'Placeholder a aria-label pole composeru.' },
  { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Zakáže composer a odesílání.' },
  { name: 'renderContent', type: '(message, defaultNode) => ReactNode', description: 'Vlastní vykreslení obsahu zprávy. Druhý argument je výchozí vykreslení (Markdown / text).' },
  { name: 'emptyState', type: 'ReactNode', defaultValue: "'Zatím žádné zprávy. Napište první zprávu.'", description: 'Obsah zobrazený u prázdného vlákna.' },
  { name: 'autoScroll', type: 'boolean', defaultValue: 'true', description: 'Drží vlákno u konce při nových zprávách a streamování, dokud uživatel neroluje nahoru.' },
  { name: 'sendLabel', type: 'string', defaultValue: "'Odeslat zprávu'", description: 'aria-label odesílacího tlačítka.' },
  { name: 'maxComposerHeight', type: 'number', defaultValue: '160', description: 'Maximální výška pole composeru v px (pole se automaticky zvětšuje s textem).' },
  { name: 'height', type: 'CSSProperties["height"]', defaultValue: "'100%'", description: 'Výška komponenty. Vlákno se uvnitř posouvá.' },
  { name: '...rest', type: 'HTMLAttributes<div>', description: 'className, style, data-*, aria-* prochází na kořenový prvek.' },
];

const msgDefs: PropDef[] = [
  { name: 'id', type: 'string', required: true, description: 'Jedinečné ID zprávy.' },
  { name: 'role', type: "'user' | 'assistant' | 'system'", required: true, description: 'Autor zprávy. Asistent se vykresluje přes Markdown, uživatel jako prostý text.' },
  { name: 'content', type: 'string', required: true, description: 'Text zprávy.' },
  { name: 'createdAt', type: 'Date | string | number', description: 'Čas vytvoření, zobrazí se jako HH:MM.' },
  { name: 'author', type: 'string', description: 'Jméno autora nad bublinou.' },
  { name: 'avatar', type: 'string | ReactNode', description: 'URL obrázku nebo vlastní prvek. Bez hodnoty se avatar nevykreslí.' },
  { name: 'status', type: "'streaming' | 'done' | 'error'", defaultValue: "'done'", description: 'streaming ukáže kurzor (u prázdné zprávy tečky), error chybové označení.' },
];

const useChatDemo = () => {
  const [messages, setMessages] = useState<ChatMessage[]>(seed);
  const [loading, setLoading] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearInterval(timer.current);
    if (timeout.current) clearTimeout(timeout.current);
  }, []);

  const send = (text: string) => {
    const id = String(Date.now());
    setMessages((m) => [...m, { id: `u${id}`, role: 'user', content: text, createdAt: new Date(), author: 'Jan' }]);
    setLoading(true);
    timeout.current = setTimeout(() => {
      setLoading(false);
      setMessages((m) => [...m, { id: `a${id}`, role: 'assistant', content: '', status: 'streaming', author: 'Asistent' }]);
      let pos = 0;
      timer.current = setInterval(() => {
        pos = Math.min(reply.length, pos + 6);
        const done = pos >= reply.length;
        setMessages((m) =>
          m.map((x) => (x.id === `a${id}` ? { ...x, content: reply.slice(0, pos), status: done ? 'done' : 'streaming', createdAt: done ? new Date() : undefined } : x)),
        );
        if (done && timer.current) clearInterval(timer.current);
      }, 40);
    }, 800);
  };
  return { messages, loading, send, reset: () => setMessages(seed) };
};

const StreamingDemo: React.FC = () => {
  const { messages, loading, send, reset } = useChatDemo();
  return (
    <div style={{ width: 520, maxWidth: '100%' }}>
      <Chat height={420} messages={messages} loading={loading} onSend={send} />
      <div style={{ marginTop: 8 }}>
        <Button size="sm" variant="secondary" onClick={reset}>Resetovat</Button>
      </div>
    </div>
  );
};

export const ChatPage: React.FC = () => {
  const [local, setLocal] = useState<ChatMessage[]>(seed);
  return (
    <PageLayout>
      <H1>Chat</H1>
      <Paragraph large>
        Vlákno zpráv s composerem a podporou streamované odpovědi. Zprávy asistenta se
        vykreslují jako Markdown, zprávy uživatele jako prostý text. Enter odešle,
        Shift+Enter vloží nový řádek.
      </Paragraph>

      <Playground
        controls={controls}
        render={(props) => (
          <div style={{ width: 480, maxWidth: '100%' }}>
            <Chat
              height={380}
              messages={props.empty ? [] : local}
              loading={props.loading}
              disabled={props.disabled}
              autoScroll={props.autoScroll}
              placeholder={props.placeholder}
              onSend={(text) => setLocal((m) => [...m, { id: String(Date.now()), role: 'user', content: text, createdAt: new Date() }])}
            />
          </div>
        )}
      />

      <H2>Streamovaná odpověď</H2>
      <VariantShowcase label="Simulace: odpověď se po částech přidává přes setInterval (tečky, pak kurzor)">
        <StreamingDemo />
      </VariantShowcase>

      <H2>Stavy zpráv</H2>
      <VariantShowcase label="Chyba, role system a avatar">
        <div style={{ width: 480, maxWidth: '100%' }}>
          <Chat
            height={300}
            messages={[
              { id: 's', role: 'system', content: 'Dnes 9:41' },
              { id: 'u', role: 'user', content: 'Spusť report', author: 'Jan', avatar: 'https://i.pravatar.cc/64?img=12' },
              { id: 'a', role: 'assistant', content: 'Začínám generovat...', status: 'error', author: 'Asistent' },
            ]}
          />
        </div>
      </VariantShowcase>

      <H2>Použití</H2>
      <CodeBlock language="tsx">{`<Chat height={480} messages={messages} loading={waiting} onSend={ask} />`}</CodeBlock>

      <H2>Props</H2>
      <PropsTable props={propDefs} />
      <H2>ChatMessage</H2>
      <PropsTable props={msgDefs} />
    </PageLayout>
  );
};
