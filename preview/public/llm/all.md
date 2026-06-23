# SMWORKS UI KIT — LLM Documentation

Package: `@smworks-cz/ui-kit`

Peer dependencies: `react >= 18`, `react-dom >= 18`, `@phosphor-icons/react >= 2.1.0`

Theme: Set `data-theme="dark"` or `data-theme="light"` on `<body>`. Use `useTheme()` hook to read.

Icons: Use `@phosphor-icons/react` with Icon suffix (e.g. `PlusIcon`, `XIcon`).

---

# Forms

# Button

Button for primary actions, secondary operations, and outline variants. Supports icons, loading state, and can render as a link.

**Import:** `import { Button } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `variant` | `'primary' | 'secondary' | 'outline' | 'danger' | 'danger-outline'` | 'primary' |  | Visual style. Danger is filled red (#EF3838); danger-outline is a red outline with red text. |
| `size` | `'sm' | 'md' | 'lg'` | 'md' |  | Size preset. |
| `icon` | `ReactNode` | — |  | Optional icon (SVG or component). |
| `iconPosition` | `'left' | 'right'` | 'left' |  | Icon position relative to text. |
| `loading` | `boolean` | false |  | Shows spinner and disables interaction. |
| `fullWidth` | `boolean` | false |  | Stretches button to full container width. |
| `disabled` | `boolean` | false |  | Disables interaction. |
| `onClick` | `() => void` | — |  | Click callback. Inherited from native HTML attributes. |
| `href` | `string` | — |  | If provided, renders as <a> instead of <button>. |
| `children` | `ReactNode` | — |  | Button text content. |
| `loadingPosition` | `'replace' | 'after-text'` | 'replace' |  | Spinner position during loading. |

## Usage

```tsx
<Button variant="primary" onClick={handleClick}>Save</Button>
<Button variant="outline" icon={<PlusIcon size={16} />}>Add</Button>
<Button loading>Processing...</Button>
<Button href="/about">Link button</Button>
```

## Notes

- Renders as `<a>` when `href` is provided, otherwise `<button>`
- Icon-only mode (square) when no children provided
- Uses `@phosphor-icons/react` for icons

---

# IconButton

Icon-only button with required accessible label. Compact alternative to Button for toolbar actions.

**Import:** `import { IconButton } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `icon` | `ReactNode` | — | Yes | Icon element. |
| `label` | `string` | — | Yes | Accessible aria-label. |
| `variant` | `'default' | 'ghost' | 'outline' | 'danger'` | 'default' |  | Visual style. |
| `size` | `'xs' | 'sm' | 'md' | 'lg'` | 'md' |  | Size preset. |
| `disabled` | `boolean` | false |  | Disables interaction. |
| `loading` | `boolean` | false |  | Shows spinner and disables interaction. |
| `tooltip` | `string` | — |  | Tooltip text on hover. |

## Usage

```tsx
<IconButton icon={<TrashIcon size={16} />} label="Delete" variant="danger" onClick={handleDelete} />
<IconButton icon={<PencilSimpleIcon size={16} />} label="Edit" variant="ghost" />
<IconButton icon={<PlusIcon size={16} />} label="Add" loading />
```

---

# FormField

Wrapper for form controls providing label, helper text, error message, and optional inline layout.

**Import:** `import { FormField } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `label` | `string | ReactNode` | — |  | Field label. |
| `required` | `boolean` | false |  | Show required indicator. |
| `helperText` | `string | ReactNode` | — |  | Helper text below the control. |
| `error` | `string | ReactNode` | — |  | Error message below the control. |
| `inline` | `boolean` | false |  | Inline layout (label beside control). |
| `labelWidth` | `number | string` | '120px' |  | Label width in inline mode. |

## Usage

```tsx
<FormField label="Email" required error="This field is required">
  <Input placeholder="you@example.com" />
</FormField>

<FormField label="Name" inline labelWidth="150px" helperText="Your full name.">
  <Input />
</FormField>
```

---

# Input

Text input with icon support, loading state, validation, clear button, and password toggle.

**Import:** `import { Input } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `label` | `string` | — |  | Label text above the input (uppercase styled). |
| `icon` | `ReactNode` | — |  | Icon inside the field. |
| `iconPosition` | `'left' | 'right'` | 'left' |  | Icon position. |
| `error` | `boolean | string` | false |  | Error state. String displays error message below. |
| `helperText` | `string` | — |  | Helper text below input. |
| `loading` | `boolean` | false |  | Shows spinner, makes read-only. |
| `clearable` | `boolean` | false |  | Shows clear button. |
| `passwordToggle` | `boolean` | — |  | Shows eye icon for password visibility. Auto-enabled for type="password". |
| `size` | `'sm' | 'md' | 'lg'` | 'md' |  | Size preset. |
| `fullWidth` | `boolean` | false |  | Stretches to full width. |
| `disabled` | `boolean` | false |  | Disables input. |

## Usage

```tsx
<Input label="Email" placeholder="you@example.com" />
<Input icon={<MagnifyingGlassIcon size={16} />} placeholder="Search..." />
<Input type="password" label="Password" />
<Input error="This field is required" />
<Input loading clearable />
```

## Notes

- Extends native `<input>` HTML attributes
- Password toggle auto-enabled for type="password"
- Forward ref supported

---

# Select

Dropdown select with search, multi-select, clear, and keyboard navigation.

**Import:** `import { Select } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `label` | `string` | — |  | Label text above the select (uppercase styled). |
| `required` | `boolean` | false |  | Shows a required asterisk on the label (parity with Input/FormField). |
| `options` | `SelectOption[]` | — | Yes | Array of { value: string; label?: string; disabled?: boolean }. |
| `value` | `string | string[] | null` | — |  | Current value (string for single, array for multiple). |
| `onChange` | `(value: any) => void` | — |  | Change callback. |
| `multiple` | `boolean` | false |  | Enable multi-select. |
| `searchable` | `boolean` | false |  | Show search/filter input in dropdown. |
| `clearable` | `boolean` | false |  | Show clear button. |
| `disabled` | `boolean` | false |  | Disable select. |
| `loading` | `boolean` | false |  | Show spinner instead of chevron. |
| `error` | `boolean | string` | — |  | Error state or message. |
| `placeholder` | `string` | 'Vyberte…' |  | Placeholder text. |
| `onSearch` | `(query: string) => Promise<SelectOption[]>` | — |  | Async server-side search. |
| `creatable` | `boolean` | false |  | Allow creating new values. |
| `onCreateOption` | `(label: string) => void` | — |  | Called when creating new value. |
| `chipDisplay` | `'inline' | 'count'` | 'inline' |  | How to display selected items in multiple mode. |
| `renderOption` | `(option, selected) => ReactNode` | — |  | Custom option rendering. |
| `renderValue` | `(option) => ReactNode` | — |  | Custom selected value rendering. |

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
```

## Notes

- Portal-based dropdown for proper stacking
- Keyboard navigation (arrows, enter, escape)
- Multi-select shows tags for selected values

---

# DatePicker

Date picker with calendar popup. Supports single and range mode with optional time selection, presets, and disabled dates.

**Import:** `import { DatePicker } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `mode` | `'single' | 'range'` | 'single' |  | Selection mode. |
| `showTime` | `boolean` | false |  | Add time selection (hours 0-23, minutes 0-59; type freely or use arrow keys). |
| `open` | `boolean` | — |  | Controlled open state of the calendar popover. When set, parent controls open via onOpenChange. |
| `defaultOpen` | `boolean` | false |  | Initial open state for uncontrolled usage. |
| `onOpenChange` | `(open: boolean) => void` | — |  | Called when the popover requests open/close. |
| `value` | `Date | null | [Date, Date]` | — |  | Current value. |
| `onChange` | `(value: any) => void` | — |  | Change callback. |
| `label` | `string` | — |  | Label text. |
| `error` | `boolean | string` | — |  | Error state. |
| `disabled` | `boolean` | false |  | Disable interaction. |
| `clearable` | `boolean` | false |  | Clear button. |
| `size` | `'sm' | 'md' | 'lg'` | 'md' |  | Size preset. |
| `minDate` | `Date` | — |  | Minimum allowed date. |
| `maxDate` | `Date` | — |  | Maximum allowed date. |
| `presets` | `Array<{ label, value }>` | — |  | Quick-select date presets shown in the calendar. |
| `presetsLabel` | `string` | 'Rychlý výběr' |  | Header text for presets section. |
| `disabledDates` | `(date: Date) => boolean` | — |  | Function to disable specific dates in the calendar. |

## Usage

```tsx
<DatePicker label="Date" value={date} onChange={setDate} />
<DatePicker mode="range" value={[start, end]} onChange={setRange} />
<DatePicker showTime label="Date & Time" />
```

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

## Usage

```tsx
<Checkbox label="I agree" checked={agreed} onChange={setAgreed} />
<Checkbox indeterminate label="Select all" />
```

---

# RadioGroup

Radio button group for selecting one option from a list.

**Import:** `import { RadioGroup } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `value` | `string` | — |  | Currently selected value. |
| `onChange` | `(value: string) => void` | — |  | Change callback. |
| `options` | `{ value: string; label: string; disabled?: boolean }[]` | — | Yes | List of options. |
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
    { value: 'push', label: 'Push' },
  ]}
  value={method}
  onChange={setMethod}
/>
```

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

## Usage

```tsx
<Switch label="Dark mode" checked={dark} onChange={setDark} />
```

---

# Textarea

Multi-line text input with character counter, auto-height, and resize options.

**Import:** `import { Textarea } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `label` | `string` | — |  | Label text. |
| `error` | `boolean | string` | — |  | Error state. |
| `helperText` | `string` | — |  | Helper text below. |
| `size` | `'sm' | 'md' | 'lg'` | 'md' |  | Size preset. |
| `rows` | `number` | 4 |  | Visible rows. |
| `maxLength` | `number` | — |  | Max characters (shows counter). |
| `resize` | `'none' | 'vertical' | 'both'` | 'vertical' |  | Resize mode. |
| `autoHeight` | `boolean` | false |  | Auto-grow to fit content. |
| `minRows` | `number` | 1 |  | Min rows (with autoHeight). |
| `maxRows` | `number` | — |  | Max rows before scrolling (with autoHeight). |

## Usage

```tsx
<Textarea label="Description" placeholder="Write..." maxLength={500} />
<Textarea autoHeight minRows={2} maxRows={10} />
```

---

# Slider

Range slider for selecting numeric values. Supports range mode.

**Import:** `import { Slider } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `value` | `number | [number, number]` | — | Yes | Current value. |
| `onChange` | `(value) => void` | — |  | Change callback. |
| `min` | `number` | 0 |  | Minimum value. |
| `max` | `number` | 100 |  | Maximum value. |
| `step` | `number` | 1 |  | Step size. |
| `label` | `string` | — |  | Label text. |
| `showValue` | `boolean` | false |  | Show current value. |
| `range` | `boolean` | false |  | Range mode (min-max). |
| `size` | `'sm' | 'md' | 'lg'` | 'md' |  | Size preset. |

## Usage

```tsx
<Slider value={50} onChange={setValue} label="Volume" showValue />
<Slider value={[20, 80]} onChange={setRange} range />
```

---

# FileUpload

File upload with drag & drop zone, compact input-style, or primary button variant.

**Import:** `import { FileUpload } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `variant` | `'dropzone' | 'button'` | 'dropzone' |  | Visual variant — large zone or compact button. |
| `buttonStyle` | `'default' | 'primary'` | 'default' |  | Button variant style — neutral input or primary orange button. |
| `showFileList` | `boolean` | true |  | Show uploaded file list below component. |
| `value` | `File[]` | — |  | Controlled file list. Pass [] to hide files (e.g. after processing upload elsewhere). |
| `onFiles` | `(files: File[]) => void` | — |  | Callback with selected files. |
| `accept` | `string` | — |  | Allowed file types (e.g. 'image/*,.pdf'). |
| `multiple` | `boolean` | false |  | Allow multiple files. |
| `maxSize` | `number` | — |  | Max file size in bytes. |
| `disabled` | `boolean` | false |  | Disable upload. |
| `label` | `string` | — |  | Label text. |
| `error` | `boolean | string` | — |  | Error state. |

## Usage

```tsx
<FileUpload label="Documents" accept="image/*,.pdf" multiple onFiles={handleFiles} />
<FileUpload variant="button" label="Avatar" accept="image/*" />
<FileUpload variant="button" buttonStyle="primary" label="Upload" showFileList={false} />

// Controlled — grab file immediately, don't show filename
<FileUpload value={[]} onFiles={(files) => handleUpload(files)} />
```

---

# SegmentedControl

Segmented toggle for choosing between a few options. Animated sliding indicator.

**Import:** `import { SegmentedControl } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `data` | `(string | { value, label?, icon?, disabled? })[]` | — | Yes | Segment data. Can have icon, label, or both. |
| `value` | `string` | — | Yes | Currently selected value. |
| `onChange` | `(value: string) => void` | — | Yes | Change callback. |
| `size` | `'sm' | 'md' | 'lg'` | 'md' |  | Size preset. |
| `fullWidth` | `boolean` | false |  | Stretch to container width. |
| `orientation` | `'horizontal' | 'vertical'` | 'horizontal' |  | Orientation. |
| `disabled` | `boolean` | false |  | Disable all segments. |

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

---

# PhoneInput

Phone number input with country code selector, flag emojis, and search.

**Import:** `import { PhoneInput } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `value` | `string` | — |  | Full international number e.g. "+420123456789". |
| `onChange` | `(value: string) => void` | — |  | Change callback with full number. |
| `defaultCountry` | `string` | 'CZ' |  | Default country ISO code. |
| `countries` | `Country[]` | — |  | Custom country list ({ code, name, dialCode, flag }). |
| `label` | `string` | — |  | Label text. |
| `error` | `boolean | string` | — |  | Error state. |
| `size` | `'sm' | 'md' | 'lg'` | 'md' |  | Size preset. |
| `disabled` | `boolean` | false |  | Disable input. |

## Usage

```tsx
<PhoneInput value={phone} onChange={setPhone} defaultCountry="CZ" label="Phone" />
```

---

# ImageCropper

Canvas-based image crop tool with drag, resize, aspect ratio lock, and circle mode.

**Import:** `import { ImageCropper } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `src` | `string | File` | — | Yes | Image source URL or File object. |
| `onCrop` | `(result: Blob) => void` | — | Yes | Callback with cropped Blob. |
| `onCancel` | `() => void` | — |  | Cancel callback. |
| `aspectRatio` | `number` | — |  | Width/height ratio. Undefined = freeform. |
| `minWidth` | `number` | 50 |  | Minimum crop width px. |
| `minHeight` | `number` | 50 |  | Minimum crop height px. |
| `shape` | `'rect' | 'circle'` | 'rect' |  | Crop shape. Circle forces 1:1. |

## Usage

```tsx
<ImageCropper
  src={file}
  aspectRatio={1}
  shape="circle"
  onCrop={(blob) => uploadAvatar(blob)}
  onCancel={() => setShowCropper(false)}
/>
```

## Notes

- File src auto-creates/revokes object URL
- Circle shape forces aspectRatio=1
- Supports touch drag on mobile

---

# NumberInput

Numeric input with +/- buttons, min/max clamping, step, prefix/suffix. Compact variant with stacked chevrons.

**Import:** `import { NumberInput } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `value` | `number` | — | Yes | Current value. |
| `onChange` | `(value: number) => void` | — | Yes | Change callback. |
| `variant` | `'default' | 'compact'` | 'default' |  | Default: side buttons. Compact: stacked chevrons on right. |
| `min` | `number` | — |  | Minimum value. |
| `max` | `number` | — |  | Maximum value. |
| `step` | `number` | 1 |  | Increment/decrement step. |
| `label` | `string` | — |  | Label text. |
| `prefix` | `string` | — |  | Text before value (e.g. "$"). |
| `suffix` | `string` | — |  | Text after value (e.g. "kg"). |
| `error` | `boolean | string` | — |  | Error state. |
| `disabled` | `boolean` | false |  | Disable input. |
| `size` | `'sm' | 'md' | 'lg'` | 'md' |  | Size preset. |
| `fullWidth` | `boolean` | false |  | Stretch to full container width (parity with Input/Button). |

## Usage

```tsx
<NumberInput value={qty} onChange={setQty} min={0} max={100} label="Množství" />
<NumberInput variant="compact" value={count} onChange={setCount} suffix="ks" />
<NumberInput value={qty} onChange={setQty} fullWidth />
```

## Notes

- Hold +/- button for continuous increment
- Value is clamped to min/max on change

---

# Combobox

Input with autocomplete dropdown. Type to filter, select from options or enter custom values.

**Import:** `import { Combobox } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `options` | `{ value: string; label?: string }[]` | — | Yes | Available options. |
| `value` | `string | string[]` | — | Yes | Current value. string[] when multiple. |
| `onChange` | `(value: any) => void` | — | Yes | Change callback. Returns string[] when multiple. |
| `multiple` | `boolean` | false |  | Allow selecting multiple options (renders tags). |
| `clearable` | `boolean` | false |  | Show clear button to reset selection. |
| `onInputChange` | `(input: string) => void` | — |  | Callback for input text changes (for async filtering). |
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
| `loading` | `boolean` | false |  | Show loading spinner. |
| `size` | `'sm' | 'md' | 'lg'` | 'md' |  | Size preset. |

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
```

---

# ColorPicker

Color picker with swatch, hex input, and preset color palette.

**Import:** `import { ColorPicker } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `value` | `string` | — | Yes | Current hex color. |
| `onChange` | `(color: string) => void` | — | Yes | Change callback. |
| `presets` | `string[]` | — |  | Preset color palette. |
| `label` | `string` | — |  | Label text. |
| `disabled` | `boolean` | false |  | Disable picker. |

## Usage

```tsx
<ColorPicker value={color} onChange={setColor} label="Brand color" />
```

---

# Rating

Star rating input with hover preview.

**Import:** `import { Rating } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `value` | `number` | — | Yes | Current rating. |
| `onChange` | `(value: number) => void` | — |  | Change callback. |
| `max` | `number` | 5 |  | Maximum stars. |
| `size` | `'sm' | 'md' | 'lg'` | 'md' |  | Size preset. |
| `readOnly` | `boolean` | false |  | Display only, no interaction. |
| `label` | `string` | — |  | Label text. |

## Usage

```tsx
<Rating value={rating} onChange={setRating} max={5} />
<Rating value={4.5} readOnly />
```

---

# OTPInput

One-time password input with individual digit boxes. Supports paste, auto-advance, and separators.

**Import:** `import { OTPInput } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `length` | `number` | 6 |  | Number of digit boxes. |
| `value` | `string` | — | Yes | Current OTP string. |
| `onChange` | `(value: string) => void` | — | Yes | Change callback. |
| `separatorAfter` | `number` | — |  | Insert separator after every N digits. |
| `separator` | `ReactNode` | '-' |  | Separator content. |
| `error` | `boolean | string` | — |  | Error state. |
| `disabled` | `boolean` | false |  | Disable input. |
| `autoFocus` | `boolean` | false |  | Auto-focus first box. |
| `label` | `string` | — |  | Label text. |

## Usage

```tsx
<OTPInput value={otp} onChange={setOtp} length={6} separatorAfter={3} />
```

## Notes

- Auto-advances to next box on input
- Backspace moves to previous box
- Paste fills all boxes

---

# Data Display

# Table

Data table with sorting, loading state, custom cell rendering, clickable rows, and row actions.

**Import:** `import { Table } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `columns` | `TableColumn[]` | — | Yes | Column definitions: { key, header, sortable?, width?, render? }. |
| `data` | `any[]` | — | Yes | Data rows. |
| `loading` | `boolean` | false |  | Show skeleton rows. |
| `emptyText` | `string` | 'Žádná data' |  | Empty state text. |
| `onSort` | `(key, direction) => void` | — |  | Sort callback. |
| `striped` | `boolean` | false |  | Alternating row colors. |
| `hoverable` | `boolean` | true |  | Row hover highlight. |
| `onRowClick` | `(row, index) => void` | — |  | Row click callback. |
| `rowActions` | `(row) => ReactNode` | — |  | Render action buttons for each row. |

## Usage

```tsx
<Table
  columns={[
    { key: 'name', header: 'Name', sortable: true },
    { key: 'role', header: 'Role' },
    { key: 'status', header: 'Status', render: (val) => <Badge label={val} /> },
  ]}
  data={users}
  onSort={(key, dir) => sort(key, dir)}
/>
```

---

# Card

Content card for grouping related information.

**Import:** `import { Card } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `title` | `string` | — |  | Card heading. |
| `subtitle` | `string` | — |  | Secondary subheading. |
| `header` | `ReactNode` | — |  | Custom header (overrides title/subtitle). |
| `footer` | `ReactNode` | — |  | Footer content (separated by divider). |
| `children` | `ReactNode` | — |  | Card body. |
| `hoverable` | `boolean` | false |  | Lift on hover. |
| `bordered` | `boolean` | true |  | Show border. |
| `padding` | `'none' | 'sm' | 'md' | 'lg'` | 'md' |  | Inner spacing. |

## Usage

```tsx
<Card title="Project" subtitle="Details" footer={<Button>Save</Button>}>
  <p>Card body content</p>
</Card>
```

---

# Accordion / AccordionItem

Collapsible content sections.

**Import:** `import { Accordion } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `multiple` | `boolean` | false |  | Allow multiple open items (Accordion). |
| `title` | `string` | — | Yes | Item title (AccordionItem). |
| `children` | `ReactNode` | — | Yes | Item content (AccordionItem). |
| `defaultOpen` | `boolean` | false |  | Start expanded (AccordionItem). |
| `disabled` | `boolean` | false |  | Disable toggle (AccordionItem). |

## Usage

```tsx
<Accordion>
  <AccordionItem title="Section 1">Content 1</AccordionItem>
  <AccordionItem title="Section 2" defaultOpen>Content 2</AccordionItem>
</Accordion>
```

---

# Tabs / Tab / TabPanel

Tabbed content switcher with underline and pills variants.

**Import:** `import { Tabs } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `value` | `string` | — | Yes | Active tab value (Tabs). |
| `onChange` | `(value: string) => void` | — | Yes | Tab change callback (Tabs). |
| `variant` | `'underline' | 'pills'` | 'underline' |  | Tab style (Tabs). |
| `size` | `'sm' | 'md' | 'lg'` | 'md' |  | Size (Tabs). |
| `fullWidth` | `boolean` | false |  | Stretch tabs (Tabs). |

## Usage

```tsx
<Tabs value={tab} onChange={setTab}>
  <Tab value="general" label="General" />
  <Tab value="settings" label="Settings" />
  <TabPanel value="general">General content</TabPanel>
  <TabPanel value="settings">Settings content</TabPanel>
</Tabs>
```

---

# Tooltip

Hover tooltip bubble.

**Import:** `import { Tooltip } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `content` | `string | ReactNode` | — | Yes | Tooltip content. |
| `children` | `ReactElement` | — | Yes | Trigger element. |
| `position` | `'top' | 'bottom' | 'left' | 'right'` | 'top' |  | Position. |
| `delay` | `number` | 0 |  | Show delay in ms. |
| `mode` | `'anchor' | 'cursor'` | 'anchor' |  | Positioning mode. cursor follows mouse. |
| `autoFlip` | `boolean` | true |  | Auto-flip when tooltip exits viewport. |
| `offset` | `[number, number]` | [0, 0] |  | Offset from trigger/cursor in px. |
| `openDelay` | `number` | — |  | Open delay in ms. Overrides delay. |
| `closeDelay` | `number` | 0 |  | Close delay in ms for hover-out grace. |

## Usage

```tsx
<Tooltip content="Delete this item" position="top">
  <Button variant="outline">Delete</Button>
</Tooltip>
```

---

# Popover

Floating panel with arbitrary content, triggered by click or hover.

**Import:** `import { Popover } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `content` | `ReactNode` | — | Yes | Popover content. |
| `children` | `ReactElement` | — | Yes | Trigger element. |
| `position` | `'top' | 'bottom' | 'left' | 'right'` | 'bottom' |  | Position. |
| `trigger` | `'click' | 'hover'` | 'click' |  | Trigger type. |

## Usage

```tsx
<Popover content={<div>Popover content here</div>} trigger="click">
  <Button>Open popover</Button>
</Popover>
```

---

# Skeleton

Loading placeholder with shimmer animation.

**Import:** `import { Skeleton } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `variant` | `'text' | 'circle' | 'rect'` | 'text' |  | Shape. |
| `width` | `number | string` | '100%' |  | Width. |
| `height` | `number | string` | — |  | Height. |
| `lines` | `number` | 1 |  | Number of lines (text variant). |
| `animate` | `boolean` | true |  | Shimmer animation. |

## Usage

```tsx
<Skeleton variant="text" lines={3} />
<Skeleton variant="circle" width={48} height={48} />
<Skeleton variant="rect" width="100%" height={200} />
```

---

# EmptyState

Empty state with icon, title, description, and optional action.

**Import:** `import { EmptyState } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `title` | `string` | — |  | Main heading. |
| `description` | `string` | — |  | Description text. |
| `icon` | `ReactNode` | — |  | Illustration icon. |
| `action` | `ReactNode` | — |  | Action button. |
| `preset` | `'no-data' | 'no-results' | 'no-permission' | 'error' | 'coming-soon'` | — |  | Preset with default icon, title, description. |
| `size` | `'sm' | 'md' | 'lg'` | 'md' |  | Size preset. |

## Usage

```tsx
<EmptyState
  icon={<TrayIcon size={48} />}
  title="No data"
  description="Nothing here yet."
  action={<Button>Add item</Button>}
/>
```

---

# Stat

Statistical value display with trend indicator. Supports loading, clickable, and helper text.

**Import:** `import { Stat } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `label` | `string` | — | Yes | Stat label. |
| `value` | `string | number` | — | Yes | Main value. |
| `change` | `number` | — |  | Percentage change. |
| `changeLabel` | `string` | — |  | Change description text. |
| `trend` | `'up' | 'down' | 'neutral'` | 'neutral' |  | Trend direction. |
| `icon` | `ReactNode` | — |  | Icon. |
| `loading` | `boolean` | false |  | Show skeleton placeholder. |
| `onClick` | `() => void` | — |  | Click callback — stat behaves as a button. |
| `helper` | `string | ReactNode` | — |  | Helper text below the value. |

## Usage

```tsx
<Stat label="Revenue" value="€52,400" change={8.2} trend="up" />
<Stat label="Users" value="1,234" loading />
<Stat label="Orders" value="89" onClick={() => navigate('/orders')} />
```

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

---

# AvatarStack

Grouped avatars with overlap and automatic +N overflow indicator.

**Import:** `import { AvatarStack } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `children` | `ReactNode` | — | Yes | Avatar components as children. |
| `max` | `number` | 3 |  | Maximum visible avatars. Rest shown as +N. |
| `size` | `'2xs' | 'xs' | 'sm' | 'md' | 'lg'` | 'sm' |  | Size of all avatars in the stack. |
| `spacing` | `'tight' | 'normal' | 'loose'` | 'normal' |  | Overlap spacing between avatars. |
| `direction` | `'ltr' | 'rtl'` | 'ltr' |  | Overlap direction. |
| `overflowTooltip` | `string | ((count) => string)` | — |  | Tooltip for +N indicator. |

## Usage

```tsx
<AvatarStack max={3} size="sm">
  <Avatar initials="JN" />
  <Avatar initials="PD" />
  <Avatar initials="KS" />
  <Avatar initials="MC" />
  <Avatar initials="TH" />
</AvatarStack>
```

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

---

# Calendar

Calendar with compact (date-picker with event dots) and full-size (month grid with spanning event bars) modes.

**Import:** `import { Calendar } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `value` | `Date | null` | — |  | Selected date. |
| `onChange` | `(date: Date) => void` | — |  | Date select callback. |
| `view` | `'month' | 'week'` | 'month' |  | Calendar view (compact mode only). |
| `fullSize` | `boolean` | false |  | Full-size mode with event bars instead of dots. |
| `events` | `CalendarEvent[]` | — |  | Events: { date, endDate?, title, color?, textColor?, emoji? }. |
| `onEventClick` | `(event: CalendarEvent) => void` | — |  | Event click callback (fullSize). |
| `firstDay` | `0 | 1` | 1 |  | First day of week (0=Sun, 1=Mon). |
| `locale` | `'cs' | 'en'` | 'cs' |  | Language for labels. |
| `maxEventsPerDay` | `number` | 3 |  | Max visible events per cell (fullSize). |
| `initialDate` | `Date` | — |  | Initial navigation date. |
| `minDate` | `Date` | — |  | Minimum selectable date. |
| `maxDate` | `Date` | — |  | Maximum selectable date. |

## Usage

```tsx
// Compact
<Calendar value={date} onChange={setDate} events={events} />

// Full-size with event bars
<Calendar fullSize events={events} onEventClick={(ev) => console.log(ev)} />
```

## Notes

- fullSize shows colored bars that span multiple days via endDate
- Compact mode shows event dots (original behavior)
- Multi-day events span across columns in full-size mode
- Events beyond maxEventsPerDay show "+N" indicator

---

# Timeline

Vertical or horizontal timeline with dots/icons and connecting line.

**Import:** `import { Timeline } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `items` | `TimelineItem[]` | — | Yes | Items: { title, description?, date?, icon?, color? }. |
| `orientation` | `'vertical' | 'horizontal'` | 'vertical' |  | Timeline orientation. |

## Usage

```tsx
<Timeline items={[
  { title: 'Created', date: '10:00', description: 'Order placed.' },
  { title: 'Shipped', date: '14:30', color: '#00A205' },
  { title: 'Delivered', date: '18:45' },
]} />
```

---

# DataList

Key-value pair list for detail views. Supports multi-column grid and striped rows.

**Import:** `import { DataList } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `items` | `{ label: string; value: ReactNode }[]` | — | Yes | Key-value pairs. |
| `columns` | `number` | 1 |  | Number of columns. |
| `striped` | `boolean` | false |  | Striped row backgrounds. |

## Usage

```tsx
<DataList items={[
  { label: 'Name', value: 'John Doe' },
  { label: 'Email', value: 'john@example.com' },
  { label: 'Role', value: <Badge label="Admin" /> },
]} columns={2} />
```

---

# Tree

Tree view with expand/collapse, selection, and custom icons.

**Import:** `import { Tree } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `data` | `TreeNode[]` | — | Yes | Tree data: { id, label, icon?, children? }. |
| `onSelect` | `(node: TreeNode) => void` | — |  | Node select callback. |
| `selectedId` | `string` | — |  | Currently selected node ID. |
| `defaultExpanded` | `string[]` | — |  | Initially expanded node IDs. |

## Usage

```tsx
<Tree
  data={[
    { id: 'src', label: 'src', children: [
      { id: 'index', label: 'index.ts' },
    ]},
  ]}
  selectedId={selected}
  onSelect={(node) => setSelected(node.id)}
  defaultExpanded={['src']}
/>
```

---

# DataGrid

Advanced table with row selection, sticky header, and custom cell rendering.

**Import:** `import { DataGrid } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `columns` | `DataGridColumn[]` | — | Yes | Column defs with optional align, minWidth. |
| `data` | `any[]` | — | Yes | Row data. |
| `selectable` | `boolean` | false |  | Show row checkboxes. |
| `onSelectionChange` | `(ids: string[]) => void` | — |  | Selection change callback. |
| `loading` | `boolean` | false |  | Show skeleton rows. |
| `stickyHeader` | `boolean` | false |  | Sticky table header. |
| `rowKey` | `string` | 'id' |  | Key for row identification. |
| `onRowClick` | `(row: any) => void` | — |  | Row click callback. |

## Usage

```tsx
<DataGrid
  columns={[
    { key: 'name', header: 'Name', sortable: true },
    { key: 'status', header: 'Status', align: 'center' },
  ]}
  data={users}
  selectable
  stickyHeader
/>
```

---

# MobileDataCard

Mobile-friendly card-based data display. Each row becomes a card with label:value pairs. Combines Table sorting and DataGrid selection.

**Import:** `import { MobileDataCard } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `columns` | `MobileDataCardColumn[]` | — | Yes | Column defs: { key, header, render?, hidden?, primary?, sortable? }. |
| `data` | `any[]` | — | Yes | Row data. |
| `primaryKey` | `string` | — |  | Key for card title. Alternative to primary on column. |
| `rowKey` | `string` | 'id' |  | Row identifier key. |
| `selectable` | `boolean` | false |  | Enable card checkboxes. |
| `selectedIds` | `string[]` | — |  | Controlled selected IDs. |
| `onSelectionChange` | `(ids: string[]) => void` | — |  | Selection change callback. |
| `onCardClick` | `(row: any) => void` | — |  | Card click callback. |
| `onSort` | `(key, dir) => void` | — |  | Sort callback. |
| `sortKey` | `string` | — |  | Active sort column. |
| `sortDirection` | `'asc' | 'desc'` | — |  | Sort direction. |
| `loading` | `boolean` | false |  | Show skeleton cards. |
| `cardActions` | `(row, index) => ReactNode` | — |  | Render action buttons in card footer. |
| `emptyText` | `string` | 'Žádná data' |  | Empty state text. |
| `gap` | `number` | 12 |  | Gap between cards in px. |

## Usage

```tsx
<MobileDataCard
  columns={[
    { key: 'name', header: 'Name', primary: true, sortable: true },
    { key: 'email', header: 'Email' },
    { key: 'role', header: 'Role' },
  ]}
  data={users}
  selectable
  onCardClick={(row) => openDetail(row)}
  cardActions={(row) => <Button size="sm" onClick={() => edit(row)}>Edit</Button>}
/>
```

## Notes

- Mark one column as primary to show it as the card title
- Same render(value, row, index) signature as Table/DataGrid columns
- Sort chips appear above cards for sortable columns
- cardActions renders a footer with action buttons per card

---

# StatusBadge

Status dot indicator with optional label and pulse animation. Supports custom statuses.

**Import:** `import { StatusBadge } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `status` | `'online' | 'offline' | 'away' | 'busy' | string` | — | Yes | Status type. Custom strings use color prop. |
| `color` | `string` | — |  | Override dot color for custom statuses. |
| `label` | `string` | — |  | Text label next to dot. |
| `size` | `'sm' | 'md' | 'lg'` | 'md' |  | Size preset. |
| `pulse` | `boolean` | false |  | Pulsing animation on any status. |

## Usage

```tsx
<StatusBadge status="online" label="Online" pulse />
<StatusBadge status="custom" color="#8B5CF6" label="In review" />
```

---

# Charts

# LineChart / AreaChart

Dependency-free SVG line & area chart. Multiple series, smooth/linear curve, grid, axes, hover tooltip with crosshair, legend, draw-in animation. Responsive to container width.

**Import:** `import { LineChart } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `series` | `ChartSeries[]` | — | Yes | Series: { name, data: number[], color? }, data aligned to categories. |
| `categories` | `string[]` | — | Yes | X-axis labels. |
| `height` | `number` | 260 |  | Chart height in px. |
| `width` | `number` | — |  | Explicit width; omit for responsive (fills container). |
| `area` | `boolean` | false |  | Fill under the line (AreaChart sets true). |
| `curve` | `'smooth' | 'linear'` | 'smooth' |  | Line interpolation. |
| `showDots` | `boolean` | true |  | Point markers. |
| `showGrid` | `boolean` | true |  | Horizontal grid lines. |
| `showXAxis / showYAxis` | `boolean` | true |  | Axis labels. |
| `showTooltip` | `boolean` | true |  | Hover tooltip + crosshair. |
| `legend` | `'top' | 'bottom' | 'none'` | — |  | Legend position. Default 'top' when >1 series. |
| `yDomain` | `[number, number]` | — |  | Fixed y range; default auto (nice, includes 0). |
| `strokeWidth` | `number` | 2 |  | Line thickness. |
| `fillOpacity` | `number` | 0.15 |  | Area fill opacity. |
| `animate` | `boolean` | true |  | Draw-in animation on mount. |
| `valueFormat` | `(value: number) => string` | — |  | Format axis/tooltip numbers. |
| `onPointClick` | `(info) => void` | — |  | info: { category, categoryIndex, series, value }. |

## Usage

```tsx
<LineChart
  categories={['Po', 'Út', 'St', 'Čt', 'Pá']}
  series={[{ name: 'Návštěvy', data: [120, 200, 150, 80, 170] }]}
/>

<AreaChart categories={months} series={[{ name: 'Tržby', data: revenue }]} />

// Multi-series
<LineChart categories={days} series={[
  { name: 'Web', data: webData },
  { name: 'App', data: appData },
]} />
```

## Notes

- LineChart and AreaChart share an implementation (AreaChart = area default)
- Default series palette starts at brand #FC4F00; override per series with color
- data is aligned 1:1 with categories

---

# BarChart

Dependency-free SVG bar chart. Vertical/horizontal, grouped/stacked, grid, axes, hover tooltip, legend, grow-in animation. Responsive to container width.

**Import:** `import { BarChart } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `series` | `ChartSeries[]` | — | Yes | Series: { name, data: number[], color? }, data aligned to categories. |
| `categories` | `string[]` | — | Yes | Category labels. |
| `height` | `number` | 260 |  | Chart height in px. |
| `width` | `number` | — |  | Explicit width; omit for responsive. |
| `orientation` | `'vertical' | 'horizontal'` | 'vertical' |  | Bar direction. |
| `stacked` | `boolean` | false |  | Stack series instead of grouping. |
| `showGrid` | `boolean` | true |  | Grid on the value axis. |
| `showCategoryAxis / showValueAxis` | `boolean` | true |  | Axis labels. |
| `showTooltip` | `boolean` | true |  | Hover tooltip. |
| `showValues` | `boolean` | false |  | Value on top of bars (single series, non-stacked). |
| `legend` | `'top' | 'bottom' | 'none'` | — |  | Legend position. Default 'top' when >1 series. |
| `valueDomain` | `[number, number]` | — |  | Fixed value range; default auto (includes 0). |
| `barRadius` | `number` | 4 |  | Bar corner radius. |
| `maxBarSize` | `number` | — |  | Max bar (group) thickness in px. |
| `animate` | `boolean` | true |  | Grow-in animation. |
| `valueFormat` | `(value: number) => string` | — |  | Format numbers. |
| `onBarClick` | `(info) => void` | — |  | info: { category, categoryIndex, series, value }. |

## Usage

```tsx
<BarChart
  categories={['Q1', 'Q2', 'Q3', 'Q4']}
  series={[{ name: 'Tržby', data: [120, 200, 150, 280] }]}
/>

// Stacked
<BarChart stacked categories={days} series={[
  { name: 'Web', data: [10, 20, 15] },
  { name: 'App', data: [5, 8, 12] },
]} />

// Horizontal
<BarChart orientation="horizontal" categories={cities} series={[{ name: 'Počet', data }]} />
```

---

# PieChart / DonutChart

Dependency-free SVG pie & donut chart. Hover highlight with slice offset, optional percentage labels, legend, donut center content, draw-in animation.

**Import:** `import { PieChart } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `data` | `PieDatum[]` | — | Yes | Slices: { label, value, color? }. value >= 0. |
| `size` | `number` | 220 |  | Diameter in px. |
| `innerRatio` | `number` | 0 / 0.6 |  | Inner radius as fraction of outer (0 = pie; DonutChart defaults 0.6). |
| `legend` | `'right' | 'bottom' | 'none'` | 'right' |  | Legend position. |
| `showLabels` | `boolean` | false |  | Percentage labels on slices. |
| `showTooltip` | `boolean` | true |  | Hover tooltip. |
| `padAngle` | `number` | 0 |  | Gap between slices in degrees. |
| `centerLabel` | `ReactNode` | — |  | Content in the donut center (innerRatio > 0). |
| `animate` | `boolean` | true |  | Draw-in animation. |
| `valueFormat` | `(value: number) => string` | — |  | Format numbers. |
| `onSliceClick` | `(info) => void` | — |  | info: { label, value, index, percent }. |

## Usage

```tsx
<PieChart data={[
  { label: 'Chrome', value: 64 },
  { label: 'Safari', value: 19 },
  { label: 'Firefox', value: 9 },
]} />

<DonutChart data={browsers} centerLabel={<strong>92%</strong>} />
```

## Notes

- PieChart and DonutChart share an implementation (donut = innerRatio 0.6)
- Values < 5% skip their on-slice label
- Percentages computed from the sum of values

---

# Sparkline

Tiny axis-less chart for embedding in Stat cards, tables, and rows. Line, area, or bar. Scales to the data (not forced to 0).

**Import:** `import { Sparkline } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `data` | `number[]` | — | Yes | Data points. |
| `width` | `number` | 100 |  | Width in px. |
| `height` | `number` | 32 |  | Height in px. |
| `type` | `'line' | 'area' | 'bar'` | 'line' |  | Visual type. |
| `color` | `string` | #FC4F00 |  | Line/bar/fill color. |
| `curve` | `'smooth' | 'linear'` | 'smooth' |  | Interpolation (line/area). |
| `strokeWidth` | `number` | 1.5 |  | Line thickness. |
| `fillOpacity` | `number` | 0.18 |  | Area fill opacity. |
| `showLastDot` | `boolean` | false |  | Highlight the last point. |
| `animate` | `boolean` | true |  | Draw-in animation. |

## Usage

```tsx
<Sparkline data={[3, 7, 4, 9, 6, 11, 8]} />
<Sparkline type="area" color="#00A205" data={trend} showLastDot />
<Sparkline type="bar" data={[4, 8, 6, 10, 7]} />
```

---

# Navigation

# Modal

Modal dialog with overlay, focus trap, and glass effect.

**Import:** `import { Modal } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `open` | `boolean` | — | Yes | Controls visibility. |
| `onClose` | `() => void` | — | Yes | Close callback. |
| `title` | `string | ReactNode` | — |  | Header title. |
| `titleSlot` | `ReactNode` | — |  | Alternative slot for custom header. |
| `children` | `ReactNode` | — | Yes | Body content. |
| `footer` | `ReactNode` | — |  | Footer content (buttons). |
| `size` | `'sm' | 'md' | 'lg' | 'xl' | 'fullscreen'` | 'md' |  | Size preset. xl is large but not fullscreen (1080px / 90vh). |
| `width` | `number | string` | — |  | Explicit width. Overrides size. |
| `maxHeight` | `number | string` | — |  | Explicit max height of the card; body scrolls beyond it. Overrides size height. |
| `zIndex` | `number` | — |  | Override overlay z-index (default reads CSS var --sm-ui-z-overlay, fallback 99998). |
| `dismissable` | `boolean` | true |  | Allow closing via overlay/ESC/close button. |
| `showHeaderDivider` | `boolean` | true |  | Show divider line under header. |
| `closeOnOverlay` | `boolean` | true |  | Close on overlay click. |
| `closeOnEscape` | `boolean` | true |  | Close on Escape key. |
| `showClose` | `boolean` | true |  | Show close button (×). |

## Usage

```tsx
const [open, setOpen] = useState(false);

<Button onClick={() => setOpen(true)}>Open</Button>
<Modal open={open} onClose={() => setOpen(false)} title="Confirm">
  <p>Are you sure?</p>
</Modal>
```

## Notes

- Renders via React portal to document.body
- Includes focus trap and body scroll lock
- Glass effect with backdrop-filter: blur(32px)

---

# Drawer

Side panel that slides in from left or right.

**Import:** `import { Drawer } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `open` | `boolean` | — | Yes | Controls visibility. |
| `onClose` | `() => void` | — | Yes | Close callback. |
| `position` | `'left' | 'right'` | 'right' |  | Slide direction. |
| `title` | `string` | — |  | Header title. |
| `children` | `ReactNode` | — | Yes | Body content. |
| `footer` | `ReactNode` | — |  | Footer content. |
| `width` | `string | number` | 400 |  | Panel width. |
| `showClose` | `boolean` | true |  | Show close button. |
| `closeOnOverlay` | `boolean` | true |  | Close on overlay click. |
| `disableBodyPadding` | `boolean` | false |  | Remove the default body padding (20px 24px) for custom layouts. |
| `bodyStyle` | `CSSProperties` | — |  | Inline styles for the scrollable body. |
| `bodyClassName` | `string` | — |  | Class for the scrollable body. |
| `zIndex` | `number` | — |  | Override overlay z-index (default reads CSS var --sm-ui-z-overlay, fallback 99998). |

## Usage

```tsx
<Drawer open={open} onClose={() => setOpen(false)} title="Details">
  <p>Drawer content</p>
</Drawer>

// Custom layout with no body padding (e.g. nav)
<Drawer open={open} onClose={close} disableBodyPadding>
  <nav>...</nav>
</Drawer>
```

---

# Breadcrumb

Breadcrumb navigation showing page hierarchy.

**Import:** `import { Breadcrumb } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `items` | `{ label: string; href?: string }[]` | — | Yes | Navigation items. |
| `separator` | `ReactNode` | '/' |  | Separator between items. |

## Usage

```tsx
<Breadcrumb items={[
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'Current' },
]} />
```

---

# Pagination

Page navigation with smart page reduction.

**Import:** `import { Pagination } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `page` | `number` | — | Yes | Current page (1-indexed). |
| `totalPages` | `number` | — | Yes | Total pages. |
| `onChange` | `(page: number) => void` | — | Yes | Page change callback. |
| `siblings` | `number` | 1 |  | Pages around current. |
| `size` | `'sm' | 'md' | 'lg'` | 'md' |  | Size preset. |

## Usage

```tsx
<Pagination page={page} totalPages={20} onChange={setPage} />
```

---

# Stepper

Step wizard for multi-step processes.

**Import:** `import { Stepper } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `steps` | `{ label: string; description?: string }[]` | — | Yes | Step definitions. |
| `activeStep` | `number` | — | Yes | Active step index (0-based). |
| `orientation` | `'horizontal' | 'vertical'` | 'horizontal' |  | Orientation. |
| `clickable` | `boolean | 'completed'` | false |  | Allow clicking steps. |
| `onStepClick` | `(index: number) => void` | — |  | Step click callback. |

## Usage

```tsx
<Stepper
  steps={[
    { label: 'Account', description: 'Create account' },
    { label: 'Profile', description: 'Fill details' },
    { label: 'Done' },
  ]}
  activeStep={1}
/>
```

---

# DropdownMenu

Dropdown action menu with keyboard navigation.

**Import:** `import { DropdownMenu } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `trigger` | `ReactNode` | — | Yes | Trigger element. |
| `items` | `DropdownMenuItem[]` | — | Yes | Menu items: { label (string | ReactNode), icon?, onClick?, disabled?, danger?, divider?, category?, shortcut?, keepOpenOnClick?, subItems? }. |
| `position` | `'bottom-left' | 'bottom-right'` | 'bottom-left' |  | Menu position. |
| `triggerOnRightClick` | `boolean` | false |  | Open on right-click instead of left. |

## Usage

```tsx
<DropdownMenu
  trigger={<Button variant="outline">Actions</Button>}
  items={[
    { category: 'Actions', label: '' },
    { label: 'Edit', icon: <PencilSimpleIcon size={16} />, onClick: handleEdit },
    { label: 'Copy', onClick: handleCopy },
    { category: 'Danger zone', label: '' },
    { label: 'Delete', danger: true, onClick: handleDelete },
  ]}
/>

// ReactNode label without onClick — passive custom content (no padding, no hover, no close)
// ReactNode label with onClick — clickable custom item (no padding, has hover, closes)
```

## Notes

- label accepts ReactNode for custom content
- ReactNode label without onClick: no padding, no hover, no close on click
- ReactNode label with onClick: no padding, has hover, closes on click
- category: string renders an uppercase section header to group items

---

# Link

Styled anchor link with icon support.

**Import:** `import { Link } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `variant` | `'default' | 'danger'` | 'default' |  | Color variant. |
| `icon` | `ReactNode` | — |  | Icon. |
| `iconPosition` | `'left' | 'right'` | 'left' |  | Icon position. |
| `href` | `string` | — |  | URL. |

## Usage

```tsx
<Link href="/about">About us</Link>
<Link href="/delete" variant="danger">Delete account</Link>
```

---

# Spotlight

Command palette / search overlay. Controlled component — filtering is done by the consumer.

**Import:** `import { Spotlight } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `open` | `boolean` | — | Yes | Controls visibility. |
| `onClose` | `() => void` | — | Yes | Close callback. |
| `value` | `string` | — | Yes | Search input value (controlled). |
| `onChange` | `(value: string) => void` | — | Yes | Input change callback. |
| `results` | `SpotlightItem[]` | — | Yes | Pre-filtered results: { id, label, description?, category, icon?, onSelect }. |
| `loading` | `boolean` | false |  | Show skeleton loading state instead of results. |
| `placeholder` | `string` | 'Hledat...' |  | Input placeholder. |

## Usage

```tsx
const [open, setOpen] = useState(false);
const [query, setQuery] = useState('');
const filtered = items.filter(i => i.label.toLowerCase().includes(query.toLowerCase()));

<Spotlight
  open={open}
  onClose={() => { setOpen(false); setQuery(''); }}
  value={query}
  onChange={setQuery}
  results={filtered}
  loading={isSearching}
/>
```

## Notes

- Consumer handles all filtering logic
- Results grouped by category automatically
- Keyboard: arrows navigate, enter selects, escape closes
- loading=true shows skeleton rows while fetching results

---

# FormWizard

Multi-step form wizard wrapping Stepper with content areas and navigation buttons. Supports sync/async validation.

**Import:** `import { FormWizard } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `steps` | `FormWizardStep[]` | — | Yes | Steps: { label, description?, content, validate? }. |
| `activeStep` | `number` | — | Yes | Current step index (0-based). |
| `onStepChange` | `(step: number) => void` | — | Yes | Step change callback. |
| `orientation` | `'horizontal' | 'vertical'` | 'horizontal' |  | Stepper orientation. |
| `showNavigation` | `boolean` | true |  | Show prev/next buttons. |
| `finishLabel` | `string` | 'Dokončit' |  | Last step button text. |

## Usage

```tsx
<FormWizard
  steps={[
    { label: 'Contact', content: <ContactForm />, validate: () => isValid },
    { label: 'Address', content: <AddressForm /> },
    { label: 'Summary', content: <Summary /> },
  ]}
  activeStep={step}
  onStepChange={setStep}
/>
```

## Notes

- validate() supports async (Promise<boolean>)
- Backward navigation skips validation
- On last step, onStepChange called with steps.length

---

# AppSidebar

Collapsible application sidebar with glass effect. No built-in toggle — consumer provides their own.

**Import:** `import { AppSidebar } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `children` | `ReactNode` | — | Yes | Sidebar content (nav items). |
| `collapsed` | `boolean` | false |  | Collapsed state. |
| `onCollapse` | `(collapsed: boolean) => void` | — |  | Collapse change callback. |
| `width` | `number` | 260 |  | Expanded width in px. |
| `collapsedWidth` | `number` | 64 |  | Collapsed width in px. |

## Usage

```tsx
<AppSidebar collapsed={collapsed} onCollapse={setCollapsed}>
  <nav>...</nav>
</AppSidebar>
```

## Notes

- No built-in collapse button — add your own
- Icons center horizontally when collapsed

---

# SidebarItem

Navigation item for AppSidebar with icon, hover effect, active state, and collapsible children.

**Import:** `import { SidebarItem } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `label` | `string` | — | Yes | Item text label. |
| `icon` | `ReactNode` | — |  | Icon before text. |
| `active` | `boolean` | false |  | Active (selected) state. |
| `defaultExpanded` | `boolean` | false |  | Default expanded state (uncontrolled). |
| `expanded` | `boolean` | — |  | Controlled expanded state. |
| `onExpandedChange` | `(expanded: boolean) => void` | — |  | Expand change callback. |
| `onClick` | `() => void` | — |  | Click callback. |
| `children` | `ReactNode` | — |  | Nested SidebarItem components. Enables collapsible mode. |
| `collapsed` | `boolean` | false |  | Collapsed sidebar mode (icon only). |
| `disabled` | `boolean` | false |  | Disable interaction. |

## Usage

```tsx
<SidebarItem label="Dashboard" icon={<HouseIcon size={18} />} active onClick={...} />

<SidebarItem label="Settings" icon={<GearIcon size={18} />} defaultExpanded>
  <SidebarItem label="General" onClick={...} />
  <SidebarItem label="Security" onClick={...} />
</SidebarItem>
```

## Notes

- Nest SidebarItem inside SidebarItem for collapsible groups
- collapsed prop shows icon-only mode (for collapsed AppSidebar)
- Children animate open/close with max-height transition

---

# Navbar

Top navigation bar with logo, content, and actions slots. Optional glass effect.

**Import:** `import { Navbar } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `logo` | `ReactNode` | — |  | Left logo slot. |
| `children` | `ReactNode` | — |  | Center content (nav links). |
| `actions` | `ReactNode` | — |  | Right actions slot. |
| `sticky` | `boolean` | true |  | Sticky positioning. |
| `glass` | `boolean` | true |  | Glass effect background. |

## Usage

```tsx
<Navbar logo={<Logo />} actions={<Button>Login</Button>}>
  <a href="/">Home</a>
  <a href="/about">About</a>
</Navbar>
```

---

# CommandMenu

Command palette with grouped commands, search, keyboard shortcuts display.

**Import:** `import { CommandMenu } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `open` | `boolean` | — | Yes | Controls visibility. |
| `onClose` | `() => void` | — | Yes | Close callback. |
| `groups` | `CommandGroup[]` | — | Yes | Command groups: { label, items: CommandItem[] }. |
| `placeholder` | `string` | — |  | Search placeholder. |

## Usage

```tsx
<CommandMenu
  open={open}
  onClose={() => setOpen(false)}
  groups={[
    { label: 'Actions', items: [
      { id: 'new', label: 'New project', shortcut: '⌘N', onSelect: handleNew },
      { id: 'search', label: 'Search', icon: <MagnifyingGlassIcon />, onSelect: handleSearch },
    ]},
  ]}
/>
```

## Notes

- CommandItem: { id, label, description?, icon?, shortcut?, onSelect }
- Search filters across all groups
- Keyboard: arrows navigate, enter selects, escape closes

---

# Sheet

Lightweight panel sliding from any direction. Glass effect with overlay.

**Import:** `import { Sheet } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `open` | `boolean` | — | Yes | Controls visibility. |
| `onClose` | `() => void` | — | Yes | Close callback. |
| `children` | `ReactNode` | — | Yes | Panel content. |
| `side` | `'bottom' | 'right' | 'left' | 'top'` | 'bottom' |  | Slide direction. |
| `title` | `string` | — |  | Panel title. |
| `showClose` | `boolean` | true |  | Show close button. |

## Usage

```tsx
<Sheet open={open} onClose={() => setOpen(false)} side="bottom" title="Filters">
  <FilterForm />
</Sheet>
```

---

# Feedback

# Toast (useToast)

Toast notifications with auto-dismiss and stack animation. Requires ToasterProvider.

**Import:** `import { Toast (useToast) } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `variant` | `'info' | 'success' | 'error'` | 'info' |  | Notification type. |
| `title` | `string` | — | Yes | Notification title. |
| `content` | `string` | — |  | Optional description. |
| `icon` | `ReactNode` | — |  | Custom icon. |
| `duration` | `number` | 4000 |  | Auto-dismiss in ms (0 = permanent). |

## Usage

```tsx
// 1. Wrap app in ToasterProvider
<ToasterProvider position="bottom-right" duration={4000}>
  <App />
</ToasterProvider>

// 2. Use the hook
const { toast, dismiss } = useToast();
toast({ variant: 'success', title: 'Saved!', content: 'Changes saved.' });

// Manual dismiss
const id = toast({ title: 'Loading...', duration: 0 });
dismiss(id);
```

## Notes

- ToasterProvider must wrap the app
- toast() returns an ID for manual dismiss
- duration prop on ToasterProvider sets global default

---

# Alert

Informational banner with variant colors and optional close button.

**Import:** `import { Alert } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `variant` | `'info' | 'success' | 'warning' | 'error'` | 'info' |  | Visual variant. |
| `title` | `string` | — | Yes | Alert heading. |
| `children` | `ReactNode` | — |  | Description below title. |
| `icon` | `ReactNode` | — |  | Custom icon (replaces default). |
| `closable` | `boolean` | false |  | Show close button. |
| `onClose` | `() => void` | — |  | Close callback. |

## Usage

```tsx
<Alert variant="success" title="Saved">Changes were saved successfully.</Alert>
<Alert variant="error" title="Error" closable onClose={handleClose}>Something went wrong.</Alert>
```

---

# Banner

Full-width announcement banner with variants. Supports sticky positioning and glass effect.

**Import:** `import { Banner } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `variant` | `'info' | 'success' | 'warning' | 'error'` | 'info' |  | Visual variant. |
| `title` | `string` | — |  | Bold heading. |
| `children` | `ReactNode` | — |  | Banner content. |
| `closable` | `boolean` | false |  | Show close button. |
| `onClose` | `() => void` | — |  | Close callback. |
| `icon` | `ReactNode` | — |  | Custom icon. |
| `position` | `'top' | 'bottom'` | 'top' |  | Accent bar position. |
| `sticky` | `boolean` | false |  | Stick to top/bottom edge. |
| `actions` | `ReactNode` | — |  | Action buttons on the right side. |
| `dismissKey` | `string` | — |  | localStorage key for persistent dismiss. |

## Usage

```tsx
<Banner variant="warning" title="Maintenance" sticky>System will be unavailable tonight.</Banner>
```

---

# ProgressBar / ProgressCircle

Progress indicator as bar or circle. Supports variants, thresholds, and indeterminate mode.

**Import:** `import { ProgressBar } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `value` | `number` | — | Yes | Value 0-max. |
| `max` | `number` | 100 |  | Maximum value. |
| `size` | `'xs' | 'sm' | 'md'` | 'md' |  | Size (ProgressBar). |
| `variant` | `'default' | 'success' | 'warning' | 'danger'` | 'default' |  | Color variant. |
| `color` | `string` | '#E8612D' |  | Bar/circle color (overrides variant). |
| `showValue` | `boolean` | false |  | Show percentage. |
| `label` | `string` | — |  | Label text. |
| `striped` | `boolean` | false |  | Striped effect (ProgressBar). |
| `animated` | `boolean` | false |  | Animate stripes (ProgressBar). |
| `thresholds` | `Array<{ value, variant }>` | — |  | Auto-switch variant based on value thresholds. |
| `indeterminate` | `boolean` | false |  | Infinite animation without specific value (ProgressBar). |
| `valueLabel` | `string | ((value) => string)` | — |  | Custom center label (ProgressCircle). |
| `thickness` | `number` | — |  | Circle stroke thickness (ProgressCircle). |

## Usage

```tsx
<ProgressBar value={65} showValue label="Upload" />
<ProgressBar indeterminate label="Loading..." />
<ProgressBar value={80} thresholds={[{value:30,variant:'danger'},{value:60,variant:'warning'},{value:100,variant:'success'}]} />
<ProgressCircle value={75} showValue />
```

---

# Spinner

Rotating loading indicator.

**Import:** `import { Spinner } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `size` | `'sm' | 'md' | 'lg' | number` | 'md' |  | Size (sm: 16px, md: 24px, lg: 40px). |
| `color` | `string` | — |  | Color (default: currentColor). |
| `label` | `string` | 'Načítání' |  | ARIA label. |

## Usage

```tsx
<Spinner size="md" />
<Spinner size={32} color="#FC4F00" />
```

---

# Notification

Persistent in-layout notification banner. Not an overlay — stays in document flow.

**Import:** `import { Notification } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `variant` | `'info' | 'success' | 'warning' | 'error'` | 'info' |  | Visual variant. |
| `title` | `string` | — | Yes | Notification title. |
| `children` | `ReactNode` | — |  | Description content. |
| `closable` | `boolean` | false |  | Show close button. |
| `onClose` | `() => void` | — |  | Close callback. |
| `icon` | `ReactNode` | — |  | Custom icon. |
| `action` | `ReactNode` | — |  | Action button on the right. |

## Usage

```tsx
<Notification variant="warning" title="Update available" action={<Button size="sm">Update</Button>}>
  Version 2.0 is ready to install.
</Notification>
```

## Notes

- Unlike Toast, this stays in the layout — not a floating overlay

---

# ConfirmDialog

Pre-built confirmation modal with confirm/cancel buttons. Uses Modal internally. For one-off confirmations, prefer the imperative useConfirm() hook + ConfirmProvider.

**Import:** `import { ConfirmDialog } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `open` | `boolean` | — | Yes | Controls visibility. |
| `onConfirm` | `() => void` | — | Yes | Confirm callback. |
| `onCancel` | `() => void` | — | Yes | Cancel callback. |
| `title` | `string` | — | Yes | Dialog title. |
| `description` | `string` | — |  | Description text. |
| `confirmLabel` | `string` | 'Potvrdit' |  | Confirm button text. |
| `cancelLabel` | `string` | 'Zrušit' |  | Cancel button text. |
| `variant` | `'default' | 'danger'` | 'default' |  | Danger variant: red confirm button. |
| `loading` | `boolean` | false |  | Loading state on confirm button. |

## Usage

```tsx
<ConfirmDialog
  open={open}
  onConfirm={handleDelete}
  onCancel={() => setOpen(false)}
  title="Smazat položku?"
  description="Tato akce je nevratná."
  variant="danger"
  confirmLabel="Smazat"
/>
```

---

# CopyButton

Button that copies text to clipboard. Shows check icon on success.

**Import:** `import { CopyButton } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `text` | `string` | — | Yes | Text to copy. |
| `children` | `ReactNode` | — |  | Button content (for button variant). |
| `variant` | `'icon' | 'button'` | 'icon' |  | Icon-only or full button. |
| `size` | `'sm' | 'md' | 'lg'` | 'md' |  | Size preset. |
| `onCopy` | `() => void` | — |  | Callback after successful copy (e.g. show toast). |

## Usage

```tsx
<CopyButton text="npm install @smworks-cz/ui-kit" onCopy={() => toast({ title: 'Copied!' })} />
```

## Notes

- 2-second success state with check icon
- Clipboard API with execCommand fallback
- onCopy callback for custom feedback (e.g. toast)

---

# Utility

# Divider

Separator line with optional text.

**Import:** `import { Divider } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `orientation` | `'horizontal' | 'vertical'` | 'horizontal' |  | Orientation. |
| `label` | `string` | — |  | Optional text (horizontal only). |

## Usage

```tsx
<Divider />
<Divider label="or" />
```

---

# Stack

Flex layout container for easy element alignment.

**Import:** `import { Stack } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `direction` | `'row' | 'column'` | 'column' |  | Layout direction. |
| `gap` | `number | string` | 8 |  | Gap between items. |
| `align` | `'start' | 'center' | 'end' | 'stretch'` | 'stretch' |  | Align items. |
| `justify` | `'start' | 'center' | 'end' | 'between' | 'around'` | 'start' |  | Justify content. |
| `wrap` | `boolean` | false |  | Flex wrap. |
| `fullWidth` | `boolean` | false |  | Full width. |

## Usage

```tsx
<Stack direction="row" gap={16} align="center">
  <Button>Cancel</Button>
  <Button variant="primary">Save</Button>
</Stack>
```

---

# Container

Wrapper container with max-width and centering.

**Import:** `import { Container } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `maxWidth` | `'sm' | 'md' | 'lg' | 'xl' | number` | 'lg' |  | Max width. |
| `padding` | `number | string` | 16 |  | Padding. |
| `centered` | `boolean` | true |  | Center on page. |

## Usage

```tsx
<Container maxWidth="lg">
  <h1>Page content</h1>
</Container>
```

---

# DragList

Drag & drop sortable list. Supports flat and tree mode with custom rendering.

**Import:** `import { DragList } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `items` | `DragListItem[]` | — | Yes | Items: { id, label, icon?, children?, expanded?, data? }. |
| `onReorder` | `(items) => void` | — | Yes | Reorder callback. |
| `renderItem` | `(item, dragProps) => ReactNode` | — |  | Custom render with drag handle props. |
| `allowNesting` | `boolean` | false |  | Enable tree mode. |
| `maxDepth` | `number` | 3 |  | Max nesting depth. |
| `dragMode` | `'full' | 'handle'` | 'full' |  | Full card or handle-only drag. |

## Usage

```tsx
<DragList
  items={items}
  onReorder={setItems}
  allowNesting
  dragMode="handle"
  renderItem={(item, { handleProps }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <span {...handleProps}><DotsSixVerticalIcon size={16} /></span>
      <span>{item.label}</span>
    </div>
  )}
/>
```

## Notes

- renderItem receives handleProps for custom drag handle placement
- allowNesting enables tree mode — drag to center of card to nest
- Collapsed nodes auto-expand on hover during drag

---

# SortableList

Generic sortable list with drag & drop. Supports vertical/horizontal direction and explicit drag handle.

**Import:** `import { SortableList } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `items` | `T[]` | — | Yes | Array of items to sort. |
| `keyExtractor` | `(item: T) => string | number` | — | Yes | Function to extract unique key from item. |
| `renderItem` | `(item: T, dragHandle: ReactNode) => ReactNode` | — | Yes | Render function for each item. dragHandle is the drag element. |
| `onReorder` | `(newOrder: T[]) => void` | — | Yes | Callback when order changes. |
| `direction` | `'vertical' | 'horizontal'` | 'vertical' |  | Sort direction. |
| `handle` | `'whole' | 'explicit'` | 'whole' |  | Whole item draggable or handle-only. |
| `disabled` | `boolean` | false |  | Disable drag. |
| `gap` | `number | string` | — |  | Gap between items. |

## Usage

```tsx
<SortableList
  items={priorities}
  keyExtractor={(item) => item.id}
  handle="explicit"
  onReorder={setPriorities}
  renderItem={(item, dragHandle) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      {dragHandle}
      <span>{item.label}</span>
    </div>
  )}
/>
```

---

# Splitter

Resizable panel splitter with draggable divider. Supports horizontal/vertical orientation and size persistence.

**Import:** `import { Splitter } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `orientation` | `'horizontal' | 'vertical'` | 'horizontal' |  | Split direction. |
| `children` | `ReactNode` | — | Yes | Two or more panels to split. |
| `defaultSizes` | `number[]` | — |  | Default panel sizes in percent (e.g. [30, 70]). |
| `minSizes` | `number[]` | — |  | Minimum panel sizes in percent. |
| `maxSizes` | `number[]` | — |  | Maximum panel sizes in percent. |
| `onResize` | `(sizes: number[]) => void` | — |  | Callback when panel sizes change. |
| `persistKey` | `string` | — |  | localStorage key for size persistence. |
| `dividerSize` | `number` | 4 |  | Divider width in px. |
| `disabled` | `boolean` | false |  | Disable resizing. |

## Usage

```tsx
<Splitter orientation="horizontal">
  <div>Sidebar</div>
  <div>Content</div>
</Splitter>
```

---

# Hooks

# useTheme

Hook to detect current theme. Returns "light" or "dark". Reacts to changes automatically.

**Import:** `import { useTheme } from '@smworks-cz/ui-kit'`

**Returns:** `'light' | 'dark'`

## Usage

```tsx
import { useTheme } from '@smworks-cz/ui-kit';

const theme = useTheme(); // 'light' | 'dark'

// Inline tokens pattern (recommended)
const tokens = {
  dark: { bg: '#1a1a1a', text: '#fff' },
  light: { bg: '#fff', text: '#1a1a1a' },
} as const;
const t = tokens[useTheme()];
```

## Notes

- Reads data-theme attribute from <html> or <body>
- Falls back to prefers-color-scheme media query
- Default: "light"
- Uses MutationObserver + matchMedia listener for reactivity

---

# useConfirm

Hook for imperative confirmation dialogs. Returns a confirm(options) => Promise<boolean>. Requires ConfirmProvider.

**Import:** `import { useConfirm } from '@smworks-cz/ui-kit'`

**Returns:** `(options: ConfirmOptions) => Promise<boolean>`

## Usage

```tsx
import { ConfirmProvider, useConfirm } from '@smworks-cz/ui-kit';

// 1. Wrap app once (e.g. next to ToasterProvider)
<ConfirmProvider>
  <App />
</ConfirmProvider>

// 2. Use the hook
const confirm = useConfirm();
const ok = await confirm({ title: 'Smazat položku?', description: 'Tato akce je nevratná.', variant: 'danger', confirmLabel: 'Smazat' });
if (ok) await deleteItem();
```

## Notes

- Must be called inside <ConfirmProvider>
- Resolves true on confirm, false on cancel/overlay/ESC
- ConfirmOptions: { title, description?, confirmLabel?, cancelLabel?, variant? }
- Declarative <ConfirmDialog> remains available for controlled usage

---

# useToast

Hook for triggering toast notifications. Returns { toast, dismiss }. Requires ToasterProvider.

**Import:** `import { useToast } from '@smworks-cz/ui-kit'`

**Returns:** `{ toast: (options) => string, dismiss: (id) => void }`

## Usage

```tsx
import { useToast } from '@smworks-cz/ui-kit';

const { toast, dismiss } = useToast();

// Fire notification
toast({ variant: 'success', title: 'Saved!' });

// Permanent toast with manual dismiss
const id = toast({ title: 'Loading...', duration: 0 });
await doWork();
dismiss(id);
```

## Notes

- Must be called inside <ToasterProvider>
- toast() returns an ID string
- duration: 0 creates permanent toast

---

