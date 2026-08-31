---
category: Navigation
---

# Drawer

Side panel that slides in from left or right.

**Import:** `import { Drawer } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `open` | `boolean` | — | Yes | Controls visibility. |
| `onClose` | `() => void` | — | Yes | Close callback. |
| `position` | `'left' | 'right'` | 'right' |  | Slide direction. |
| `title` | `string` | — |  | Header title. |
| `children` | `ReactNode` | — | Yes | Body content. |
| `footer` | `ReactNode` | — |  | Footer content. |
| `width` | `string | number` | 400 |  | Panel width. |
| `showClose` | `boolean` | true |  | Show close button. |
| `closeOnOverlay` | `boolean` | true |  | Close on overlay click. |
| `disableBodyPadding` | `boolean` | false |  | Remove the default body padding (20px 24px) for custom layouts. |
| `bodyStyle` | `CSSProperties` | — |  | Inline styles for the scrollable body. |
| `bodyClassName` | `string` | — |  | Class for the scrollable body. |
| `zIndex` | `number` | — |  | Override overlay z-index (default reads CSS var --sm-ui-z-overlay, fallback 99998). |

## Usage

```tsx
<Drawer open={open} onClose={() => setOpen(false)} title="Details">
  <p>Drawer content</p>
</Drawer>

// Custom layout with no body padding (e.g. nav)
<Drawer open={open} onClose={close} disableBodyPadding>
  <nav>...</nav>
</Drawer>
```
