---
category: Data Display
---

# Timeline

Vertical or horizontal timeline with dots/icons and connecting line. Items accept ReactNode titles, a meta slot, custom content and section headings.

**Import:** `import { Timeline } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `items` | `TimelineItem[]` | — | Yes | Items: { title: ReactNode, description?: ReactNode, date?, icon?, color? (default #FC4F00), meta?, content?, variant?: "dot" | "section" (default "dot"; section = group heading without a dot) }. date is a string; meta and content apply to the vertical orientation. |
| `dotVariant` | `'filled' | 'tinted' | 'outline'` | 'tinted' |  | Style of the dots (items without icon): filled = solid color, tinted = border plus soft tinted fill, outline = border only. |
| `orientation` | `'vertical' | 'horizontal'` | 'vertical' |  | Timeline orientation. |
| `style / className` | `CSSProperties / string` | — |  | Applied to the root element. |

## Usage

```tsx
<Timeline items={[
  { title: 'Created', date: '10:00', description: 'Order placed.' },
  { title: 'Shipped', date: '14:30', color: '#00A205' },
  { title: 'Delivered', date: '18:45' },
]} />

// Process with sections, badges and content
<Timeline items={[
  { variant: 'section', title: 'Phase 1', meta: <Badge label="3 steps" size="sm" variant="neutral" /> },
  { title: <>Analysis <Badge label="Always" size="sm" variant="success" /></>, content: <Button size="sm">Open</Button> },
]} />
```

## Notes

- meta renders right of the title, content below the description (vertical orientation)
- variant section = group heading without a dot
