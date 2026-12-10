---
category: Navigation
---

# AppSidebar

Collapsible application sidebar with glass effect, edge or floating variant, optional built-in collapse toggle and header/footer slots.

**Import:** `import { AppSidebar } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `children` | `ReactNode` | — | Yes | Sidebar content (nav items). |
| `collapsed` | `boolean` | false |  | Collapsed state. |
| `onCollapse` | `(collapsed: boolean) => void` | — |  | Collapse change callback. |
| `width` | `number` | 260 |  | Expanded width in px. |
| `collapsedWidth` | `number` | 64 |  | Collapsed width in px. |
| `variant` | `'edge' | 'floating'` | 'edge' |  | edge = attached to the layout edge; floating = card with offset, radius and shadow. |
| `floatingOffset` | `number` | 16 |  | Offset of the floating panel in px. |
| `collapsible` | `boolean` | false |  | Built-in collapse/expand button in the footer (calls onCollapse). |
| `collapseLabel` | `{ collapse: string; expand: string }` | — |  | Labels of the built-in button. |
| `header` | `ReactNode` | — |  | Non-scrolling header above the navigation (logo). |
| `footer` | `ReactNode` | — |  | Non-scrolling footer below the navigation (profile). |
| `style / className` | `CSSProperties / string` | — |  | Applied to the root element. |

## Usage

```tsx
<AppSidebar collapsed={collapsed} onCollapse={setCollapsed} variant="floating" collapsible header={<Logo />}>
  <SidebarItem label="Dashboard" icon={<HouseIcon />} collapsed={collapsed} />
</AppSidebar>
```

## Notes

- Without collapsible add your own toggle
- Icons center horizontally when collapsed
