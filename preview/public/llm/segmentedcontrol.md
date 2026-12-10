---
category: Forms
---

# SegmentedControl

Segmented toggle for choosing between a few options. Animated sliding indicator.

**Import:** `import { SegmentedControl } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `data` | `(V | { value: V; label?: string; icon?: ReactNode; disabled?: boolean })[]` | — | Yes | Segment data. Can have icon, label, or both. |
| `value` | `V` | — | Yes | Currently selected value. The component is generic (V extends string): value / onChange are typed to your union of literals. |
| `onChange` | `(value: V) => void` | — | Yes | Change callback. |
| `size` | `'xs' | 'sm' | 'md' | 'lg'` | 'md' |  | Size preset (height 28 / 32 / 36 / 40px). |
| `fullWidth` | `boolean` | false |  | Stretch to container width. |
| `orientation` | `'horizontal' | 'vertical'` | 'horizontal' |  | Orientation. |
| `disabled` | `boolean` | false |  | Disable all segments. |
| `...rest` | `HTMLAttributes<HTMLDivElement>` | — |  | aria-label, aria-*, data-*, id and other div attributes pass through to the root. |

## Usage

```tsx
<SegmentedControl data={['List', 'Grid', 'Table']} value={view} onChange={setView} />
<SegmentedControl
  data={[
    { value: 'free', label: 'Free' },
    { value: 'pro', label: 'Pro' },
    { value: 'enterprise', label: 'Enterprise', disabled: true },
  ]}
  value={plan}
  onChange={setPlan}
/>

// Icon only
<SegmentedControl
  data={[
    { value: 'list', icon: <ListIcon size={16} /> },
    { value: 'grid', icon: <GridFourIcon size={16} /> },
  ]}
  value={view}
  onChange={setView}
/>

// Icon + label
<SegmentedControl
  data={[
    { value: 'light', label: 'Light', icon: <SunIcon size={14} /> },
    { value: 'dark', label: 'Dark', icon: <MoonIcon size={14} /> },
  ]}
  value={theme}
  onChange={setTheme}
/>
```
