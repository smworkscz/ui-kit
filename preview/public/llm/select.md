---
category: Forms
---

# Select

Dropdown select with search, option groups, multi-select, clear, and keyboard navigation. Values can be string or number; the onChange type follows multiple / clearable.

**Import:** `import { Select } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `label` | `string` | — |  | Label text above the select (uppercase styled). |
| `required` | `boolean` | false |  | Shows a required asterisk on the label (parity with Input/FormField). |
| `options` | `(SelectOption<V> | { label: string; options: SelectOption<V>[] })[]` | — | Yes | Options { value: V; label?; disabled? } or groups { label, options } (optgroup). V = string | number, inferred from options. |
| `value` | `V | null (multiple: V[])` | — |  | Current value. V (string | number) is inferred from options; the prop types are a union on multiple / clearable. |
| `onChange` | `(value: V) => void` | — |  | Change callback. With clearable: (value: V | null); with multiple: (value: V[]). |
| `multiple` | `boolean` | false |  | Enable multi-select. |
| `searchable` | `boolean` | false |  | Show search/filter input in dropdown. |
| `clearable` | `boolean` | false |  | Show clear button (onChange may then receive null; in multiple mode it clears to []). |
| `disabled` | `boolean` | false |  | Disable select. |
| `loading` | `boolean` | false |  | Show spinner instead of chevron. |
| `error` | `boolean | string` | — |  | Error state or message. |
| `size` | `'xs' | 'sm' | 'md' | 'lg'` | 'md' |  | Size preset, same heights as Input / DatePicker / Combobox (28 / 32 / 36 / 40px). |
| `placeholder` | `string` | 'Vyberte…' |  | Placeholder text. |
| `onOpenChange` | `(open: boolean) => void` | — |  | Called when the dropdown opens/closes. |
| `id` | `string` | — |  | id of the trigger (for label htmlFor). Auto-generated. |
| `ref` | `Ref<HTMLDivElement>` | — |  | Forwarded ref to the trigger: ref.current.focus(). |
| `onSearch` | `(query: string) => Promise<SelectOption[]>` | — |  | Async server-side search. |
| `creatable` | `boolean` | false |  | Allow creating new values. |
| `onCreateOption` | `(label: string) => void` | — |  | Called when creating new value. |
| `chipDisplay` | `'inline' | 'count'` | 'inline' |  | How to display selected items in multiple mode. |
| `renderOption` | `(option, selected) => ReactNode` | — |  | Custom option rendering (replaces the whole row including the check icon). |
| `renderValue` | `(option) => ReactNode` | — |  | Custom selected value rendering. |
| `maxDropdownHeight` | `number` | 240 |  | Max height of the list before scrolling. |
| `style / className` | `CSSProperties / string` | — |  | Applied to the root wrapper. |
| `...rest` | `HTMLAttributes<HTMLDivElement>` | — |  | data-*, aria-* and other div attributes pass through to the root wrapper. aria-label (when there is no label prop) is applied to the trigger as its accessible name. |

## Usage

```tsx
<Select
  label="Framework"
  options={[
    { value: 'react', label: 'React' },
    { value: 'vue', label: 'Vue' },
    { value: 'angular', label: 'Angular' },
  ]}
  value={value}
  onChange={setValue}
  searchable
  clearable
/>

// Groups + number values
<Select
  options={[
    { label: 'Spring', options: [{ value: 3, label: 'March' }, { value: 4, label: 'April' }] },
    { label: 'Summer', options: [{ value: 6, label: 'June' }] },
  ]}
  value={month}                 // number | null
  onChange={(v) => setMonth(v)} // (value: number | null) with clearable
  clearable
/>
```

## Notes

- Portal-based dropdown for proper stacking; works inside Modal, Popover and Sheet (nested overlay stack)
- Dropdown grows to content width (min = field width, max = viewport); long labels wrap instead of being cut
- Keyboard navigation (arrows, enter, escape); Escape closes only the dropdown, not the parent modal
- Multi-select shows tags for selected values
- Values are compared with ===, so 0 and "0" are different options
