---
category: Feedback
---

# ConfirmDialog

Pre-built confirmation modal with confirm/cancel buttons. Uses Modal internally. For one-off confirmations, prefer the imperative useConfirm() hook + ConfirmProvider.

**Import:** `import { ConfirmDialog } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `open` | `boolean` | — | Yes | Controls visibility. |
| `onConfirm` | `() => void` | — | Yes | Confirm callback. |
| `onCancel` | `() => void` | — | Yes | Cancel callback. |
| `title` | `string` | — | Yes | Dialog title. |
| `description` | `ReactNode` | — |  | Description: text or node (list of affected items, emphasis). |
| `content` | `ReactNode | ({ confirm, cancel, setConfirmDisabled }) => ReactNode` | — |  | Custom content below the description, e.g. a type-to-confirm input that enables the confirm button. |
| `confirmDisabled` | `boolean` | false |  | Disable the confirm button. |
| `confirmLabel` | `string` | 'Potvrdit' |  | Confirm button text. |
| `cancelLabel` | `string` | 'Zrušit' |  | Cancel button text. |
| `variant` | `'default' | 'danger'` | 'default' |  | Danger variant: red confirm button. |
| `loading` | `boolean` | false |  | Loading state on confirm button. |
| `zIndex` | `number` | — |  | Override z-index; by default it renders above the overlay it was opened from (Drawer, Modal). |
| `closeOnOverlay / closeOnEscape / dismissable` | `boolean` | true |  | Parity with Modal. |
| `style / className` | `CSSProperties / string` | — |  | Applied to the dialog card. |

## Usage

```tsx
<ConfirmDialog
  open={open}
  onConfirm={handleDelete}
  onCancel={() => setOpen(false)}
  title="Smazat položku?"
  description="Tato akce je nevratná."
  variant="danger"
  confirmLabel="Smazat"
/>

// Type-to-confirm
<ConfirmDialog
  open={open}
  title="Smazat projekt?"
  variant="danger"
  confirmDisabled
  description={<>Pro potvrzení napište <strong>{slug}</strong>.</>}
  content={({ setConfirmDisabled }) => (
    <Input placeholder={slug} onChange={(e) => setConfirmDisabled(e.target.value !== slug)} />
  )}
  onConfirm={deleteProject}
  onCancel={close}
/>
```

## Notes

- Opened from a Drawer it is visible above the drawer without any zIndex prop
- ConfirmOptions of useConfirm() accept the same description / content / confirmDisabled / dismissable
