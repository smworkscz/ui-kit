---
category: Data Display
---

# DataGrid

Advanced table with row selection, sticky header, and custom cell rendering.

**Import:** `import { DataGrid } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `columns` | `DataGridColumn<T>[]` | — | Yes | Column defs: { key, header, width?, minWidth?, align? ("left" | "center" | "right"), sortable?, editable? (placeholder, not implemented), render?: (value, row: T, index) => ReactNode }. |
| `data` | `T[]` | — | Yes | Row data. DataGrid is generic in the row type T. |
| `selectable` | `boolean` | false |  | Show row checkboxes. |
| `onSelectionChange` | `(ids: string[]) => void` | — |  | Selection change callback. |
| `loading` | `boolean` | false |  | Show skeleton rows. |
| `stickyHeader` | `boolean` | false |  | Sticky table header. |
| `rowKey` | `string` | 'id' |  | Key for row identification. |
| `onRowClick` | `(row: T) => void` | — |  | Row click callback. |
| `onSort` | `(key: string, direction: 'asc' | 'desc') => void` | — |  | Called when a sortable column header is clicked (toggles asc / desc). Sorting itself is done by the consumer. |
| `sortKey` | `string` | — |  | Currently sorted column key (visual indicator and aria-sort). |
| `sortDirection` | `'asc' | 'desc'` | — |  | Current sort direction (visual indicator and aria-sort). |
| `emptyText` | `string` | 'Žádná data' |  | Text shown when there is no data. |
| `bordered` | `boolean` | true |  | Border, radius and background. false = flush grid for use inside Card. |
| `style / className` | `CSSProperties / string` | — |  | Applied to the root element. |
| `...rest` | `HTMLAttributes<HTMLDivElement>` | — |  | aria-*, data-*, id and other div attributes pass through to the root. |

## Usage

```tsx
<DataGrid
  columns={[
    { key: 'name', header: 'Name', sortable: true },
    { key: 'status', header: 'Status', align: 'center' },
  ]}
  data={users}
  selectable
  stickyHeader
/>
```
