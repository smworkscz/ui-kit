---
category: Forms
---

# Switch

Toggle switch with smooth animation.

**Import:** `import { Switch } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `checked` | `boolean` | false |  | Toggle state. |
| `onChange` | `(checked: boolean) => void` | — |  | Change callback. |
| `label` | `string` | — |  | Label text. |
| `disabled` | `boolean` | false |  | Disable interaction. |
| `size` | `'sm' | 'md' | 'lg'` | 'md' |  | Size preset. |
| `aria-label / aria-labelledby` | `string` | — |  | Accessible name when there is no visible label (switch matrices). |
| `name / value / id` | `string` | — |  | Native input attributes pass through (FormData). data-* too. |

## Usage

```tsx
<Switch label="Dark mode" checked={dark} onChange={setDark} />
<Switch aria-label="Email: new tasks" name="email_tasks" checked={on} onChange={setOn} />
```
