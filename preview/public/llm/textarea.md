---
category: Forms
---

# Textarea

Multi-line text input with character counter, auto-height, and resize options.

**Import:** `import { Textarea } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `label` | `string` | — |  | Label text. |
| `error` | `boolean | string` | — |  | Error state. |
| `helperText` | `string` | — |  | Helper text below. |
| `size` | `'xs' | 'sm' | 'md' | 'lg'` | 'md' |  | Size preset (font 12 / 13 / 14 / 16px, padding follows the control scale). |
| `required` | `boolean` | — |  | Shows a required asterisk on the label. |
| `disabled` | `boolean` | — |  | Disables the field. |
| `loading` | `boolean` | — |  | Read-only with reduced opacity. |
| `fullWidth` | `boolean` | false |  | Stretches to full width. |
| `rows` | `number` | 4 |  | Visible rows. |
| `maxLength` | `number` | — |  | Max characters (shows counter). |
| `resize` | `'none' | 'vertical' | 'both'` | 'vertical' |  | Resize mode. |
| `autoHeight` | `boolean` | false |  | Auto-grow to fit content. |
| `minRows` | `number` | 1 |  | Min rows (with autoHeight). |
| `maxRows` | `number` | — |  | Max rows before scrolling (with autoHeight). |
| `variant` | `'default' | 'inline'` | 'default' |  | inline = no background/border at rest, border on hover/focus (cell editing). Pair with autoHeight. |
| `onCommit` | `(value: string) => void` | — |  | Called on blur and Ctrl/Cmd+Enter only when the value changed since focus. |
| `inputStyle` | `CSSProperties` | — |  | Inline styles for the native <textarea> (style goes to the wrapper). |
| `style / className` | `CSSProperties / string` | — |  | Applied to the wrapper element, not the native textarea. |
| `...rest` | `TextareaHTMLAttributes` | — |  | Other native textarea attributes (aria-*, data-*, name, onChange, ...) pass through to the <textarea>. |

## Usage

```tsx
<Textarea label="Description" placeholder="Write..." maxLength={500} />
<Textarea autoHeight minRows={2} maxRows={10} />
<Textarea variant="inline" autoHeight value={note} onChange={...} onCommit={save} />
```
