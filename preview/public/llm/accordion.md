---
category: Data Display
---

# Accordion / AccordionItem

Collapsible content sections. Optional controlled open state; open items resize to their content.

**Import:** `import { Accordion } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `multiple` | `boolean` | false |  | Allow multiple open items (Accordion). |
| `value` | `string[]` | — |  | Controlled open item ids (Accordion). |
| `defaultValue` | `string[]` | — |  | Initially open item ids, uncontrolled (Accordion). |
| `onChange` | `(open: string[]) => void` | — |  | Called when open items change (Accordion). |
| `size` | `'sm' | 'md'` | 'md' |  | Size preset of all items: sm = compact header (Accordion). |
| `style / className` | `CSSProperties / string` | — |  | Applied to the Accordion root. |
| `title` | `ReactNode` | — | Yes | Item title, text or node with a Badge (AccordionItem). |
| `id` | `string` | — |  | Item id for controlled mode; defaults to its index (AccordionItem). |
| `icon` | `ReactNode` | — |  | Icon left of the title (AccordionItem). |
| `extra` | `ReactNode` | — |  | Right slot in the header outside the toggle button, e.g. a Badge or a Button (AccordionItem). |
| `children` | `ReactNode` | — | Yes | Item content (AccordionItem). Height becomes auto after the animation, so dynamic content is not clipped. |
| `defaultOpen` | `boolean` | false |  | Start expanded (AccordionItem). |
| `disabled` | `boolean` | false |  | Disable toggle (AccordionItem). |

## Usage

```tsx
<Accordion>
  <AccordionItem title="Section 1">Content 1</AccordionItem>
  <AccordionItem title="Section 2" defaultOpen>Content 2</AccordionItem>
</Accordion>

// Controlled + header extras
<Accordion multiple value={open} onChange={setOpen}>
  <AccordionItem id="phase1" title="Phase 1" extra={<Badge label="8 steps" size="sm" variant="neutral" />}>...</AccordionItem>
</Accordion>
```
