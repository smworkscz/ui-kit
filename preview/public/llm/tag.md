---
category: Data Display
---

# Tag / Badge

Tag for categorization. Badge for status labels with semantic color variants, sizes, icon and dot.

**Import:** `import { Tag } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `label` | `string` | — | Yes | Tag/Badge text. |
| `onRemove` | `() => void` | — |  | Remove callback, shows an x button (Tag only). |
| `variant` | `'default' | 'brand' | 'neutral' | 'success' | 'info' | 'warning' | 'danger'` | 'default' |  | Badge color. default = alias of brand (orange, for emphasis, not for status). neutral = muted grey for quiet states. (Badge only). |
| `size` | `'sm' | 'md'` | 'md' |  | sm is compact for dense tables (Badge only). |
| `uppercase` | `boolean` | true |  | Uppercase the label (Badge only). |
| `icon` | `ReactNode` | — |  | Icon left of the text, 10-12px (Badge only). |
| `dot` | `boolean` | false |  | Colored dot before the text (Badge only). |
| `color` | `string | { light: string; dark: string }` | — |  | Custom background, string or per-theme pair; overrides variant (Badge only). |
| `textColor` | `string | { light: string; dark: string }` | — |  | Custom text color (Badge only). |

## Usage

```tsx
<Tag label="React" onRemove={() => remove('react')} />
<Badge label="NEW" />
<Badge label="Internal" variant="neutral" dot />
<Badge label="Approved" variant="success" icon={<CheckIcon size={10} />} />
<Badge label="Rejected" variant="danger" size="sm" />
<Badge label="Type A" uppercase={false} color={{ light: '#DDF3E1', dark: 'rgba(30,122,42,0.4)' }} textColor={{ light: '#1a1a1a', dark: '#fff' }} />
```

## Notes

- Never encode a status by color alone: add icon or dot
- Badge variant default stays orange (alias of brand); use neutral for quiet states
- Tag and Badge are separate exports from the same module
- Badge passes native div attributes (title, data-*) through
