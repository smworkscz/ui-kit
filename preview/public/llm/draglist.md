---
category: Utility
---

# DragList

Drag & drop sortable list. Supports flat and tree mode with custom rendering.

**Import:** `import { DragList } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `items` | `DragListItem[]` | — | Yes | Items: { id, label, icon?, children?, expanded?, data? }. |
| `onReorder` | `(items) => void` | — | Yes | Reorder callback. |
| `onExpandedChange` | `(id: string, expanded: boolean, items: DragListItem[]) => void` | — |  | Called when a node is expanded / collapsed (chevron or auto-expand while dragging) with the whole tree carrying the toggled expanded flag. When provided, onReorder is not called for expand / collapse, so data changes can be told apart from view changes. |
| `renderItem` | `(item, dragProps) => ReactNode` | — |  | Custom render with drag handle props. |
| `allowNesting` | `boolean` | false |  | Enable tree mode. |
| `maxDepth` | `number` | 3 |  | Max nesting depth. |
| `dragMode` | `'full' | 'handle'` | 'full' |  | Full card or handle-only drag. |
| `size` | `'sm' | 'md'` | 'md' |  | Row density. sm = compact 36px rows, 4px gaps, 22px indent per level, 13px text (long outlines: menu editors, process steps). Drag behavior is identical. |
| `className` | `string` | — |  | CSS class of the outer container. |
| `style` | `CSSProperties` | — |  | Inline styles of the outer container. |

## Usage

```tsx
<DragList
  items={items}
  onReorder={setItems}
  allowNesting
  dragMode="handle"
  renderItem={(item, { handleProps }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <span {...handleProps}><DotsSixVerticalIcon size={16} /></span>
      <span>{item.label}</span>
    </div>
  )}
/>
```

## Notes

- renderItem receives handleProps for custom drag handle placement
- allowNesting enables tree mode — drag to center of card to nest
- Collapsed nodes auto-expand on hover during drag
- Use size="sm" for outlines with dozens of rows; md is the default look
- Without onExpandedChange, expand / collapse arrives through onReorder with the expanded flag toggled
