---
category: Navigation
---

# Pagination

Page navigation with smart page reduction.

**Import:** `import { Pagination } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `page` | `number` | — | Yes | Current page (1-indexed). |
| `totalPages` | `number` | — | Yes | Total pages. |
| `onChange` | `(page: number) => void` | — | Yes | Page change callback. |
| `siblings` | `number` | 1 |  | Pages around current. |
| `showFirst` | `boolean` | true |  | Show the first-page button. |
| `showLast` | `boolean` | true |  | Show the last-page button. |
| `size` | `'xs' | 'sm' | 'md' | 'lg'` | 'md' |  | Size preset; button height 28 / 32 / 36 / 40px. |
| `style / className` | `CSSProperties / string` | — |  | Applied to the root <nav>. |
| `...rest` | `HTMLAttributes<HTMLElement>` | — |  | aria-*, data-*, id and other attributes pass through to the root. |

## Usage

```tsx
<Pagination page={page} totalPages={20} onChange={setPage} />
```
