import React from 'react';
import { useTheme } from '../../hooks/useTheme';
import { colors, fonts } from '../../tokens';

// ─── Design tokens ───────────────────────────────────────────────────────────

const tokens = {
  dark: {
    text: '#eaeaea',
    heading: '#ffffff',
    muted: '#ACACAC',
    border: 'rgba(255,255,255,0.12)',
    divider: 'rgba(255,255,255,0.1)',
    codeBg: 'rgba(255,255,255,0.08)',
    blockBg: 'rgba(3,3,3,0.6)',
    quoteBar: 'rgba(255,255,255,0.25)',
    tableHead: 'rgba(255,255,255,0.05)',
    link: '#FF6D2A',
  },
  light: {
    text: '#333333',
    heading: '#1a1a1a',
    muted: '#666666',
    border: 'rgba(0,0,0,0.1)',
    divider: 'rgba(0,0,0,0.08)',
    codeBg: 'rgba(0,0,0,0.06)',
    blockBg: 'rgba(0,0,0,0.04)',
    quoteBar: 'rgba(0,0,0,0.2)',
    tableHead: 'rgba(0,0,0,0.04)',
    link: colors.primary,
  },
} as const;

type Tk = (typeof tokens)[keyof typeof tokens];

const MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace";

// ─── Types ───────────────────────────────────────────────────────────────────

export interface MarkdownProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
  /**
   * Markdown text. Neúplný vstup (nezavřený ``` blok, `**`, odkaz) se vykreslí
   * rozumně a nic nevyhodí, takže je vhodný i pro streamované odpovědi.
   */
  content: string;
}

// ─── Inline parser ───────────────────────────────────────────────────────────

const isSpace = (c: string | undefined) => c === undefined || /\s/.test(c);
const isWord = (c: string | undefined) => c !== undefined && /[A-Za-z0-9]/.test(c);

const safeHref = (raw: string): { href: string; external: boolean } | null => {
  const href = raw.trim();
  if (!href) return null;
  if (/^https?:\/\//i.test(href)) return { href, external: true };
  if (/^mailto:/i.test(href)) return { href, external: false };
  if (href.startsWith('//')) return null;
  if (/^[a-z][a-z0-9+.-]*:/i.test(href)) return null;
  return { href, external: false };
};

const parseInline = (src: string, t: Tk, key: string): React.ReactNode[] => {
  const out: React.ReactNode[] = [];
  let buf = '';
  let n = 0;
  const flush = () => {
    if (buf) out.push(buf);
    buf = '';
  };
  const push = (node: React.ReactNode) => {
    flush();
    out.push(node);
  };
  let i = 0;
  while (i < src.length) {
    const c = src[i];

    if (c === '\\' && i + 1 < src.length && /[\\`*_{}[\]()#+\-.!|>~]/.test(src[i + 1])) {
      buf += src[i + 1];
      i += 2;
      continue;
    }

    if (c === '\n') {
      push(<br key={`${key}-${n++}`} />);
      i += 1;
      continue;
    }

    if (c === '`') {
      const j = src.indexOf('`', i + 1);
      if (j > i + 1) {
        push(
          <code
            key={`${key}-${n++}`}
            style={{
              fontFamily: MONO,
              fontSize: '0.9em',
              background: t.codeBg,
              borderRadius: 4,
              padding: '1px 5px',
            }}
          >
            {src.slice(i + 1, j)}
          </code>,
        );
        i = j + 1;
        continue;
      }
    }

    if ((c === '*' || c === '_') && src[i + 1] === c && !isSpace(src[i + 2]) && !(c === '_' && isWord(src[i - 1]))) {
      const marker = c + c;
      const j = src.indexOf(marker, i + 2);
      const end = j === -1 ? src.length : j;
      if (j === -1 || j > i + 2) {
        push(
          <strong key={`${key}-${n++}`} style={{ fontWeight: 600, color: t.heading }}>
            {parseInline(src.slice(i + 2, end), t, `${key}-${n}`)}
          </strong>,
        );
        i = j === -1 ? src.length : j + 2;
        continue;
      }
    }

    if ((c === '*' || c === '_') && src[i + 1] !== c && !isSpace(src[i + 1]) && !(c === '_' && isWord(src[i - 1]))) {
      let j = i + 1;
      let found = -1;
      while (j < src.length) {
        j = src.indexOf(c, j);
        if (j === -1) break;
        if (!isSpace(src[j - 1]) && src[j + 1] !== c && src[j - 1] !== c && !(c === '_' && isWord(src[j + 1]))) {
          found = j;
          break;
        }
        j += 1;
      }
      if (found > i + 1) {
        push(
          <em key={`${key}-${n++}`}>{parseInline(src.slice(i + 1, found), t, `${key}-${n}`)}</em>,
        );
        i = found + 1;
        continue;
      }
    }

    if (c === '[') {
      const close = src.indexOf('](', i + 1);
      const paren = close === -1 ? -1 : src.indexOf(')', close + 2);
      if (close !== -1 && paren !== -1 && !src.slice(i + 1, close).includes('\n')) {
        const label = src.slice(i + 1, close);
        const target = safeHref(src.slice(close + 2, paren).split(/\s+/)[0] || '');
        const children = parseInline(label, t, `${key}-${n}`);
        if (target) {
          push(
            <a
              key={`${key}-${n++}`}
              href={target.href}
              {...(target.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              style={{ color: t.link, textDecoration: 'underline', textUnderlineOffset: 2 }}
            >
              {children}
            </a>,
          );
        } else {
          push(<React.Fragment key={`${key}-${n++}`}>{children}</React.Fragment>);
        }
        i = paren + 1;
        continue;
      }
    }

    buf += c;
    i += 1;
  }
  flush();
  return out;
};

// ─── Block parser ────────────────────────────────────────────────────────────

const FENCE = /^\s*(```|~~~)\s*([\w+#.-]*)/;
const HEADING = /^\s{0,3}(#{1,6})\s+(.*?)\s*#*\s*$/;
const HR = /^\s{0,3}([-*_])(\s*\1){2,}\s*$/;
const ITEM = /^(\s*)([-*+]|\d{1,9}[.)])\s+(.*)$/;
const TABLE_SEP = /^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$/;
const QUOTE = /^\s{0,3}>\s?/;

const splitRow = (line: string): string[] => {
  let s = line.trim();
  if (s.startsWith('|')) s = s.slice(1);
  if (s.endsWith('|') && !s.endsWith('\\|')) s = s.slice(0, -1);
  return s.split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, '|'));
};

const startsBlock = (line: string, next: string | undefined): boolean =>
  FENCE.test(line) ||
  HEADING.test(line) ||
  HR.test(line) ||
  QUOTE.test(line) ||
  ITEM.test(line) ||
  (line.includes('|') && next !== undefined && TABLE_SEP.test(next) && next.includes('-'));

interface ListItem {
  indent: number;
  ordered: boolean;
  start: number;
  text: string;
}

const headingSize = [0, 22, 19, 16, 15, 14, 14];

const renderList = (
  items: ListItem[],
  from: number,
  t: Tk,
  key: string,
): { node: React.ReactNode; next: number } => {
  const level = items[from].indent;
  const ordered = items[from].ordered;
  const lis: React.ReactNode[] = [];
  let idx = from;
  while (idx < items.length && items[idx].indent >= level && items[idx].indent < level + 2 && items[idx].ordered === ordered) {
    const it = items[idx];
    idx += 1;
    const subs: React.ReactNode[] = [];
    while (idx < items.length && items[idx].indent >= level + 2) {
      const sub = renderList(items, idx, t, `${key}-${idx}`);
      subs.push(sub.node);
      idx = sub.next;
    }
    lis.push(
      <li key={`${key}-${idx}`} style={{ margin: '2px 0' }}>
        {parseInline(it.text, t, `${key}-${idx}`)}
        {subs}
      </li>,
    );
  }
  const Tag = ordered ? 'ol' : 'ul';
  return {
    node: (
      <Tag
        key={`${key}-list-${from}`}
        {...(ordered && items[from].start !== 1 ? { start: items[from].start } : {})}
        style={{ margin: 0, paddingLeft: 22 }}
      >
        {lis}
      </Tag>
    ),
    next: idx,
  };
};

const parseBlocks = (lines: string[], t: Tk, key: string): React.ReactNode[] => {
  const out: React.ReactNode[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const k = `${key}-${i}`;

    if (!line.trim()) {
      i += 1;
      continue;
    }

    const fence = line.match(FENCE);
    if (fence) {
      const marker = fence[1];
      const lang = fence[2];
      const body: string[] = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith(marker)) {
        body.push(lines[i]);
        i += 1;
      }
      i += 1;
      out.push(
        <div
          key={k}
          style={{ border: `1px solid ${t.border}`, borderRadius: 8, background: t.blockBg, overflow: 'hidden', minWidth: 0 }}
        >
          {lang && (
            <div
              style={{
                fontFamily: fonts.heading,
                fontSize: 10,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                color: t.muted,
                padding: '6px 12px',
                borderBottom: `1px solid ${t.divider}`,
              }}
            >
              {lang}
            </div>
          )}
          <pre style={{ margin: 0, padding: '10px 12px', overflowX: 'auto', fontFamily: MONO, fontSize: 13, lineHeight: 1.5, color: t.text }}>
            <code>{body.join('\n')}</code>
          </pre>
        </div>,
      );
      continue;
    }

    const heading = line.match(HEADING);
    if (heading) {
      const level = heading[1].length;
      const Tag = `h${level}` as 'h1';
      out.push(
        <Tag
          key={k}
          style={{
            margin: '6px 0 0',
            fontFamily: fonts.heading,
            fontWeight: 500,
            fontSize: headingSize[level],
            lineHeight: 1.3,
            color: t.heading,
          }}
        >
          {parseInline(heading[2], t, k)}
        </Tag>,
      );
      i += 1;
      continue;
    }

    if (HR.test(line)) {
      out.push(<hr key={k} style={{ border: 0, borderTop: `1px solid ${t.divider}`, margin: '4px 0', width: '100%' }} />);
      i += 1;
      continue;
    }

    if (QUOTE.test(line)) {
      const inner: string[] = [];
      while (i < lines.length && QUOTE.test(lines[i])) {
        inner.push(lines[i].replace(QUOTE, ''));
        i += 1;
      }
      out.push(
        <blockquote
          key={k}
          style={{
            margin: 0,
            padding: '2px 0 2px 14px',
            borderLeft: `3px solid ${t.quoteBar}`,
            color: t.muted,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          {parseBlocks(inner, t, k)}
        </blockquote>,
      );
      continue;
    }

    if (line.includes('|') && i + 1 < lines.length && TABLE_SEP.test(lines[i + 1]) && lines[i + 1].includes('-')) {
      const head = splitRow(line);
      const aligns = splitRow(lines[i + 1]).map((c) =>
        c.startsWith(':') && c.endsWith(':') ? 'center' : c.endsWith(':') ? 'right' : 'left',
      ) as ('left' | 'center' | 'right')[];
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim() && lines[i].includes('|')) {
        rows.push(splitRow(lines[i]));
        i += 1;
      }
      const cell: React.CSSProperties = { padding: '6px 10px', borderBottom: `1px solid ${t.divider}`, verticalAlign: 'top' };
      out.push(
        <div key={k} style={{ overflowX: 'auto', border: `1px solid ${t.border}`, borderRadius: 8 }}>
          <table style={{ borderCollapse: 'collapse', width: '100%', fontSize: 13, lineHeight: 1.4 }}>
            <thead>
              <tr style={{ background: t.tableHead }}>
                {head.map((h, ci) => (
                  <th key={ci} style={{ ...cell, textAlign: aligns[ci] || 'left', fontWeight: 600, color: t.heading }}>
                    {parseInline(h, t, `${k}-h${ci}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, ri) => (
                <tr key={ri}>
                  {head.map((_, ci) => (
                    <td key={ci} style={{ ...cell, textAlign: aligns[ci] || 'left' }}>
                      {parseInline(r[ci] ?? '', t, `${k}-${ri}-${ci}`)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    if (ITEM.test(line)) {
      const items: ListItem[] = [];
      while (i < lines.length) {
        const cur = lines[i];
        const m = cur.match(ITEM);
        if (m && !HR.test(cur)) {
          items.push({
            indent: m[1].replace(/\t/g, '  ').length,
            ordered: /\d/.test(m[2]),
            start: parseInt(m[2], 10),
            text: m[3],
          });
          i += 1;
        } else if (!cur.trim()) {
          let j = i + 1;
          while (j < lines.length && !lines[j].trim()) j += 1;
          if (j < lines.length && ITEM.test(lines[j]) && !HR.test(lines[j])) i = j;
          else break;
        } else if (/^\s/.test(cur) && items.length) {
          items[items.length - 1].text += '\n' + cur.trim();
          i += 1;
        } else {
          break;
        }
      }
      let idx = 0;
      while (idx < items.length) {
        // Při dedentu pod první položku začne nový seznam.
        const r = renderList(items, idx, t, `${k}-l${idx}`);
        out.push(r.node);
        idx = r.next > idx ? r.next : idx + 1;
      }
      continue;
    }

    const para: string[] = [];
    while (i < lines.length && lines[i].trim() && (para.length === 0 || !startsBlock(lines[i], lines[i + 1]))) {
      para.push(lines[i].replace(/\s+$/, ''));
      i += 1;
    }
    out.push(
      <p key={k} style={{ margin: 0 }}>
        {parseInline(para.join('\n'), t, k)}
      </p>,
    );
  }
  return out;
};

// ─── Markdown ────────────────────────────────────────────────────────────────

/**
 * Malý vestavěný Markdown renderer bez závislostí. Vstup převádí na React prvky
 * (žádné `dangerouslySetInnerHTML`), odkazy povoluje jen `http(s)`, `mailto` a relativní.
 *
 * Podporuje nadpisy, odstavce, tučné, kurzívu, inline kód, bloky kódu s popiskem jazyka,
 * odrážkové a číslované seznamy (s vnořením), odkazy, citace, oddělovač a jednoduché tabulky.
 *
 * @example
 * ```tsx
 * <Markdown content={"# Nadpis\n\nText s **tučným** písmem."} />
 * ```
 */
export const Markdown: React.FC<MarkdownProps> = ({ content, className, style, ...rest }) => {
  const theme = useTheme();
  const t = tokens[theme];
  const lines = React.useMemo(() => String(content ?? '').replace(/\r\n?/g, '\n').split('\n'), [content]);
  const blocks = React.useMemo(() => parseBlocks(lines, t, 'md'), [lines, t]);

  return (
    <div
      {...rest}
      className={['sm-ui-md', className].filter(Boolean).join(' ')}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        minWidth: 0,
        fontFamily: fonts.body,
        fontSize: 14,
        lineHeight: 1.6,
        color: t.text,
        overflowWrap: 'anywhere',
        ...style,
      }}
    >
      {blocks}
    </div>
  );
};

Markdown.displayName = 'Markdown';
