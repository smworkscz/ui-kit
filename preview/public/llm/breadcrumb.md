---
category: Navigation
---

# Breadcrumb

Breadcrumb navigation showing page hierarchy.

**Import:** `import { Breadcrumb } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `items` | `{ label: string; href?: string; onClick?; icon? }[]` | — | Yes | Navigation items. Items without href render as a <button> (no href="#"). |
| `separator` | `ReactNode` | '/' |  | Separator between items. |
| `style / className` | `CSSProperties / string` | — |  | Applied to the wrapper element. |
| `linkComponent` | `ElementType` | 'a' |  | Component used for items with href (Inertia / react-router Link). Receives href, onClick, style, children. |

## Usage

```tsx
<Breadcrumb items={[
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'Current' },
]} />

// Client-side router
<Breadcrumb linkComponent={Link} items={items} />
```
