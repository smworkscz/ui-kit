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
| `value` | `V | null (multiple: V[])` | — | Yes | Current value. V (string | number) is inferred from options; props are a union on multiple / clearable. |
| `onChange` | `(value: V) => void` | — | Yes | Change callback. With clearable: (value: V | null); with multiple: (value: V[]). |
| `multiple` | `boolean` | false |  | Allow selecting multiple options (renders tags). |
| `clearable` | `boolean` | false |  | Show clear button to reset selection (onChange receives null / []). |
| `onInputChange` | `(input: string, reason: 'input' | 'select' | 'reset' | 'clear') => void` | — |  | Called on every input text change. reason: input = the user typed, select = an option was chosen (single mode), reset = the kit reset the text (blur, outside click, external value change), clear = the clear button. Use for server-side search: filter only on reason === "input". |
| `filterOption` | `boolean | (input, option) => boolean` | true |  | Client-side filter. false = none (server-side search shows exactly the given options); function = custom. Applied only after the user typed since opening; the pre-filled label of the selected option is not a filter. |
| `onCreate` | `(value: string) => void` | — |  | Called when Enter pressed with custom value (allowCustom only). |
| `renderOption` | `(option, highlighted) => ReactNode` | — |  | Custom option rendering. |
| `notFoundContent` | `ReactNode | ((close: () => void) => ReactNode)` | 'Žádné výsledky' |  | Custom "no results" content. A function receives close() to dismiss the dropdown. |
| `footer` | `ReactNode | ((close) => ReactNode)` | — |  | Content below options. Function receives close() to dismiss dropdown. |
| `onOpenChange` | `(open: boolean) => void` | — |  | Called when dropdown opens/closes. |
| `onSelect` | `(value, option) => void` | — |  | Called when an option is selected. |
| `onDeselect` | `(value, option) => void` | — |  | Called when an option is deselected (multiple). |
| `onClear` | `() => void` | — |  | Called when selection is cleared. |
| `onFocus` | `(event) => void` | — |  | Called on focus. |
| `onBlur` | `(event) => void` | — |  | Called on blur. |
| `allowCustom` | `boolean` | false |  | Allow typing arbitrary values. |
| `placeholder` | `string` | 'Hledat…' |  | Placeholder text. |
| `label` | `string` | — |  | Label text. |
| `helperText` | `string` | — |  | Helper text below the field (like Input). Hidden while an error message is shown. |
| `error` | `boolean | string` | — |  | Error state. |
| `disabled` | `boolean` | false |  | Disable input. |
| `loading` | `boolean` | false |  | Show loading spinner instead of the search icon. The input stays editable (use disabled to lock it). |
| `size` | `'xs' | 'sm' | 'md' | 'lg'` | 'md' |  | Size preset (height 28 / 32 / 36 / 40px). |
| `fullWidth` | `boolean` | false |  | Stretch to the full width of the parent (root display: flex; width: 100%), same as Input. The dropdown matches the field width. |
| `id` | `string` | — |  | id of the native input. Auto-generated. |
| `style` | `CSSProperties` | — |  | Inline styles of the root wrapper. |
| `className` | `string` | — |  | CSS class of the root wrapper. |
| `...rest` | `HTMLAttributes<HTMLDivElement>` | — |  | data-*, aria-* and other div attributes pass through to the root wrapper; aria-label (when there is no label) is applied to the native input. |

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
