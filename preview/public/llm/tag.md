---
category: Data Display
---

# Tag / Badge

Tag for categorization. Badge for status labels with semantic color variants.

**Import:** `import { Tag } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `label` | `string` | — | Yes | Tag/Badge text. |
| `onRemove` | `() => void` | — |  | Remove callback — shows ✕ button (Tag only). |
| `variant` | `'default' | 'success' | 'info' | 'warning' | 'danger'` | 'default' |  | Badge semantic color. default = orange (brand). (Badge only). |
| `color` | `string` | — |  | Custom Badge background color, overrides variant (Badge only). |

## Usage

```tsx
<Tag label="React" onRemove={() => remove('react')} />
<Badge label="NEW" />
<Badge label="Schváleno" variant="success" />
<Badge label="Zamítnuto" variant="danger" />
```

## Notes

- Badge text is automatically uppercased
- Badge variant default is unchanged (orange) — additive, no breaking change
- Tag and Badge are separate exports from the same module
