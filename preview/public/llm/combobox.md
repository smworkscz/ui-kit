---
category: Forms
---

# Combobox

Input with autocomplete dropdown. Type to filter, select from options or enter custom values. Client-side filter can be disabled for server-side search.

**Import:** `import { Combobox } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `options` | `ComboboxOption<V>[]` | — | Yes | { value: V; label?: string; ...any extra fields } for renderOption / filterOption. V = string | number, inferred from options. |
| `value` | `V | null (multiple: V[])` | — | Yes | Current value. |
| `onChange` | `(value: V) => void` | — | Yes | Change callback. With clearable: (value: V | null); with multiple: (value: V[]). |
| `multiple` | `boolean` | false |  | Allow selecting multiple options (renders tags). |
| `clearable` | `boolean` | false |  | Show clear button to reset selection (onChange receives null / []). |
| `onInputChange` | `(input: string) => void` | — |  | Called on every input text change, both from the user and when the kit resets the text itself (blur, select). Use for server-side search. |
| `filterOption` | `boolean | (input, option) => boolean` | true |  | Client-side filter. false = none (server-side search shows exactly the given options); function = custom. Applied only after the user typed since opening; the pre-filled label of the selected option is not a filter. |
| `onCreate` | `(value: string) => void` | — |  | Called when Enter pressed with custom value (allowCustom only). |
| `renderOption` | `(option, highlighted) => ReactNode` | — |  | Custom option rendering. |
| `notFoundContent` | `ReactNode` | — |  | Custom "no results" content. |
| `footer` | `ReactNode | ((close) => ReactNode)` | — |  | Content below options. Function receives close() to dismiss dropdown. |
| `onOpenChange` | `(open: boolean) => void` | — |  | Called when dropdown opens/closes. |
| `onSelect` | `(value, option) => void` | — |  | Called when an option is selected. |
| `onDeselect` | `(value, option) => void` | — |  | Called when an option is deselected (multiple). |
| `onClear` | `() => void` | — |  | Called when selection is cleared. |
| `onFocus` | `(event) => void` | — |  | Called on focus. |
| `onBlur` | `(event) => void` | — |  | Called on blur. |
| `allowCustom` | `boolean` | false |  | Allow typing arbitrary values. |
| `placeholder` | `string` | — |  | Placeholder text. |
| `label` | `string` | — |  | Label text. |
| `error` | `boolean | string` | — |  | Error state. |
| `disabled` | `boolean` | false |  | Disable input. |
| `loading` | `boolean` | false |  | Show loading spinner instead of the search icon. The input stays editable (use disabled to lock it). |
| `size` | `'sm' | 'md' | 'lg'` | 'md' |  | Size preset. |
| `fullWidth` | `boolean` | false |  | Stretch to the full width of the parent (root display: flex; width: 100%), same as Input. The dropdown matches the field width. |
| `id` | `string` | — |  | id of the native input. Auto-generated. |
| `style` | `CSSProperties` | — |  | Inline styles of the root wrapper. |
| `className` | `string` | — |  | CSS class of the root wrapper. |

## Usage

```tsx
<Combobox
  options={countries}
  value={country}
  onChange={setCountry}
  allowCustom
  onCreate={(val) => addCountry(val)}
  placeholder="Vyberte zemi..."
/>

// Multi-select
<Combobox
  multiple
  options={countries}
  value={selectedCountries}
  onChange={setSelectedCountries}
  placeholder="Vyberte země..."
/>

// Server-side search: no client filter, results may match fields other than label
<Combobox
  options={results}           // { value, label, name, client } - extra fields allowed
  value={op}
  onChange={setOp}
  onInputChange={searchOnServer}
  filterOption={false}
  loading={loading}
  renderOption={(o) => <>{o.value} - {o.name}</>}
/>
```

## Notes

- Opening the dropdown shows all options even when a value is pre-selected (filter resets on open)
- Escape closes only the dropdown when it is inside a Modal / Popover
