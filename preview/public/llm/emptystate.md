---
category: Data Display
---

# EmptyState

Empty state with icon, title, description, and optional action.

**Import:** `import { EmptyState } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `title` | `string` | — |  | Main heading. |
| `description` | `string` | — |  | Description text. |
| `icon` | `ReactNode` | — |  | Illustration icon. A Phosphor icon without an explicit size scales with the size prop. |
| `action` | `ReactNode` | — |  | Action button. |
| `preset` | `'no-data' | 'no-results' | 'no-permission' | 'error' | 'coming-soon'` | — |  | Preset with default icon, title, description. |
| `size` | `'sm' | 'md' | 'lg'` | 'md' |  | Size preset: padding, fonts and icon (32 / 48 / 64 px), including preset icons. |
| `...rest` | `HTMLAttributes<HTMLDivElement>` | — |  | aria-*, data-*, id, role and other div attributes pass through to the root. |
| `style / className` | `CSSProperties / string` | — |  | Applied to the root element. |

## Usage

```tsx
<EmptyState
  icon={<TrayIcon />}
  title="No data"
  description="Nothing here yet."
  action={<Button>Add item</Button>}
/>
```
