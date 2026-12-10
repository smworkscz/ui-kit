---
category: Data Display
---

# Tooltip

Hover tooltip bubble.

**Import:** `import { Tooltip } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `content` | `string | ReactNode` | — |  | Tooltip content. undefined / null / "" / false renders no bubble (conditional hint pattern). |
| `children` | `ReactElement` | — | Yes | Trigger element. Components without forwardRef are wrapped in a display: contents span automatically. |
| `position` | `'top' | 'bottom' | 'left' | 'right'` | 'top' |  | Position. |
| `delay` | `number` | 0 |  | Show delay in ms. |
| `mode` | `'anchor' | 'cursor'` | 'anchor' |  | Positioning mode. cursor follows mouse. |
| `autoFlip` | `boolean` | true |  | Auto-flip when tooltip exits viewport. |
| `offset` | `[number, number]` | [0, 0] |  | Offset from trigger/cursor in px. |
| `openDelay` | `number` | — |  | Open delay in ms. Overrides delay. |
| `closeDelay` | `number` | 0 |  | Close delay in ms for hover-out grace. |
| `style / className` | `CSSProperties / string` | — |  | Applied to the tooltip bubble. |

## Usage

```tsx
<Tooltip content="Delete this item" position="top">
  <Button variant="outline">Delete</Button>
</Tooltip>

// Conditional hint: no bubble when there is no reason
<Tooltip content={canBuild ? undefined : 'No server assigned'}>
  <Button disabled={!canBuild}>Build</Button>
</Tooltip>
```

## Notes

- Clamped to the viewport in both axes, also in cursor mode
- Renders above the overlay it is inside (Modal, Drawer)
