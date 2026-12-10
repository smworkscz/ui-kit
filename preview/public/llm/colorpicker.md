---
category: Forms
---

# ColorPicker

Color picker with swatch, hex input, and preset color palette.

**Import:** `import { ColorPicker } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `value` | `string` | — | Yes | Current hex color. |
| `onChange` | `(color: string) => void` | — | Yes | Change callback. |
| `presets` | `string[]` | — |  | Preset color palette (a default palette is used when omitted). |
| `label` | `string` | — |  | Label text. |
| `disabled` | `boolean` | false |  | Disable picker. |
| `size` | `'xs' | 'sm' | 'md' | 'lg'` | 'md' |  | Size preset; the hex input uses the control height scale (28 / 32 / 36 / 40px). |
| `style / className` | `CSSProperties / string` | — |  | Applied to the wrapper <div>. |
| `...rest` | `InputHTMLAttributes` | — |  | Other native input attributes (id, name, aria-*, data-*, ...) pass through to the hex <input>. |

## Usage

```tsx
<ColorPicker value={color} onChange={setColor} label="Brand color" />
```
