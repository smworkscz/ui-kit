---
category: Feedback
---

# Toast (useToast)

Toast notifications with auto-dismiss and stack animation. Requires ToasterProvider.

**Import:** `import { Toast (useToast) } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `variant` | `'info' | 'success' | 'warning' | 'error'` | 'info' |  | Notification type. warning = between success and error (saved but not deployed). |
| `title` | `string` | — | Yes | Notification title. |
| `content` | `ReactNode` | — |  | Optional description below the title (text or node). |
| `icon` | `ReactNode` | — |  | Custom icon (16px, rendered in the tinted icon box). |
| `duration` | `number` | 4000 |  | Auto-dismiss in ms (0 = permanent). |
| `position (ToasterProvider)` | `'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'` | 'bottom-right' |  | Screen position of the stack. |
| `duration (ToasterProvider)` | `number` | 4000 |  | Global default auto-dismiss in ms. |
| `gap (ToasterProvider)` | `number` | 8 |  | Vertical gap between toasts in the expanded (hovered) stack, px. |
| `offset (ToasterProvider)` | `number` | 16 |  | Distance from the screen edge in px. |
| `maxToasts (ToasterProvider)` | `number` | 5 |  | Maximum number of toasts in the DOM; the oldest are removed first. |
| `toastWidth (ToasterProvider)` | `number` | 340 |  | Width of one toast in px. |

## Usage

```tsx
// 1. Wrap app in ToasterProvider
<ToasterProvider position="bottom-right" duration={4000}>
  <App />
</ToasterProvider>

// 2. Use the hook
const { toast, dismiss } = useToast();
toast({ variant: 'success', title: 'Saved!', content: 'Changes saved.' });

// Manual dismiss
const id = toast({ title: 'Loading...', duration: 0 });
dismiss(id);
```

## Notes

- ToasterProvider must wrap the app
- toast() returns an ID for manual dismiss
- The Toast card itself (rendered by the provider) also accepts onClose, role (default "alert"), style and className
- duration prop on ToasterProvider sets global default
- Compact glass card (same surface as dropdowns) with a border and tinted icon box in the variant color
- Toasts sit in their own layer (--sm-ui-z-toast, default 100050) above all kit overlays
