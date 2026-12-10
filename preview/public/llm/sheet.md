---
category: Navigation
---

# Sheet

Lightweight panel sliding from any direction. Glass effect with overlay.

**Import:** `import { Sheet } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `open` | `boolean` | — | Yes | Controls visibility. |
| `onClose` | `() => void` | — | Yes | Close callback. |
| `children` | `ReactNode` | — | Yes | Panel content. |
| `side` | `'bottom' | 'right' | 'left' | 'top'` | 'bottom' |  | Slide direction. |
| `title` | `string` | — |  | Panel title. |
| `showClose` | `boolean` | true |  | Show close button. |
| `closeOnOverlay` | `boolean` | true |  | Close on overlay click. |
| `closeOnEscape` | `boolean` | true |  | Close on Escape (only when topmost). |
| `initialFocus` | `'container' | 'first' | RefObject` | 'container' |  | Focus target on open; focus trap; focus returns on close. |
| `disableBodyPadding` | `boolean` | false |  | Remove the default body padding (20px 24px). |
| `bodyStyle / bodyClassName` | `CSSProperties / string` | — |  | Applied to the scrollable body. |
| `zIndex` | `number` | — |  | Override overlay z-index for one instance. |
| `style / className` | `CSSProperties / string` | — |  | Applied to the sheet panel. |

## Usage

```tsx
<Sheet open={open} onClose={() => setOpen(false)} side="bottom" title="Filters">
  <Select options={clients} value={client} onChange={setClient} />  {/* dropdown renders above the sheet */}
</Sheet>
```
