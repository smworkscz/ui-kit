---
category: Data Display
---

# Avatar

User avatar showing an image or initials. Falls back to initials when the image is missing or fails to load. Forwards ref to the root element.

**Import:** `import { Avatar } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `initials` | `string` | — | Yes | 1-2 letters (auto-uppercase). Used as fallback when no/failed image. |
| `src` | `string` | — |  | Image URL. Renders the image; on load error falls back to initials. |
| `size` | `'2xs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number` | 'md' |  | Size (2xs: 16px, xs: 20px, sm: 32px, md: 40px, lg: 64px, xl: 96px). |
| `borderRadius` | `string | number` | '8px' |  | Corner rounding. |
| `aria-label` | `string` | — |  | Accessible name for the avatar (e.g. the full user name). |
| `style / className` | `CSSProperties / string` | — |  | Applied to the root element. |

## Usage

```tsx
<Avatar initials="JD" size="md" />
<Avatar initials="JN" size="lg" src="/uploads/jana.jpg" />
<Avatar initials="A" size={32} borderRadius="50%" />
```

## Notes

- Forwards ref to the root element — usable directly as a Tooltip/Popover trigger
- Image fills the avatar (object-fit: cover) and clips to borderRadius
- Automatic fallback to initials on image error
