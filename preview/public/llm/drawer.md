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
| `variant` | `'edge' | 'floating'` | 'edge' |  | edge = attached to the viewport edge; floating = card with offset, radius and full border. |
| `floatingOffset` | `number` | 16 |  | Offset from the viewport edges for variant floating. |
| `offsetTop` | `number` | — |  | Top offset of the floating panel in px. Overrides floatingOffset (variant floating). |
| `offsetBottom` | `number` | — |  | Bottom offset of the floating panel in px, e.g. above a tab bar. Overrides floatingOffset (variant floating). |
| `title` | `string` | — |  | Header title. |
| `children` | `ReactNode` | — | Yes | Body content. |
| `footer` | `ReactNode` | — |  | Footer content. |
| `width` | `string | number` | 400 |  | Panel width. |
| `showClose` | `boolean` | true |  | Show close button. |
| `closeOnOverlay` | `boolean` | true |  | Close on overlay click. |
| `closeOnEscape` | `boolean` | true |  | Close on Escape (only when the drawer is the topmost overlay). |
| `initialFocus` | `'container' | 'first' | RefObject` | 'container' |  | Where focus goes on open; focus trap; focus returns on close. |
| `disableBodyPadding` | `boolean` | false |  | Remove the default body padding (20px 24px) for custom layouts. |
| `bodyStyle` | `CSSProperties` | — |  | Inline styles for the scrollable body. |
| `bodyClassName` | `string` | — |  | Class for the scrollable body. |
| `className / style` | `string / CSSProperties` | — |  | Applied to the drawer panel. |
| `zIndex` | `number` | — |  | Override overlay z-index (default reads --sm-ui-z-overlay, fallback 99998, and rises above the parent overlay). |

## Usage

```tsx
<Drawer open={open} onClose={() => setOpen(false)} title="Details">
  <p>Drawer content</p>
</Drawer>

// Custom layout with no body padding (e.g. nav)
<Drawer open={open} onClose={close} disableBodyPadding>
  <nav>...</nav>
</Drawer>

// Floating panel
<Drawer open={open} onClose={close} variant="floating" width={360}>...</Drawer>
```

## Notes

- A ConfirmDialog or Modal opened from a Drawer renders above it without a zIndex prop
