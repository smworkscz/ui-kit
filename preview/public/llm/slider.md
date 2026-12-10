---
category: Forms
---

# Slider

Range slider for selecting numeric values. Supports range mode.

**Import:** `import { Slider } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `value` | `number | [number, number]` | — | Yes | Current value. number when range is false, [from, to] when range is true (props are a discriminated union on range). |
| `onChange` | `(value: number) => void | (value: [number, number]) => void` | — |  | Change callback (every step while dragging). |
| `onChangeEnd` | `(value: number) => void | (value: [number, number]) => void` | — |  | Called once on mouse release with the final value (save without debounce). |
| `min` | `number` | 0 |  | Minimum value. |
| `max` | `number` | 100 |  | Maximum value. |
| `step` | `number` | 1 |  | Step size. |
| `label` | `string` | — |  | Label text. |
| `showValue` | `boolean` | false |  | Show current value. |
| `range` | `boolean` | false |  | Range mode (min-max); switches value / onChange to tuple types. |
| `size` | `'sm' | 'md' | 'lg'` | 'md' |  | Size preset. |
| `disabled` | `boolean` | false |  | Disables the slider. |
| `...rest` | `HTMLAttributes<HTMLDivElement>` | — |  | aria-*, data-*, id and other div attributes pass through to the root. |

## Usage

```tsx
<Slider value={50} onChange={setValue} label="Volume" showValue />
<Slider value={[20, 80]} onChange={setRange} range />
```
