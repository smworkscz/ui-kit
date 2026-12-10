---
category: Data Display
---

# Table

Data table with sorting, loading state, custom cell rendering, clickable rows, and row actions.

**Import:** `import { Table } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `columns` | `TableColumn[]` | — | Yes | Column definitions: { key: string; header: string; sortable?: boolean; width?: string | number; align?: "left" | "center" | "right" (default "left", applies to header and cells); render?: (value, row: T, index) => ReactNode }. |
| `data` | `T[]` | — | Yes | Data rows. Table is generic in the row type T (columns, onRowClick, rowActions, rowStyle and rowTone are typed with it). |
| `loading` | `boolean` | false |  | Show skeleton rows. |
| `emptyText` | `string` | 'Žádná data' |  | Empty state text. |
| `onSort` | `(key: string, direction: 'asc' | 'desc') => void` | — |  | Sort callback (sorting itself is done by the consumer). |
| `striped` | `boolean` | false |  | Alternating row colors. |
| `hoverable` | `boolean` | true |  | Row hover highlight. |
| `onRowClick` | `(row, index) => void` | — |  | Row click callback. |
| `rowActions` | `(row) => ReactNode` | — |  | Render action buttons for each row. |
| `rowStyle` | `(row: T, index: number) => CSSProperties | undefined` | — |  | Custom inline style per row (e.g. background). Takes precedence over rowTone. |
| `rowTone` | `(row: T, index: number) => 'success' | 'warning' | 'error' | 'info' | undefined` | — |  | Semantic row coloring: tinted background and a colored stripe on the left. |
| `style / className` | `CSSProperties / string` | — |  | Applied to the <table>. |
| `...rest` | `TableHTMLAttributes` | — |  | aria-*, data-*, id and other <table> attributes pass through. |
| `bordered` | `boolean` | true |  | Border, radius and background. false = flush table for use inside Card (no double frame). |
| `sortKey / sortDirection` | `string / 'asc' | 'desc'` | — |  | Visual sort indicator (sorting itself is done by the consumer). |

## Usage

```tsx
<Table
  columns={[
    { key: 'name', header: 'Name', sortable: true },
    { key: 'role', header: 'Role' },
    { key: 'status', header: 'Status', render: (val) => <Badge label={val} /> },
  ]}
  data={users}
  onSort={(key, dir) => sort(key, dir)}
/>
```
