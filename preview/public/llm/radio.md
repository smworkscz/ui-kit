---
category: Forms
---

# RadioGroup

Radio button group for selecting one option from a list.

**Import:** `import { RadioGroup } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `value` | `string` | — |  | Currently selected value. |
| `onChange` | `(value: string) => void` | — |  | Change callback. |
| `options` | `{ value: string; label: string; helperText?: string; disabled?: boolean }[]` | — | Yes | List of options. helperText renders muted under the option label. |
| `name` | `string` | — |  | name for all radios in the group (FormData, arrow keys). Auto-generated. |
| `label` | `string` | — |  | Group label. |
| `direction` | `'vertical' | 'horizontal'` | 'vertical' |  | Layout direction. |
| `error` | `boolean | string` | — |  | Error state. |
| `size` | `'sm' | 'md' | 'lg'` | 'md' |  | Size preset. |

## Usage

```tsx
<RadioGroup
  label="Notification method"
  options={[
    { value: 'email', label: 'Email' },
    { value: 'sms', label: 'SMS' },
    { value: 'push', label: 'Push', helperText: 'Only on mobile devices' },
  ]}
  value={method}
  onChange={setMethod}
/>
```

## Notes

- Standalone Radio: { value, checked, onChange, label, helperText?, name?, disabled? } plus native input attributes
- Arrow keys move the selection within radios sharing the same name
