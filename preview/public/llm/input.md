---
category: Forms
---

# Input

Text input with icon support, loading state, validation, clear button, and password toggle.

**Import:** `import { Input } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `label` | `string` | — |  | Label text above the input (uppercase styled). |
| `icon` | `ReactNode` | — |  | Icon inside the field. |
| `iconPosition` | `'left' | 'right'` | 'left' |  | Icon position. |
| `error` | `boolean | string` | false |  | Error state. String displays error message below. |
| `helperText` | `string` | — |  | Helper text below input. |
| `loading` | `boolean` | false |  | Shows spinner, makes read-only. |
| `clearable` | `boolean` | false |  | Shows clear button. |
| `passwordToggle` | `boolean` | — |  | Shows eye icon for password visibility. Auto-enabled for type="password". |
| `size` | `'xs' | 'sm' | 'md' | 'lg'` | 'md' |  | Size preset. Fixed border-box height: xs 28px / sm 32px / md 36px / lg 40px (font 12 / 13 / 14 / 16px). The inline variant keeps a compact content-based height. |
| `variant` | `'default' | 'inline'` | 'default' |  | inline = no background/border at rest, border on hover/focus. For click-to-edit in table cells. |
| `onCommit` | `(value: string) => void` | — |  | Called on blur and Enter only when the value changed since focus (click-to-edit save). |
| `fullWidth` | `boolean` | false |  | Stretches to full width. |
| `disabled` | `boolean` | false |  | Disables input. |
| `inputStyle` | `CSSProperties` | — |  | Inline styles for the native <input> (style goes to the wrapper). |
| `style / className` | `CSSProperties / string` | — |  | Applied to the wrapper <div>, not the native input. |
| `...rest` | `InputHTMLAttributes` | — |  | Other native input attributes (aria-*, data-*, name, onChange, ...) pass through to the <input>. |

## Usage

```tsx
<Input label="Email" placeholder="you@example.com" />
<Input icon={<MagnifyingGlassIcon size={16} />} placeholder="Search..." />
<Input type="password" label="Password" />
<Input error="This field is required" />
<Input loading clearable />
<Input variant="inline" value={name} onChange={...} onCommit={save} />
```

## Notes

- Extends native `<input>` HTML attributes
- Password toggle auto-enabled for type="password"; toggle and clear are real <button> elements (keyboard accessible)
- Placeholder color follows the theme tokens (#888888 light, #ACACAC dark)
- Forward ref supported
