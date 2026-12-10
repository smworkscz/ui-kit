---
category: Navigation
---

# DropdownMenu

Dropdown action menu with keyboard navigation, top/bottom positions, auto-flip and optional controlled state.

**Import:** `import { DropdownMenu } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `trigger` | `ReactNode` | — | Yes | Trigger element. Its own onClick (even with stopPropagation) does not block opening. |
| `items` | `DropdownMenuItem[]` | — | Yes | Menu items: { label (string | ReactNode), icon?, suffix?, shortcut? (ReactNode), onClick?, disabled?, danger?, divider?, category?, keepOpenOnClick?, subItems?, unstyled? (renders the label without item padding and hover) }. suffix is shown also on items with subItems. |
| `position` | `'bottom-left' | 'bottom-right' | 'top-left' | 'top-right'` | 'bottom-left' |  | bottom-* opens below, top-* above; -left / -right = edge alignment. |
| `align` | `'start' | 'center' | 'end'` | — |  | Horizontal alignment of the menu to the trigger. Overrides the alignment implied by position (-left = start, -right = end). |
| `offset` | `number` | 6 |  | Gap between trigger and menu in px. |
| `autoFlip` | `boolean` | true |  | Flip to the other side when there is no room. |
| `style / className` | `CSSProperties / string` | — |  | Applied to the wrapper element. |
| `open` | `boolean` | — |  | Controlled open state. |
| `defaultOpen` | `boolean` | false |  | Initial state for uncontrolled usage. |
| `onOpenChange` | `(open: boolean) => void` | — |  | Called on open/close requests. |
| `triggerOnRightClick` | `boolean` | false |  | Open on right-click instead of left. |

## Usage

```tsx
<DropdownMenu
  trigger={<Button variant="outline">Actions</Button>}
  items={[
    { category: 'Actions', label: '' },
    { label: 'Edit', icon: <PencilSimpleIcon size={16} />, onClick: handleEdit },
    { label: 'Copy', onClick: handleCopy },
    { category: 'Danger zone', label: '' },
    { label: 'Delete', danger: true, onClick: handleDelete },
  ]}
/>

// Badge next to a label, menu above a bottom tab bar
<DropdownMenu position="top-right" trigger={<Avatar initials="JN" />} items={[
  { label: 'Changelog', suffix: <Badge label="3" size="sm" variant="danger" />, onClick: openChangelog },
  { unstyled: true, label: <UserCard /> },
]} />
```

## Notes

- label accepts ReactNode; it gets the same padding as text so it stays in the vertical grid
- unstyled: true renders the label raw (no padding, hover or close) for fully custom rows
- suffix renders on the right of the label (badge dot, count); shortcut is a ReactNode too
- category: string renders an uppercase section header to group items
- Escape closes only the menu when it is the topmost overlay
