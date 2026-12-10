import React, { useCallback, useEffect, useRef, useState } from 'react';
import { PaperPlaneRight } from '@phosphor-icons/react';
import { useTheme } from '../../hooks/useTheme';
import { Avatar } from '../Avatar/Avatar';
import { Button } from '../Button/Button';
import { Markdown } from '../Markdown/Markdown';
import { colors, controlFontSize, controlHeight, focusRing, fonts } from '../../tokens';
import { useIsomorphicLayoutEffect } from '../../utils/isomorphicLayoutEffect';
import { PLACEHOLDER_CLASS, ensurePlaceholderStyle, placeholderVar } from '../../utils/placeholderStyle';

// ─── Design tokens ───────────────────────────────────────────────────────────

const tokens = {
  dark: {
    background: 'rgba(3,3,3,0.75)',
    border: 'rgba(255,255,255,0.12)',
    divider: 'rgba(255,255,255,0.08)',
    text: '#ffffff',
    muted: '#ACACAC',
    assistantBg: 'rgba(255,255,255,0.06)',
    inputBg: 'rgba(3,3,3,0.75)',
    inputBorder: 'rgba(255,255,255,0.3)',
    placeholder: '#ACACAC',
  },
  light: {
    background: 'rgba(255,255,255,0.85)',
    border: 'rgba(0,0,0,0.1)',
    divider: 'rgba(0,0,0,0.06)',
    text: '#1a1a1a',
    muted: '#888888',
    assistantBg: 'rgba(0,0,0,0.04)',
    inputBg: 'rgba(255,255,255,0.85)',
    inputBorder: 'rgba(0,0,0,0.2)',
    placeholder: '#888888',
  },
} as const;

const KEYFRAMES = `
@keyframes sm-ui-chat-dot { 0%, 80%, 100% { opacity: 0.25; transform: translateY(0); } 40% { opacity: 1; transform: translateY(-3px); } }
@keyframes sm-ui-chat-caret { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
.sm-ui-chat-streaming .sm-ui-md > :last-child::after { content: ''; display: inline-block; width: 2px; height: 1em; margin-left: 2px; vertical-align: text-bottom; background: currentColor; animation: sm-ui-chat-caret 1s step-end infinite; }
@media (prefers-reduced-motion: reduce) { .sm-ui-chat-dot, .sm-ui-chat-streaming .sm-ui-md > :last-child::after { animation: none !important; } }
`;

// ─── Types ───────────────────────────────────────────────────────────────────

export type ChatRole = 'user' | 'assistant' | 'system';
export type ChatMessageStatus = 'streaming' | 'done' | 'error';

export interface ChatMessage {
  /** Jedinečné ID zprávy (klíč v seznamu). */
  id: string;
  /** Autor zprávy. */
  role: ChatRole;
  /** Text zprávy. U asistenta se vykreslí jako Markdown, u uživatele jako prostý text. */
  content: string;
  /** Čas vytvoření (zobrazí se jako HH:MM). */
  createdAt?: Date | string | number;
  /** Jméno autora nad bublinou. */
  author?: string;
  /** URL obrázku avataru, nebo vlastní prvek. Bez hodnoty se avatar nevykreslí. */
  avatar?: string | React.ReactNode;
  /** Stav zprávy. `'streaming'` ukáže kurzor (nebo tečky u prázdné zprávy), `'error'` chybové označení. @default 'done' */
  status?: ChatMessageStatus;
}

export interface ChatProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onSubmit' | 'children'> {
  /** Zprávy vlákna v pořadí od nejstarší. */
  messages: ChatMessage[];
  /** Zavolá se po odeslání textu z composeru (Enter nebo tlačítko). Composer se po odeslání vyprázdní. */
  onSend?: (text: string) => void;
  /** Ukáže indikátor psaní na konci vlákna (čekání na odpověď před prvním tokenem). @default false */
  loading?: boolean;
  /** Placeholder composeru. @default 'Napište zprávu...' */
  placeholder?: string;
  /** Zakáže composer a odesílání. @default false */
  disabled?: boolean;
  /** Vlastní vykreslení obsahu zprávy. Druhý argument je výchozí vykreslení. */
  renderContent?: (message: ChatMessage, defaultNode: React.ReactNode) => React.ReactNode;
  /** Obsah zobrazený, když vlákno nemá žádné zprávy. @default 'Zatím žádné zprávy. Napište první zprávu.' */
  emptyState?: React.ReactNode;
  /** Při nových zprávách a streamování drží vlákno u konce, dokud uživatel neroluje nahoru. @default true */
  autoScroll?: boolean;
  /** Popisek (aria-label) odesílacího tlačítka. @default 'Odeslat zprávu' */
  sendLabel?: string;
  /** Maximální výška pole composeru v px, poté se zobrazí posuvník. @default 160 */
  maxComposerHeight?: number;
  /** Výška komponenty. @default '100%' */
  height?: React.CSSProperties['height'];
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

const formatTime = (v: ChatMessage['createdAt']): string | null => {
  if (v === undefined || v === null) return null;
  const d = v instanceof Date ? v : new Date(v);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleTimeString('cs-CZ', { hour: '2-digit', minute: '2-digit' });
};

const TypingDots: React.FC<{ color: string }> = ({ color }) => (
  <span role="status" aria-label="Asistent píše" style={{ display: 'inline-flex', gap: 4, alignItems: 'center', height: 22 }}>
    {[0, 1, 2].map((i) => (
      <span
        key={i}
        className="sm-ui-chat-dot"
        style={{
          width: 6,
          height: 6,
          borderRadius: '50%',
          background: color,
          animation: `sm-ui-chat-dot 1.2s ease-in-out ${i * 0.15}s infinite`,
        }}
      />
    ))}
  </span>
);

// ─── Chat ────────────────────────────────────────────────────────────────────

/**
 * Vlákno chatu s composerem a podporou streamované odpovědi.
 * Zprávy asistenta se vykreslují přes `Markdown`, zprávy uživatele jako prostý text.
 * Enter odešle, Shift+Enter vloží nový řádek.
 *
 * @example
 * ```tsx
 * <Chat
 *   height={480}
 *   messages={messages}
 *   onSend={(text) => ask(text)}
 * />
 * ```
 */
export const Chat: React.FC<ChatProps> = ({
  messages,
  onSend,
  loading = false,
  placeholder = 'Napište zprávu...',
  disabled = false,
  renderContent,
  emptyState = 'Zatím žádné zprávy. Napište první zprávu.',
  autoScroll = true,
  sendLabel = 'Odeslat zprávu',
  maxComposerHeight = 160,
  height = '100%',
  className,
  style,
  ...rest
}) => {
  const theme = useTheme();
  const t = tokens[theme];
  const [text, setText] = useState('');
  const [focused, setFocused] = useState(false);
  const threadRef = useRef<HTMLDivElement>(null);
  const areaRef = useRef<HTMLTextAreaElement>(null);
  const stickRef = useRef(true);

  useEffect(() => {
    ensurePlaceholderStyle();
  }, []);

  const last = messages[messages.length - 1];
  const showTyping = loading && !(last && last.role === 'assistant' && last.status === 'streaming');

  useEffect(() => {
    const el = threadRef.current;
    if (autoScroll && el && stickRef.current) el.scrollTop = el.scrollHeight;
  }, [messages, loading, autoScroll]);

  useIsomorphicLayoutEffect(() => {
    const el = areaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight + 2, maxComposerHeight)}px`;
  }, [text, maxComposerHeight]);

  const onScroll = useCallback(() => {
    const el = threadRef.current;
    if (el) stickRef.current = el.scrollHeight - el.scrollTop - el.clientHeight < 40;
  }, []);

  const canSend = !disabled && text.trim().length > 0;
  const send = () => {
    if (!canSend) return;
    const value = text.trim();
    setText('');
    stickRef.current = true;
    onSend?.(value);
  };

  const renderAvatar = (m: ChatMessage) => {
    if (m.avatar === undefined || m.avatar === null) return null;
    if (typeof m.avatar === 'string') {
      const initials = (m.author || (m.role === 'user' ? 'U' : 'A')).trim().slice(0, 2);
      return <Avatar initials={initials} src={m.avatar} size="sm" />;
    }
    return <div style={{ flexShrink: 0 }}>{m.avatar}</div>;
  };

  const renderMessage = (m: ChatMessage) => {
    if (m.role === 'system') {
      return (
        <div key={m.id} style={{ textAlign: 'center', fontSize: 12, lineHeight: 1.4, color: t.muted }}>
          {renderContent ? renderContent(m, m.content) : m.content}
        </div>
      );
    }
    const isUser = m.role === 'user';
    const streaming = m.status === 'streaming';
    const error = m.status === 'error';
    const time = formatTime(m.createdAt);
    const meta = [m.author, time].filter(Boolean).join(' · ');

    const defaultNode = isUser ? (
      <div style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{m.content}</div>
    ) : streaming && !m.content ? (
      <TypingDots color={t.muted} />
    ) : (
      <Markdown content={m.content} />
    );

    return (
      <div
        key={m.id}
        style={{
          display: 'flex',
          flexDirection: isUser ? 'row-reverse' : 'row',
          alignItems: 'flex-start',
          gap: 8,
        }}
      >
        {renderAvatar(m)}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: isUser ? 'flex-end' : 'flex-start',
            gap: 4,
            maxWidth: '85%',
            minWidth: 0,
          }}
        >
          {meta && <div style={{ fontSize: 11, lineHeight: 1.2, color: t.muted }}>{meta}</div>}
          <div
            className={streaming ? 'sm-ui-chat-streaming' : undefined}
            style={{
              boxSizing: 'border-box',
              padding: '8px 12px',
              borderRadius: 12,
              borderTopRightRadius: isUser ? 4 : 12,
              borderTopLeftRadius: isUser ? 12 : 4,
              background: isUser ? colors.primary : t.assistantBg,
              color: isUser ? '#ffffff' : t.text,
              border: `1px solid ${error ? colors.error : 'transparent'}`,
              fontFamily: fonts.body,
              fontSize: 14,
              lineHeight: 1.6,
              minWidth: 0,
              maxWidth: '100%',
            }}
          >
            {renderContent ? renderContent(m, defaultNode) : defaultNode}
          </div>
          {error && <div style={{ fontSize: 12, color: colors.error }}>Odpověď se nepodařilo dokončit.</div>}
        </div>
      </div>
    );
  };

  return (
    <div
      {...rest}
      className={className}
      style={{
        display: 'flex',
        flexDirection: 'column',
        boxSizing: 'border-box',
        height,
        minHeight: 0,
        background: t.background,
        border: `1px solid ${t.border}`,
        borderRadius: 12,
        overflow: 'hidden',
        fontFamily: fonts.body,
        ...style,
      }}
    >
      <style>{KEYFRAMES}</style>
      <div
        ref={threadRef}
        onScroll={onScroll}
        role="log"
        aria-live="polite"
        aria-busy={loading || last?.status === 'streaming'}
        style={{
          flex: 1,
          minHeight: 0,
          overflowY: 'auto',
          padding: 16,
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        {messages.length === 0 && !showTyping ? (
          <div
            style={{
              margin: 'auto',
              textAlign: 'center',
              fontSize: 14,
              color: t.muted,
              padding: 16,
            }}
          >
            {emptyState}
          </div>
        ) : (
          messages.map(renderMessage)
        )}
        {showTyping && (
          <div style={{ display: 'flex' }}>
            <div style={{ padding: '8px 12px', borderRadius: 12, borderTopLeftRadius: 4, background: t.assistantBg }}>
              <TypingDots color={t.muted} />
            </div>
          </div>
        )}
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          gap: 8,
          padding: 12,
          borderTop: `1px solid ${t.divider}`,
        }}
      >
        <textarea
          ref={areaRef}
          className={PLACEHOLDER_CLASS}
          rows={1}
          value={text}
          disabled={disabled}
          placeholder={placeholder}
          aria-label={placeholder}
          onChange={(e) => setText(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              send();
            }
          }}
          style={{
            ...placeholderVar(t.placeholder),
            flex: 1,
            minWidth: 0,
            boxSizing: 'border-box',
            height: controlHeight.md,
            minHeight: controlHeight.md,
            resize: 'none',
            padding: '7px 12px',
            fontFamily: fonts.body,
            fontSize: controlFontSize.md,
            lineHeight: '20px',
            color: t.text,
            background: t.inputBg,
            border: `1px solid ${focused ? colors.primary : t.inputBorder}`,
            borderRadius: 8,
            outline: 'none',
            boxShadow: focused ? focusRing : 'none',
            opacity: disabled ? 0.5 : 1,
            transition: 'border-color 0.12s ease, box-shadow 0.12s ease',
          }}
        />
        <Button
          variant="primary"
          icon={<PaperPlaneRight size={16} weight="bold" />}
          aria-label={sendLabel}
          disabled={!canSend}
          onClick={send}
        />
      </div>
    </div>
  );
};

Chat.displayName = 'Chat';
