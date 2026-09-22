---
category: Navigation
---

# Modal

Modal dialog with overlay, focus trap, and glass effect. Part of the shared overlay stack: nested overlays render above it and Escape closes only the topmost one.

**Import:** `import { Modal } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `open` | `boolean` | — | Yes | Controls visibility. |
| `onClose` | `() => void` | — | Yes | Close callback. |
| `title` | `string | ReactNode` | — |  | Header title. |
| `titleSlot` | `ReactNode` | — |  | Alternative slot for custom header. |
| `children` | `ReactNode` | — | Yes | Body content. |
| `footer` | `ReactNode` | — |  | Footer content (buttons). |
| `size` | `'sm' | 'md' | 'lg' | 'xl' | 'fullscreen'` | 'md' |  | Size preset. xl is large but not fullscreen (1080px / 90vh). |
| `fullscreenBelow` | `'sm' | 'md' | 'lg'` | — |  | Below this viewport breakpoint (640 / 768 / 1024px) the modal is fullscreen, above it a card per size. |
| `width` | `number | string` | — |  | Explicit width. Overrides size. |
| `maxHeight` | `number | string` | — |  | Explicit max height of the card; body scrolls beyond it. Overrides size height. |
| `zIndex` | `number` | — |  | Override overlay z-index for one instance (default reads --sm-ui-z-overlay, fallback 99998, and rises above the parent overlay). |
| `dismissable` | `boolean` | true |  | Allow closing via overlay/ESC/close button. |
| `showHeaderDivider` | `boolean` | true |  | Show divider line under header. |
| `closeOnOverlay` | `boolean` | true |  | Close on overlay click. |
| `closeOnEscape` | `boolean` | true |  | Close on Escape key (only when the modal is the topmost overlay). |
| `showClose` | `boolean` | true |  | Show close button (x). |
| `initialFocus` | `'container' | 'first' | RefObject` | 'container' |  | Where focus goes on open. Focus returns to the previously focused element on close. |
| `disableBodyPadding` | `boolean` | false |  | Remove the default body padding (20px 24px) for full-bleed content. |
| `bodyClassName` | `string` | — |  | Class for the scrollable body. |
| `bodyStyle` | `CSSProperties` | — |  | Inline styles for the scrollable body. |
| `className / style` | `string / CSSProperties` | — |  | Applied to the card element. |

## Usage

```tsx
const [open, setOpen] = useState(false);

<Button onClick={() => setOpen(true)}>Open</Button>
<Modal open={open} onClose={() => setOpen(false)} title="Confirm">
  <p>Are you sure?</p>
</Modal>

// Fullscreen on mobile, xl card on desktop, tabs edge-to-edge
<Modal open={open} onClose={close} size="xl" fullscreenBelow="md" disableBodyPadding>
  <Tabs ... />
</Modal>
```

## Notes

- Renders via React portal to document.body
- Focus trap skips hidden (display: none) elements; body scroll lock
- Select / Popover / ConfirmDialog opened inside render above the modal; clicking their portals does not close it
- Animations respect prefers-reduced-motion
- Glass effect with backdrop-filter: blur(32px)
