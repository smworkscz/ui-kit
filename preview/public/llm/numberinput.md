---
category: Forms
---

# NumberInput

Numeric input with +/- buttons, min/max clamping on blur, step, prefix/suffix, helper text and an optional empty (null) state. Compact variant with stacked chevrons, inline variant for cell editing.

**Import:** `import { NumberInput } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `value` | `number (number | null with allowEmpty)` | — | Yes | Current value. The props are a discriminated union on allowEmpty. |
| `onChange` | `(value: number) => void` | — | Yes | Change callback. With allowEmpty the type is (value: number | null) => void. |
| `allowEmpty` | `boolean` | false |  | Allow an empty field: clearing calls onChange(null) and blur does not replace an empty field with min. |
| `variant` | `'default' | 'compact' | 'inline'` | 'default' |  | default: side buttons. compact: stacked chevrons. inline: no buttons, no border at rest (cell editing), arrow keys still step. |
| `min` | `number` | — |  | Minimum value. Out-of-range input is clamped on blur, not while typing. |
| `max` | `number` | — |  | Maximum value. |
| `step` | `number` | 1 |  | Increment/decrement step (buttons and ArrowUp/ArrowDown). |
| `label` | `string` | — |  | Label text. |
| `required` | `boolean` | — |  | Required asterisk on the label. |
| `placeholder` | `string` | — |  | Placeholder of the empty field. |
| `helperText` | `string` | — |  | Helper text below the field (parity with Input). |
| `prefix` | `string` | — |  | Text before value (e.g. "$"). |
| `suffix` | `string` | — |  | Text after value (e.g. "kg"). |
| `error` | `boolean | string` | — |  | Error state. |
| `disabled` | `boolean` | false |  | Disable input. |
| `size` | `'xs' | 'sm' | 'md' | 'lg'` | 'md' |  | Size preset (height 28 / 32 / 36 / 40px; inline variant is compact). |
| `fullWidth` | `boolean` | false |  | Stretch to full container width (parity with Input/Button). |
| `onCommit` | `(value: number | null) => void` | — |  | Called on blur and Enter only when the value changed since focus. |
| `id / name` | `string` | — |  | Native input attributes. |
| `style / className` | `CSSProperties / string` | — |  | Applied to the wrapper <div>. |
| `...rest` | `InputHTMLAttributes` | — |  | Other native input attributes (aria-*, data-*, onFocus, onBlur, ...) pass through to the <input>. |

## Usage

```tsx
<NumberInput value={qty} onChange={setQty} min={0} max={100} label="Množství" />
<NumberInput variant="compact" value={count} onChange={setCount} suffix="ks" />
<NumberInput value={qty} onChange={setQty} fullWidth />
<NumberInput value={port} onChange={setPort} allowEmpty min={1} max={65535} helperText="Container port" />
```

## Notes

- Hold +/- button for continuous increment
- While typing only in-range values propagate; the value is clamped when the field loses focus
- Without allowEmpty an empty field falls back to the last valid value on blur
