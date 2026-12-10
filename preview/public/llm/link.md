---
category: Navigation
---

# Link

Styled anchor link with icon support.

**Import:** `import { Link } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `variant` | `'default' | 'danger' | 'primary' | 'muted'` | 'default' |  | Color variant. primary = brand orange, muted = grey. |
| `icon` | `ReactNode` | — |  | Icon. |
| `iconPosition` | `'left' | 'right'` | 'left' |  | Icon position. |
| `showIcon` | `boolean` | true |  | Conditionally hide the icon without removing the prop. |
| `href` | `string` | — |  | URL. |
| `...rest` | `AnchorHTMLAttributes` | — |  | target, rel, onClick, aria-*, data-* pass through to the <a>. |

## Usage

```tsx
<Link href="/about">About us</Link>
<Link href="/delete" variant="danger">Delete account</Link>
```
