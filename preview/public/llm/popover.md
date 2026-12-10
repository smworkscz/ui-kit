---
category: Data Display
---

# Popover

Floating panel with arbitrary content, triggered by click or hover. Never leaves the viewport (flip + shift), optionally controlled.

**Import:** `import { Popover } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `content` | `ReactNode | (close: () => void) => ReactNode` | — | Yes | Popover content. A function receives close() to dismiss from inside (single-select pickers). |
| `children` | `ReactElement` | — | Yes | Trigger element. Its own onClick/onMouseEnter are composed, not overridden. Components without forwardRef are wrapped automatically. |
| `position` | `'top' | 'bottom' | 'left' | 'right'` | 'bottom' |  | Preferred side. |
| `align` | `'start' | 'center' | 'end'` | 'center' |  | Alignment along the trigger axis (horizontal for top/bottom, vertical for left/right). |
| `offset` | `number` | 8 |  | Gap between trigger and panel in px. |
| `autoFlip` | `boolean` | true |  | Flip to the opposite side when there is no room. The panel is always shifted to stay 4px inside the viewport. |
| `trigger` | `'click' | 'hover'` | 'click' |  | Trigger type. |
| `open` | `boolean` | — |  | Controlled open state; the kit only calls onOpenChange. |
| `defaultOpen` | `boolean` | false |  | Initial state for uncontrolled usage. |
| `onOpenChange` | `(open: boolean) => void` | — |  | Called on open/close requests (click, outside click, Escape, hover). |
| `closeOnClickInside` | `boolean` | false |  | Any click inside the content closes the popover (menu-like content). |
| `disablePadding` | `boolean` | false |  | Remove the default 16px panel padding. |
| `padding` | `number | string` | — |  | Custom panel padding (number = px). Overrides the default 16px. |
| `arrow` | `boolean` | false |  | Show an arrow pointing at the trigger (not rendered with centered). |
| `matchWidth` | `boolean` | false |  | Panel width equals the trigger width (e.g. a picker under a field). |
| `centered` | `boolean` | false |  | Centers the panel in the viewport instead of anchoring it to the trigger (e.g. a notification panel on mobile). The trigger still opens and closes it. |
| `style / className` | `CSSProperties / string` | — |  | Applied to the popover panel. |

## Usage

```tsx
<Popover content={<div>Popover content here</div>} trigger="click">
  <Button>Open popover</Button>
</Popover>

// Controlled, closed from content, aligned to the trigger start
<Popover open={open} onOpenChange={setOpen} align="start" disablePadding
  content={(close) => <OwnerList onPick={(p) => { setOwner(p); close(); }} />}>
  <Button>Owner: {owner}</Button>
</Popover>
```

## Notes

- Position is measured from the panel at its final size (animation scale ignored)
- Escape closes only the topmost overlay; clicks into nested portals (Select, DatePicker) do not close the popover
- DatePicker and SidebarItem flyouts build on the same positioning
