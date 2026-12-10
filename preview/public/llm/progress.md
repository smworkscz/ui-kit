---
category: Feedback
---

# ProgressBar / ProgressCircle

Progress indicator as bar (ProgressBar) or circle (ProgressCircle). Supports variants, thresholds that switch the variant by value, and an indeterminate bar.

**Import:** `import { ProgressBar } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `value` | `number` | — | Yes | Current value, 0 to max. |
| `max` | `number` | 100 |  | Maximum value. |
| `variant` | `'default' | 'success' | 'warning' | 'danger'` | 'default' |  | Color variant. |
| `thresholds` | `Array<{ value: number; variant: ProgressVariant }>` | — |  | Auto-switch variant based on value thresholds. |
| `className / style` | `string / CSSProperties` | — |  | Applied to the root element. |
| `size (ProgressBar)` | `'xs' | 'sm' | 'md'` | 'sm' |  | Bar height. |
| `label (ProgressBar)` | `string | boolean` | false |  | true = "X%", string = custom label. |
| `striped (ProgressBar)` | `boolean` | false |  | Striped pattern. |
| `animated (ProgressBar)` | `boolean` | false |  | Animate the stripes. |
| `indeterminate (ProgressBar)` | `boolean` | false |  | Unknown progress: animated shimmer. |
| `size (ProgressCircle)` | `number` | 48 |  | Diameter in px. |
| `thickness (ProgressCircle)` | `number` | 4 |  | Stroke thickness in px. |
| `showValue (ProgressCircle)` | `boolean` | false |  | Show "X%" in the center. |
| `valueLabel (ProgressCircle)` | `(value: number, max: number) => ReactNode` | — |  | Custom center content (overrides showValue). |
| `label (ProgressCircle)` | `string` | — |  | Caption below the circle. |

## Usage

```tsx
<ProgressBar value={65} label />
<ProgressBar indeterminate />
<ProgressBar value={80} thresholds={[{value:30,variant:'danger'},{value:60,variant:'warning'},{value:100,variant:'success'}]} />
<ProgressCircle value={75} showValue />
```

## Notes

- ProgressBar and ProgressCircle are separate exports; the prop types differ (size, label)
