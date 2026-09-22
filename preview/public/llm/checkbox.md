---
category: Forms
---

# Checkbox

Checkbox with indeterminate state, error messages, and size variants.

**Import:** `import { Checkbox } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `checked` | `boolean` | false |  | Checked state. |
| `onChange` | `(checked: boolean) => void` | — |  | Change callback. |
| `label` | `string` | — |  | Label text. |
| `disabled` | `boolean` | false |  | Disable interaction. |
| `error` | `boolean | string` | — |  | Error state or message. |
| `size` | `'sm' | 'md' | 'lg'` | 'md' |  | Size preset. |
| `indeterminate` | `boolean` | false |  | Show dash instead of checkmark. |
| `block` | `boolean` | false |  | Block layout (display: flex; width: fit-content): stacked checkboxes do not flow inline even without a wrapper. Default stays inline-flex. |
| `name / value / id / aria-label` | `string` | — |  | Native input attributes pass through (FormData, label htmlFor, accessible name). data-* too. |

## Usage

```tsx
<Checkbox label="I agree" checked={agreed} onChange={setAgreed} name="agree" />
<Checkbox indeterminate label="Select all" />
<Checkbox block label="Stacked without a wrapper" />
```
